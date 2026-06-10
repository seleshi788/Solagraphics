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
import { Language, TranslationSchema } from '../translations';
import { getLocalizedServiceTitle, getLocalizedSize, getLocalizedPaper, getLocalizedFinish } from './QuoteForm';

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
                            ${quote.estimatedPrice.toFixed(2)}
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
                      <div className="flex items-center justify-between text-[11px] border-t border-gray-100 pt-3">
                        <span className="text-gray-400 flex items-center">
                          <Clock className="w-3.5 h-3.5 mr-1" />
                          {t.trackerCreated} {new Date(quote.createdAt).toLocaleDateString()}
                        </span>
                        
                        <span className="inline-flex items-center text-cyan-600 font-bold px-2 py-0.5 bg-cyan-50 rounded-md uppercase font-mono text-[9px] tracking-wider">
                          {t.trackerStatusReview}
                        </span>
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
