
export enum Platform {
  AMAZON = 'Amazon',
  EBAY = 'eBay',
  BOTH = 'Both'
}

export interface ProductListing {
  platform: Platform;
  title: string;
  bulletPoints: string[];
  description: string;
  searchTerms: string[];
  suggestedPriceRange: string;
  targetAudience: string;
  seoKeywords: string[];
}

export interface GenerationResult {
  amazon?: ProductListing;
  ebay?: ProductListing;
}

export interface ProductInput {
  name: string;
  brand: string;
  category: string;
  keyFeatures: string;
  condition: string;
  image?: string; // base64
}
