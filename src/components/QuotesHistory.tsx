import { QuoteRequest } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  FileCheck,
  CheckCircle,
  Clock,
  ExternalLink,
  ChevronRight,
  ClipboardList,
  AlertTriangle,
  UploadCloud,
  FileText
} from 'lucide-react';
import { useState } from 'react';
import { Language, TranslationSchema, formatPrice } from '../translations';
import { getLocalizedServiceTitle, getLocalizedSize, getLocalizedPaper, getLocalizedFinish } from './QuoteForm';
import { jsPDF } from 'jspdf';

interface QuotesHistoryProps {
  quotes: QuoteRequest[];
  isOpen: boolean;
  onClose: () => void;
  onClearQuotes: () => void;
  lang: Language;
  t: TranslationSchema;
}

export default function QuotesHistory({ quotes, isOpen, onClose, onClearQuotes, lang, t }: QuotesHistoryProps) {
  const [selectedFileQuoteId, setSelectedFileQuoteId] = useState<string | null>(null);
  const [mockFileUploaded, setMockFileUploaded] = useState<{ [id: string]: string }>({});

  const handleMockArtUpload = (quoteId: string) => {
    setSelectedFileQuoteId(quoteId);
    
    // Simulate high-contrast file parser check
    setTimeout(() => {
      setMockFileUploaded(prev => ({
        ...prev,
        [quoteId]: 'artwork_plates_300dpi_cmyk.pdf'
      }));
      setSelectedFileQuoteId(null);
    }, 1200);
  };

  const handleExportPDF = (quote: QuoteRequest) => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // 1. CMYK Accent Strip at the absolute top (A4 is 210mm wide)
    const bandWidth = 210 / 4;
    doc.setFillColor(0, 163, 224); // Cyan
    doc.rect(0, 0, bandWidth, 4, 'F');
    doc.setFillColor(226, 0, 122); // Magenta
    doc.rect(bandWidth, 0, bandWidth, 4, 'F');
    doc.setFillColor(254, 209, 0); // Yellow
    doc.rect(bandWidth * 2, 0, bandWidth, 4, 'F');
    doc.setFillColor(30, 30, 30); // Black/Slate
    doc.rect(bandWidth * 3, 0, bandWidth, 4, 'F');

    // 2. Company Info & Logo Header Area
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(30, 30, 30);
    doc.text('SOLA PRINTING, DESIGN & ADVERTISING', 15, 20);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(110, 110, 110);
    doc.text('1024 Graphics Ave, Suite C | Industrial Press Zone | GP3 00A0', 15, 25);
    doc.text('Studio Contact: info@solaprinting.com | www.solaprinting.com', 15, 29);

    // 3. Invoice / Estimate Title & Date on Right Side
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(0, 163, 224); // Cyan signature
    doc.text('ESTIMATE INVOICE', 210 - 15, 20, { align: 'right' });

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(40, 40, 40);
    doc.text(`ID Reference: INV-${quote.id.toUpperCase()}`, 210 - 15, 26, { align: 'right' });

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(110, 110, 110);
    doc.text(`Created: ${new Date(quote.createdAt).toLocaleString()}`, 210 - 15, 31, { align: 'right' });

    // Decorative division line
    doc.setDrawColor(220, 225, 230);
    doc.setLineWidth(0.4);
    doc.line(15, 36, 210 - 15, 36);

    // 4. Two-column Profile Metadata (Client vs. Studio Info)
    // Left column (Client)
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 110);
    doc.text('PREPARED FOR CLIENT:', 15, 44);

    const clientName = quote.contactName.replace(/[^\x00-\x7F]/g, '').trim() || 'Valued Client';
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 30, 30);
    doc.text(clientName, 15, 49);

    const clientEmail = quote.contactEmail.replace(/[^\x00-\x7F]/g, '').trim() || 'client@studio.com';
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text(`Email: ${clientEmail}`, 15, 54);
    if (quote.contactPhone) {
      const clientPhone = quote.contactPhone.replace(/[^\x00-\x7F]/g, '').trim();
      doc.text(`Phone: ${clientPhone}`, 15, 58);
    } else {
      doc.text('Phone: Not provided', 15, 58);
    }

    // Right column (Sola Details)
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 110);
    doc.text('PRODUCTION PARADIGMS:', 115, 44);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text(`Queue Status: Pending Source Verification`, 115, 49);
    doc.text(`Priority Speed: ${quote.urgent ? 'OVERNIGHT RUSH (+25%)' : 'STANDARD TIME'}`, 115, 54);
    doc.text(`Color Paradigm: G7 Master Match / CMYK`, 115, 58);

    // Decorative line
    doc.setDrawColor(235, 238, 242);
    doc.line(15, 65, 210 - 15, 65);

    // 5. Configured Specifications Heading
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 30, 30);
    doc.text('TECHNICAL JOB SPECIFICATIONS', 15, 73);

    // Table Header
    doc.setFillColor(242, 245, 248);
    doc.rect(15, 77, 180, 8, 'F');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(110, 120, 130);
    doc.text('SPECIFICATION FIELD', 18, 82.5);
    doc.text('CONFIGURED SELECTION', 90, 82.5);

    // Dynamic Specifications mapper (guaranteed ascii in 'en')
    const serviceTitle = getLocalizedServiceTitle(quote.serviceId, quote.productType, 'en').replace(/[^\x00-\x7F]/g, '').trim();
    const cutSize = getLocalizedSize(quote.serviceId, quote.size, 'en').replace(/[^\x00-\x7F]/g, '').trim();
    const paperStock = getLocalizedPaper(quote.paperType || 'Standard', 'en').replace(/[^\x00-\x7F]/g, '').trim();
    const finishType = getLocalizedFinish(quote.finish || 'Standard Matte', 'en').replace(/[^\x00-\x7F]/g, '').trim();

    const specs = [
      { label: 'Service Category', value: quote.serviceId.replace('-', ' ').toUpperCase() },
      { label: 'Product Type / Archetype', value: serviceTitle },
      { label: 'Production Run Volume', value: `${quote.quantity.toLocaleString()} units` },
      { label: 'Cut Size & Dimensions', value: cutSize },
      { label: 'Paper Stock / Weight', value: paperStock },
      { label: 'Coating / Finishing Touch', value: finishType },
      { label: 'Urgent Dispatch Priority', value: quote.urgent ? 'YES (Guaranteed overnight shipment)' : 'NO (Standard list scheduling)' }
    ];

    let currentY = 85;
    specs.forEach((spec, i) => {
      currentY += 8;
      // Zebra striping
      if (i % 2 === 1) {
        doc.setFillColor(249, 251, 253);
        doc.rect(15, currentY - 5, 180, 8, 'F');
      }
      
      // Bottom border for each cell
      doc.setDrawColor(240, 243, 246);
      doc.setLineWidth(0.2);
      doc.line(15, currentY + 3, 210 - 15, currentY + 3);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(90, 95, 105);
      doc.text(spec.label, 18, currentY);

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 30, 30);
      
      const splitVal = doc.splitTextToSize(spec.value, 100);
      doc.text(splitVal, 90, currentY);
    });

    // 6. Source Files & Art Prep Instructions
    currentY += 15;
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 30, 30);
    doc.text('ARTWORK PREPARATION & DESIGN COMMENTS', 15, currentY);

    currentY += 5;
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(110, 110, 110);
    
    // Notes content or default instruction lines
    const rawNotes = quote.notes && quote.notes.trim().length > 0 
      ? quote.notes 
      : 'No custom special instructions provided. Commercial offset runs will compile according to original files aspect ratio, matching standard 3.0mm bleeds.';
    
    // Remove non-ASCII characters from the notes to avoid jsPDF rendering errors
    const sanitizedNotes = rawNotes.replace(/[^\x00-\x7F]/g, '').trim();

    const noteLines = doc.splitTextToSize(sanitizedNotes, 180);
    doc.text(noteLines, 15, currentY);
    currentY += noteLines.length * 4.5;

    // 7. Large Highlight Total Price Box
    currentY += 8;
    // Keep within bounds of portrait A4 (A4 page height is 297mm)
    if (currentY > 235) {
      doc.addPage();
      currentY = 25;
    }

    doc.setFillColor(24, 24, 27); // Very dark slate (Zinc-900)
    doc.rect(15, currentY, 180, 22, 'F');

    // Inner small visual bar accent (CMYK colors) inside the dark container for luxurious print studio feel
    doc.setFillColor(0, 163, 224); // C
    doc.rect(15, currentY, 45, 1.2, 'F');
    doc.setFillColor(226, 0, 122); // M
    doc.rect(60, currentY, 45, 1.2, 'F');
    doc.setFillColor(254, 209, 0); // Y
    doc.rect(105, currentY, 45, 1.2, 'F');
    doc.setFillColor(30, 30, 30); // K
    doc.rect(150, currentY, 45, 1.2, 'F');

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(161, 161, 170); // Zinc-400
    doc.text('TOTAL ESTIMATED PRODUCTION OUTLAY', 20, currentY + 8);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text('Calculated using real-time machine setups, paper volume discounts, and speed multipliers.', 20, currentY + 15);

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    
    const printPrice = formatPrice(quote.estimatedPrice, lang);
    const sanitizedPrice = printPrice.replace(/[^\x00-\x7F]/g, ' ETB').replace(/\s+/g, ' ').trim();
    doc.text(sanitizedPrice, 210 - 20, currentY + 13, { align: 'right' });

    // 8. Bottom Footer with Safe Bleed Checklists
    let footerY = 255;
    doc.setDrawColor(220, 225, 230);
    doc.setLineWidth(0.3);
    doc.line(15, footerY, 210 - 15, footerY);

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(0, 163, 224);
    doc.text('G7 MASTER COLOR STANDARDS & COMPLIANCE RULES', 15, footerY + 6);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(120, 120, 130);
    doc.text('1. File Bleeds: Minimum 3.0mm required along all outer bounds to avoid paper white margins.', 15, footerY + 11);
    doc.text('2. Vector Outlines: Convert all active text layers to curved shapes (outline format) in AI or PDF tools.', 15, footerY + 15);
    doc.text('3. Colors: Prefer native CMYK or specify spot Pantone colors (PMS) explicitly within layer descriptions.', 15, footerY + 19);

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(150, 150, 150);
    doc.text('Sola Print Studio Automation System', 15, footerY + 26);
    doc.text(`Document Key: SOLA-EST-${quote.id.toUpperCase()}`, 210 - 15, footerY + 26, { align: 'right' });

    // Download file!
    doc.save(`SOLA_ESTIMATE_${quote.id.toUpperCase()}.pdf`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop screen filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gray-950/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative bg-white w-full max-w-lg h-full shadow-2xl flex flex-col border-l border-gray-100"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-cyan-50 rounded-xl text-cyan-600">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg leading-none">
                    {t.trackerTitle}
                  </h3>
                  <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold">
                    {t.trackerSubtitle}
                  </span>
                </div>
              </div>
              
              <button
                id="close-tracker-drawer"
                onClick={onClose}
                className="p-1 px-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors text-xs font-bold cursor-pointer"
              >
                {t.trackerCloseBtn}
              </button>
            </div>

            {/* List Inner Area */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {quotes.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <div className="w-14 h-14 bg-gray-50 border border-gray-100 text-gray-400 rounded-full flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{t.trackerNoEstimatesTitle}</h4>
                    <p className="text-gray-400 text-xs mt-1 max-w-xs">
                      {t.trackerNoEstimatesDesc}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[10px] font-mono tracking-wider text-gray-400 uppercase border-b border-gray-50 pb-2">
                    <span>{t.trackerReserveList}</span>
                    <span>{quotes.length} {t.trackerOpenInquiries}</span>
                  </div>

                  {quotes.map((quote) => (
                    <div
                      key={quote.id}
                      id={`tracker-item-${quote.id}`}
                      className="border border-gray-100 bg-white shadow-sm p-4.5 rounded-2xl space-y-4 relative overflow-hidden"
                    >
                      {/* CMYK Line Decor top */}
                      <div className="absolute top-0 inset-x-0 h-0.5 flex">
                        <div className="w-1/3 h-full bg-cyan-400" />
                        <div className="w-1/3 h-full bg-magenta-500" />
                        <div className="w-1/3 h-full bg-yellow-400" />
                      </div>

                      {/* Header title */}
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] font-mono font-bold bg-gray-50 text-gray-400 py-0.5 px-2 rounded-md border border-gray-100">
                            {quote.id}
                          </span>
                          <h4 className="font-bold text-gray-900 text-sm mt-1.5 uppercase">
                            {getLocalizedServiceTitle(quote.serviceId, quote.productType, lang)}
                          </h4>
                          <span className="text-[10px] text-gray-400 block -mt-0.5 font-sans">
                            {quote.quantity}x • {getLocalizedSize(quote.serviceId, quote.size, lang)} • {getLocalizedFinish(quote.finish || 'Standard Matte', lang)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-gray-400 font-mono block">{lang === 'am' ? 'የተገመተ' : 'Estimated'}</span>
                          <span className="font-mono font-black text-gray-900 text-base">
                            {formatPrice(quote.estimatedPrice, lang)}
                          </span>
                        </div>
                      </div>

                      {/* Interactive mock art upload segment */}
                      <div className="bg-gray-50/70 p-3.5 rounded-xl border border-dashed border-gray-200">
                        {mockFileUploaded[quote.id] ? (
                          <div className="flex items-center space-x-2 text-xs text-green-700 font-semibold font-mono">
                            <FileCheck className="w-4 h-4" />
                            <span>{t.trackerLinkedArtwork} {mockFileUploaded[quote.id]}</span>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                            <div className="flex items-center space-x-2">
                              <AlertTriangle className="w-4 h-4 text-magenta-500 animate-pulse shrink-0" />
                              <span className="text-gray-500">{t.trackerUnlinkedArtwork}</span>
                            </div>
                            
                            <button
                              onClick={() => handleMockArtUpload(quote.id)}
                              disabled={selectedFileQuoteId === quote.id}
                              className="font-bold text-[10px] bg-gray-900 hover:bg-gray-800 disabled:bg-gray-400 text-white py-1 px-3.5 rounded-full flex items-center shrink-0 border-none cursor-pointer"
                            >
                              {selectedFileQuoteId === quote.id ? (
                                <span>{t.trackerReadingVectors}</span>
                              ) : (
                                <>
                                  <UploadCloud className="w-3 h-3 mr-1" />
                                  <span>{t.trackerLinkArtworkBtn}</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Footer tracking line */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] border-t border-gray-100 pt-3">
                        <span className="text-gray-400 flex items-center shrink-0">
                          <Clock className="w-3.5 h-3.5 mr-1" />
                          {t.trackerCreated} {new Date(quote.createdAt).toLocaleDateString()}
                        </span>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            id={`export-pdf-btn-${quote.id}`}
                            onClick={() => handleExportPDF(quote)}
                            className="inline-flex items-center px-1.5 sm:px-2.5 py-1 rounded-md bg-gray-100 hover:bg-cyan-50 text-gray-700 hover:text-cyan-700 font-bold uppercase tracking-wider text-[9px] font-mono border border-gray-200 hover:border-cyan-200/50 cursor-pointer transition-colors"
                          >
                            <FileText className="w-3 h-3 mr-1 text-cyan-600" />
                            {t.trackerExportPdfBtn}
                          </button>
                          
                          <span className="inline-flex items-center text-cyan-600 font-bold px-2 py-1 bg-cyan-50 rounded-md uppercase font-mono text-[9px] tracking-wider">
                            {t.trackerStatusReview}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Clear database action bottom */}
            {quotes.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                <button
                  onClick={onClearQuotes}
                  className="text-gray-400 hover:text-red-500 font-bold text-xs tracking-wide transition-colors cursor-pointer border-none bg-transparent"
                >
                  {t.trackerClearBtn}
                </button>
                <button
                  onClick={onClose}
                  className="bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs px-5 py-3 rounded-xl shadow cursor-pointer transition-colors"
                >
                  {t.trackerReturnBtn}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
