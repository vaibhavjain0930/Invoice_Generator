export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number | string;
  rate: number | string;
  amount: number | string;
}

export interface InvoiceData {
  invoiceNumber: string;
  invoiceDate: string;
  fromName: string;
  fromEmail: string;
  clientName: string;
  clientEmail: string;
  items: InvoiceItem[];
  taxRate: number | string;
  subtotal: number | string;
  taxAmount: number;
  total: number;
}
