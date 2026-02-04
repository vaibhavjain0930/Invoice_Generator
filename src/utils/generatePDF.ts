import { InvoiceData } from "@/types/invoice-types";
import jsPDF from "jspdf";
import { formatDate } from "./invoice-format-date";

export const generatePDF = (invoice: InvoiceData) => {
  const doc = new jsPDF();
  let y = 30;

  //for title
  doc.setFontSize(20);
  doc.text("Invoice", 20, y);
  doc.setFontSize(12);
  doc.text(`Invoice Number: #${invoice.invoiceNumber}`, 120, y);
  y += 15;

  //for date
  doc.text(`Date: ${formatDate(invoice.invoiceDate)}`, 120, y);
  y += 20;

  //for from details
  doc.setFontSize(14);
  doc.text(`From : `, 20, y);
  doc.text(`To : `, 120, y);
  y += 10;

  //for client details
  doc.setFontSize(10);
  doc.text(`${invoice.fromName}`, 20, y);
  doc.text(`${invoice.clientName}`, 120, y);
  y += 6;

  //for email details
  doc.setFontSize(10);
  doc.text(`${invoice.fromEmail}`, 20, y);
  doc.text(`${invoice.clientEmail}`, 120, y);
  y += 20;

  //items header
  doc.setFontSize(10);
  doc.text(`Description`, 20, y);
  doc.text(`Qty`, 120, y);
  doc.text(`Rate`, 140, y);
  doc.text(`Amount`, 150, y);
  y += 5;
  doc.line(20, y, 190, y);
  y += 10;

  //items details
  invoice.items.forEach((item) => {
    doc.text(`${item.description}`, 20, y);
    doc.text(`${item.quantity}`, 120, y);
    doc.text(`${item.rate}`, 150, y);
    doc.text(`${item.amount}`, 180, y);
    y += 8;
  });

  y += 10;
  doc.line(140, y, 190, y);
  y += 10;

  //for total
  doc.text("Subtotal : ", 150, y);
  doc.text(`${Number(invoice.subtotal).toFixed(2)}`, 170, y);
  y += 8;
  doc.text(`Tax (${invoice.taxRate}%) : `, 150, y);
  doc.text(`${invoice.taxAmount.toFixed(2)}`, 170, y);
  y += 8;
  doc.text("Total : ", 150, y);
  doc.text(`${invoice.total.toFixed(2)}`, 170, y);
  y += 10;

  //to download the file
  doc.save(`invoice-${invoice.invoiceNumber}.pdf`);
};
