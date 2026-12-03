import type { DailyRevenue, DailySale } from "@/types";

export function getDailyRevenue(sales: DailySale[]): DailyRevenue[] {
  const grouped = new Map<string, DailyRevenue>();
  sales.forEach((sale) => addSale(grouped, sale));
  return [...grouped.values()].sort((a, b) => a.date.localeCompare(b.date));
}

export function getMonthlyRevenue(sales: DailySale[], month: string): number {
  return sales.filter((sale) => sale.date.startsWith(month)).reduce((sum, sale) => sum + sale.price, 0);
}

function addSale(grouped: Map<string, DailyRevenue>, sale: DailySale): void {
  const current = grouped.get(sale.date);
  if (current) {
    current.totalAmount += sale.price;
    current.saleCount += 1;
    return;
  }
  grouped.set(sale.date, { date: sale.date, totalAmount: sale.price, saleCount: 1 });
}
