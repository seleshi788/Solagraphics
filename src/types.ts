export interface ServiceItem {
  id: string;
  title: string;
  category: 'print' | 'design' | 'advertising' | 'packaging';
  description: string;
  iconName: string; // Used to dynamic map Lucide icons
  popular: boolean;
  startingPrice: number;
  features: string[];
  options: {
    paperTypes?: string[];
    finishes?: string[];
    turnaroundTimes: string[];
    defaultSizes: string[];
  };
  titleAm?: string;
  descAm?: string;
  featuresAm?: string[];
  artworkUrl?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'print' | 'design' | 'advertising' | 'packaging';
  client: string;
  description: string;
  imageSeedUrl: string; // Pseudoseller Picsum or system path URL
  tags: string[];
  specs: string;
}

export interface QuoteRequest {
  id: string;
  serviceId: string;
  productType: string;
  quantity: number;
  size: string;
  paperType?: string;
  finish?: string;
  pages?: string;
  urgent: boolean;
  notes?: string;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  estimatedPrice: number;
  status: 'pending' | 'estimated' | 'approved' | 'completed';
  createdAt: string;
}
