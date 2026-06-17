// ===== FINANCIAL DATA =====

export const INITIAL_FUND_ALLOCATION = [
  { id: 'equities',   label: 'Equities',    value: 35, color: '#1a3360', colorHover: '#0f2044' },
  { id: 'bonds',      label: 'Bonds',       value: 25, color: '#b8862a', colorHover: '#d4a84b' },
  { id: 'realestate', label: 'Real Estate', value: 20, color: '#1e5f4e', colorHover: '#2a7a63' },
  { id: 'crypto',     label: 'Crypto',      value: 12, color: '#7b2034', colorHover: '#9b3048' },
  { id: 'cash',       label: 'Cash',        value:  8, color: '#5a6a8a', colorHover: '#4a5a7a' },
];

export const KPI_DATA = [
  {
    id: 'total-assets',
    label: 'Total Assets',
    value: '$1,284,650',
    trend: '+12.4%',
    trendDir: 'up',
    icon: '🏦',
    accentColor: '#1a3360',
    bg: 'rgba(26,51,96,0.08)',
  },
  {
    id: 'monthly-income',
    label: 'Monthly Income',
    value: '$24,890',
    trend: '+8.2%',
    trendDir: 'up',
    icon: '💰',
    accentColor: '#1e5f4e',
    bg: 'rgba(30,95,78,0.08)',
  },
  {
    id: 'credit-score',
    label: 'Credit Score',
    value: '784',
    trend: '+18 pts',
    trendDir: 'up',
    icon: '⭐',
    accentColor: '#b8862a',
    bg: 'rgba(184,134,42,0.08)',
  },
  {
    id: 'loan-outstanding',
    label: 'Loan Outstanding',
    value: '$186,400',
    trend: '-3.1%',
    trendDir: 'down',
    icon: '📋',
    accentColor: '#7b2034',
    bg: 'rgba(123,32,52,0.08)',
  },
];

export const TRANSACTIONS = [
  { id: 1, merchant: 'Apple Inc.',      icon: '🍎', category: 'Technology', catColor: '#1a3360', catBg: 'rgba(26,51,96,0.10)',  date: 'Jun 17, 2026', amount: '-$1,299.00', type: 'debit',  status: 'completed' },
  { id: 2, merchant: 'Salary Credit',   icon: '💼', category: 'Income',     catColor: '#1e5f4e', catBg: 'rgba(30,95,78,0.10)',  date: 'Jun 15, 2026', amount: '+$8,500.00', type: 'credit', status: 'completed' },
  { id: 3, merchant: 'Amazon Shopping', icon: '📦', category: 'Shopping',   catColor: '#b8862a', catBg: 'rgba(184,134,42,0.10)',date: 'Jun 14, 2026', amount: '-$342.50',  type: 'debit',  status: 'completed' },
  { id: 4, merchant: 'Netflix',         icon: '🎬', category: 'Media',      catColor: '#7b2034', catBg: 'rgba(123,32,52,0.10)', date: 'Jun 13, 2026', amount: '-$15.99',   type: 'debit',  status: 'completed' },
  { id: 5, merchant: 'Dividend Payout', icon: '📈', category: 'Investment', catColor: '#1a3360', catBg: 'rgba(26,51,96,0.10)',  date: 'Jun 12, 2026', amount: '+$2,148.00', type: 'credit', status: 'completed' },
  { id: 6, merchant: 'Zomato',          icon: '🍽️', category: 'Food',       catColor: '#1e5f4e', catBg: 'rgba(30,95,78,0.10)',  date: 'Jun 11, 2026', amount: '-$76.30',   type: 'debit',  status: 'pending'   },
  { id: 7, merchant: 'Google Cloud',    icon: '☁️', category: 'Technology', catColor: '#1a3360', catBg: 'rgba(26,51,96,0.10)',  date: 'Jun 10, 2026', amount: '-$420.00',  type: 'debit',  status: 'failed'    },
  { id: 8, merchant: 'Bond Interest',   icon: '🏛️', category: 'Investment', catColor: '#b8862a', catBg: 'rgba(184,134,42,0.10)',date: 'Jun 09, 2026', amount: '+$1,050.00', type: 'credit', status: 'completed' },
];

export const CREDIT_FACTORS = [
  { label: 'Payment History',    value: 98, color: '#1e5f4e' },
  { label: 'Credit Utilization', value: 22, color: '#1a3360' },
  { label: 'Credit Age',         value: 74, color: '#b8862a' },
  { label: 'Credit Mix',         value: 85, color: '#7b2034' },
];

export const TOTAL_PORTFOLIO = 1284650;
