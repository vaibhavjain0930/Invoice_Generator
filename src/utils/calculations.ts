import { InvoiceItem } from "@/types/invoice-types";

export const calculateInvoiceTotal = (
  items: InvoiceItem[],
  taxRate: number | string
) => {
  const subtotal = items.reduce(
    (total, item) => total + Number(item.amount),
    0
  );
  const taxAmount = subtotal * (Number(taxRate) / 100);
  const total = subtotal + taxAmount;
  return { subtotal, taxAmount, total };
};
