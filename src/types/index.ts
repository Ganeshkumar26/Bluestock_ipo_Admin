export interface IPO {
  id: string;
  companyName: string;
  symbol: string;
  priceBand: string;
  lotSize: number;
  price: number;
  openDate: string;
  closeDate: string;
  listingDate: string;
  issueSize: string;
  issueType: string;
  rhpLink: string;
  drhpLink?: string;
  status: 'upcoming' | 'ongoing' | 'listed' | 'closed';
  gainLoss?: number;
  listingPrice?: number;
  listingGain?: number;
  cmp?: number;
  currentReturn?: number;
  totalAmount: number;
  category: 'mainboard' | 'sme';
  companyLogo?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin';
}

export interface DashboardStats {
  totalIPOs: number;
  iposInGain: number;
  iposInLoss: number;
  upcoming: number;
  newListed: number;
  ongoing: number;
}