
export type Country = 'US' | 'IN' | 'UK';
export type Currency = 'USD' | 'INR' | 'GBP';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  country: Country;
  currency: Currency;
  subscriptionTier: 'free' | 'founder' | 'standard';
  onboardingComplete: boolean;
  isAdmin?: boolean;
}

export interface FinancialProfile {
  monthlyIncome: number;
  city: string;
  needs: number;
  wants: number;
  waste: number;
  savings: number;
  healthScore: number;
}

export interface StockInfo {
  symbol: string;
  name: string;
  price: number;
  change: number;
  updatedAt: number;
}

export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
}
