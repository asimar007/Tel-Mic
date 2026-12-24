export interface Currency {
  code: string;
  name: string;
  flag: string;
  bankBuysNotes: number;
  bankBuysTC: number;
}

export const currencyData: Currency[] = [
  {
    code: "USD",
    name: "USA",
    flag: "🇺🇸",
    bankBuysNotes: 29.5,
    bankBuysTC: 30.43,
  },
  {
    code: "EUR",
    name: "Euro",
    flag: "🇪🇺",
    bankBuysNotes: 38.86,
    bankBuysTC: 40.32,
  },
];
