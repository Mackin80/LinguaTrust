// Mock data for the LinguaTrust app

export const user = {
  name: 'James Michael Maddox',
};

export const accounts = [
  {
    type: 'Fiat',
    title: 'INNOVEST PACIFIC TRUST',
    holder: 'James Michael Maddox',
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
    holder: 'James Michael Maddox',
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
