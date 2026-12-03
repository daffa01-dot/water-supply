export type Depot = {
  id: string;
  name: string;
  owner: string;
  phone: string;
  address: string;
  status: "AKTIF" | "NONAKTIF";
};

export type DailySale = {
  id: string;
  date: string;
  depotId: string;
  depotName: string;
  plateNumber: string;
  price: number;
  notes: string;
};

export type DailyRevenue = {
  date: string;
  totalAmount: number;
  saleCount: number;
};
