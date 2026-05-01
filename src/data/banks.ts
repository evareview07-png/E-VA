
export interface BankRecommendation {
  id: string;
  name: string;
  region: string; // 'US', 'UK', 'IN'
  city?: string;
  bestFor: string;
  interestRate: string;
  grade: 'AAA' | 'AA' | 'A' | 'B';
  analogy: string;
  reason: string;
  benefits: string[];
  pros: string[];
  cons: string[];
}

export const banks: BankRecommendation[] = [
  // INDIA - Pune
  {
    id: 'hdfc-pune',
    name: 'HDFC Bank (Pune Cluster)',
    region: 'IN',
    city: 'Pune',
    bestFor: 'Home Loans & Personal Credit',
    interestRate: '8.4% - 9.1%',
    grade: 'AAA',
    analogy: 'The "Expressway" of Banking - fast, reliable, but demands discipline.',
    reason: 'Deep penetration in Maharashtra with local processing centers in Hinjewadi and Baner for faster approvals.',
    benefits: ['Fastest digital disbursement', 'Local relationship managers', 'Premium lounge access'],
    pros: ['Huge local network', 'Fast loan processing', 'Excellent digital banking'],
    cons: ['Aggressive cross-selling', 'Relatively high minimum balance', 'Customer service wait times']
  },
  {
    id: 'sbi-pune',
    name: 'State Bank of India (Pune Central)',
    region: 'IN',
    city: 'Pune',
    bestFor: 'Safety & Low Interest Loans',
    interestRate: '8.2% - 8.9%',
    grade: 'AA',
    analogy: 'The "Banyan Tree" - massive, slow to grow, but provides permanent shade.',
    reason: 'Government backing ensures lowest rates for salaried professionals in Pune IT parks.',
    benefits: ['Lowest processing fees', 'No hidden charges', 'Widest ATM network in Maharashtra'],
    pros: ['Unmatched safety', 'Lowest interest rates', 'Zero hidden charges'],
    cons: ['Slower processing', 'Bureaucratic hurdles', 'Average digital app experience']
  },
  {
    id: 'axis-mum',
    name: 'Axis Bank (Mumbai Node)',
    region: 'IN',
    city: 'Mumbai',
    bestFor: 'Premium Credit Cards',
    interestRate: '7.1% - 9.5%',
    grade: 'AA',
    analogy: 'The "Private Jet" - expensive but offers unparalleled perks.',
    reason: 'Leading rewards ecosystem for urban professionals in financial hubs.',
    benefits: ['Edge Rewards integration', 'Vistara partnership', 'Luxury brand access'],
    pros: ['Best rewards program', 'Modern branch design', 'Great wealth management'],
    cons: ['Complex fee structure', 'Strict eligibility for top cards', 'App can feel cluttered']
  },
  {
    id: 'hsbc-uk',
    name: 'HSBC (Canary Wharf HQ)',
    region: 'UK',
    city: 'London',
    bestFor: 'Global Professionals',
    interestRate: '4.2% - 5.1%',
    grade: 'AAA',
    analogy: 'The "Super-Jumbo" - connects everything globally.',
    reason: 'Seamless international transfers for London-based expats.',
    benefits: ['Global account view', 'Premier international support', 'Multi-currency support'],
    pros: ['World-class global network', 'Stability', 'Great for expats'],
    cons: ['Complex qualification for Premier', 'Older mobile interface', 'Strict compliance checks']
  },
  {
    id: 'natwest-lon',
    name: 'NatWest Bank',
    region: 'UK',
    city: 'London',
    bestFor: 'Startup & SME Business',
    interestRate: '4.5% - 5.5%',
    grade: 'AA',
    analogy: 'The "Workshop" - builds the future of business.',
    reason: 'Specialized support for fintech and tech startups in Shoreditch.',
    benefits: ['Entrepreneurial grants', 'Free business tools', 'London startup hubs'],
    pros: ['Excellent business support', 'Modern mobile app', 'Good sustainability record'],
    cons: ['Interest rates can be higher', 'Branch closures in rural areas', 'Limited personal rewards']
  },
  {
    id: 'wells-us',
    name: 'Wells Fargo',
    region: 'US',
    bestFor: 'Mortgages & Local Branch Access',
    interestRate: '6.8% - 7.6% (Loans)',
    grade: 'A',
    analogy: 'The "Postal Route" - reliable, ubiquitous, and steady.',
    reason: 'Vast footprint across the US for face-to-face banking.',
    benefits: ['Widest physical branch network', 'Competitive mortgage rates', 'Small business focus'],
    pros: ['Extensive branch network', 'Strong mortgage division', 'Improved digital focus'],
    cons: ['Historical trust issues', 'Average savings rates', 'Complex account fees']
  }
,
  // INDIA - General
  {
    id: 'icici-ind',
    name: 'ICICI Bank',
    region: 'IN',
    bestFor: 'Tech-Savvy Investors',
    interestRate: '7.1% (Savings) - 9.2% (Loans)',
    grade: 'AAA',
    analogy: 'The "Smartphone" of banks - everything is just a tap away.',
    reason: 'Leading edge digital infrastructure for the modern Indian consumer.',
    benefits: ['iMobile interface is top-tier', 'Instant credit lines', 'Global remittance clusters'],
    pros: ['Excellent mobile banking', 'Wide range of products', 'Fast digital account opening'],
    cons: ['Frequent sales pressure', 'Complex fee structure', 'Customer support can be slow']
  },
  // UK - London
  {
    id: 'barclays-lon',
    name: 'Barclays (London HQ)',
    region: 'UK',
    city: 'London',
    bestFor: 'Mortgages & High Net Worth',
    interestRate: '4.5% - 5.2%',
    grade: 'AAA',
    analogy: 'The "Savile Row Suit" - bespoke, expensive, but fits perfectly.',
    reason: 'Dominant presence in the City with specialized concierge for London real estate.',
    benefits: ['Premier banking ecosystem', 'Expert mortgage advisors', 'Avios rewards integration'],
    pros: ['Strong mortgage deals', 'Excellent rewards program', 'Large UK presence'],
    cons: ['High minimum criteria for Premier', 'Slower at adopting fintech features', 'Service can feel impersonal']
  },
  {
    id: 'monzo-uk',
    name: 'Monzo Bank',
    region: 'UK',
    bestFor: 'Daily Spending & Budgeting',
    interestRate: '4.1% (Savings)',
    grade: 'A',
    analogy: 'The "Electric Scooter" - nimble, modern, and skips the traffic.',
    reason: 'Revolutionary app experience for the younger UK workforce.',
    benefits: ['No foreign transaction fees', 'Instant spending notifications', 'Salary sorter feature'],
    pros: ['Best mobile app in UK', 'Transparent tracking', 'Quick community updates'],
    cons: ['Fewer physical branches', 'Limited traditional credit products', 'Charge for certain cash deposits']
  },
  // US - General
  {
    id: 'chase-us',
    name: 'JPMorgan Chase',
    region: 'US',
    bestFor: 'Credit Cards & General Banking',
    interestRate: '0.01% (Savings) - 7.5% (Loans)',
    grade: 'AAA',
    analogy: 'The "Aircraft Carrier" - unbeatable scale and security.',
    reason: 'The ultimate all-rounder with the best reward ecosystems in the US.',
    benefits: ['Sapphire ecosystem', 'Widest branch access', 'Elite fraud protection'],
    pros: ['Top-tier credit card rewards', 'Huge branch network', 'Robust security'],
    cons: ['Low interest on savings', 'Monthly fees on lower tiers', 'Customer service can be tiered']
  },
  {
    id: 'marcus-us',
    name: 'Marcus by Goldman Sachs',
    region: 'US',
    bestFor: 'High-Yield Savings',
    interestRate: '4.4% - 4.5% APY',
    grade: 'AA',
    analogy: 'The "Vault" - one job, done exceptionally well.',
    reason: 'Aggressive rates to capture market share from traditional big banks.',
    benefits: ['No fees', 'Competitive APY', 'Goldman Sachs stability'],
    pros: ['High interest rates', 'Zero monthly fees', 'Easy to use platform'],
    cons: ['No physical branches', 'No checking account option', 'Limited product variety']
  }
];
