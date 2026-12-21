// Demo data for the customer dashboard preview.
// Replace with real account data when customer login is built.

export const mockCustomer = {
  initials: "RS",
  name: "Rahul Sharma",
  phone: "+91 98765 43210",
  address: "Dispur, Guwahati",
  deliveryTime: "Before 8:30 AM",
  whatsapp: "+91 98765 43210",
  memberSince: "April 2026",
};

export const mockOrders = [
  {
    id: 1,
    items: "Power Morning Combo",
    date: "Mon, 21 Dec 2026",
    status: "delivered",
    amount: 189,
  },
  {
    id: 2,
    items: "Fresh Start Combo",
    date: "Sat, 19 Dec 2026",
    status: "delivered",
    amount: 149,
  },
  {
    id: 3,
    items: "Overnight Oats + Green Detox",
    date: "Fri, 18 Dec 2026",
    status: "delayed",
    amount: 208,
  },
  {
    id: 4,
    items: "Power Morning Combo",
    date: "Tue, 22 Dec 2026",
    status: "pending",
    amount: 189,
  },
];

export const mockPayments = [
  {
    id: 1,
    plan: "30 Day Plan",
    date: "1 Dec 2026",
    method: "UPI",
    amount: 2699,
  },
  {
    id: 2,
    plan: "15 Day Plan",
    date: "15 Nov 2026",
    method: "UPI",
    amount: 1499,
  },
];

export const mockSubscription = {
  plan: "30 Day Plan",
  startDate: "1 Dec 2026",
  renewsOn: "31 Dec 2026",
  deliveriesDone: 17,
  totalDeliveries: 26,
  upcomingDeliveries: [
    { date: "Tue, 22 Dec", status: "confirmed" },
    { date: "Wed, 23 Dec", status: "confirmed" },
    { date: "Thu, 24 Dec", status: "confirmed" },
    { date: "Fri, 25 Dec", status: "confirmed" },
    { date: "Sat, 26 Dec", status: "confirmed" },
    { date: "Sun, 27 Dec", status: "off" },
    { date: "Mon, 28 Dec", status: "confirmed" },
  ],
};
