// Mock data for the LinguaTrust app

export const user = {
  name: 'James Maddox',
};

// Mock user database
export const users = [
    {
        id: '1',
        fullName: 'Valued Customer',
        email: 'user@example.com',
        password: 'password123'
    }
]

export const accounts = [
  {
    type: 'Fiat',
    title: 'INNOVEST PACIFIC TRUST',
    holder: 'James Maddox',
    accountLabel: 'Fiat Account',
    accountNumber: '•••• 4600',
    balanceLabel: 'Available Balance',
    balance: '$27,149,461.14',
    status: 'Active',
    usdEquivalent: null,
    exchangeRate: null,
    rateType: null,
  },
  {
    type: 'Crypto',
    title: 'BITCOIN WALLET',
    holder: 'James Maddox',
    accountLabel: 'Crypto Account',
    accountNumber: '₿ BTC',
    balanceLabel: 'Bitcoin Balance',
    balance: '0.00000097 BTC',
    usdEquivalent: '= $108,183,80',
    exchangeRate: '• 1 BTC = $110,799',
    rateType: 'Live Rate',
    status: null,
  },
];

export const notifications = [
  {
    date: '15 NOV, 2022',
    title: 'Maintenance and System Upgrade',
    description: 'Dear Customer, We wish to inform you that we will be undergoing scheduled maintenance and system upgrades to enhance our services...',
  },
  {
    date: '24 APRIL, 2022',
    title: 'Card Top Up',
    description: 'Dear Customer,We are pleased to inform you that your card, ending in 0752 has been successfully topped up with an amount of $1260.00...',
  },
  {
    date: '17 APRIL, 2022',
    title: 'Card Application Approved',
    description: 'Dear Customer, We are pleased to confirm that your application for a Visa card has been approved on 17 April 2022 at 11:40 AM...',
  },
  {
    date: '14 APRIL, 2022',
    title: 'Card Application Submitted',
    description: 'Dear Customer, We confirm that your application for a Visa card was successfully submitted on 14 April 2022...',
  },
  {
    date: '11 APRIL, 2022',
    title: 'Login Attempt Notification',
    description: 'Dear Customer, We detected a login attempt to your Innovest Pacific Trust account on April 11, 2022...',
  },
];

export type Transaction = {
    type: string;
    description: string;
    amount: string;
    date: string;
};

export const activityFeed: Transaction[] = [
    {
        type: "DIRECT DEPOSIT",
        description: "#CDT0000439 ASHLEY SANCHEZ",
        amount: "+$1,000,000.00",
        date: "20 May 2025"
    },
    {
        type: "DIRECT DEPOSIT",
        description: "#CDT0000438 GAZPROM",
        amount: "+$19,000,340.68",
        date: "17 April 2025"
    },
    {
        type: "COUNTER CREDIT",
        description: "#CDT0000437",
        amount: "+$22,995.00",
        date: "26 April 2022"
    },
    {
        type: "ROBINHOOD WEB",
        description: "#DBT0000261 DES-FUNDS",
        amount: "-$1,000.00",
        date: "26 April 2022"
    },
    {
        type: "ROBINHOOD WEB",
        description: "#DBT0000260 DES-FUNDS",
        amount: "-$1,000.00",
        date: "26 April 2022"
    },
    {
        type: "COUNTER CREDIT",
        description: "#CDT000436",
        amount: "+$980.00",
        date: "25 April 2022"
    },
    {
        type: "DIRECT CAPITAL",
        description: "#DBT0000259 KEVIN JOE CO.",
        amount: "-$573.00",
        date: "25 April 2022"
    },
    {
        type: "ROBINHOOD WEB",
        description: "#DBT0000258 DES-FUNDS",
        amount: "-$3,000.00",
        date: "24 April 2022"
    },
    {
        type: "BANK OF AMERICA ATM",
        description: "#CDT0000435 DEPOSIT EASTLAND",
        amount: "+$3,110.00",
        date: "23 April 2022"
    },
    {
        type: "DIRECT CAPITAL",
        description: "#DBT0000287 MR. JAMES SHARP",
        amount: "-$0.00",
        date: "12 April 2022"
    }
];
