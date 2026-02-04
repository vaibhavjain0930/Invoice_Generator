"use client";

import { InvoiceData, InvoiceItem } from "@/types/invoice-types";
import { calculateInvoiceTotal } from "@/utils/calculations";
import { initialInvoiceData } from "@/utils/invoice-initial-data";
import { createContext, useContext, useState } from "react";

interface InvoiceContextProps {
  invoice: InvoiceData;
  updateInvoice: (updates: Partial<InvoiceData>) => void;
  addItem: () => void;
  removeItem: (index: number) => void;
  updateItem: (
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => void;
}

const InvoiceContext = createContext<InvoiceContextProps | undefined>(
  undefined
);

export function InvoiceProvider({ children }: { children: React.ReactNode }) {
  const [invoice, setInvoice] = useState<InvoiceData>(initialInvoiceData);

  //function to update invoice data
  function updateInvoice(updates: Partial<InvoiceData>) {
    const newInvoice = { ...invoice, ...updates };
    if (updates.items || updates.taxRate !== undefined) {
      const { subtotal, taxAmount, total } = calculateInvoiceTotal(
        updates.items || invoice.items,
        updates.taxRate !== undefined ? updates.taxRate : invoice.taxRate
      );
      newInvoice.subtotal = subtotal;
      newInvoice.taxAmount = taxAmount;
      newInvoice.total = total;
    }
    setInvoice(newInvoice);
  }

  //function to add item into items of invoice
  function addItem() {
    const newItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      rate: 0,
      amount: 0,
    };
    updateInvoice({ items: [...invoice.items, newItem] });
  }

  //function to remove item from items of invoice
  function removeItem(index: number) {
    if (invoice.items.length > 1) {
      const newItems = invoice.items.filter((item, i) => i !== index);
      updateInvoice({ items: newItems });
    }
  }

  //function to update the item of invoice
  function updateItem(
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) {
    const newItems = [...invoice.items];
    newItems[index] = { ...newItems[index], [field]: value };
    if (field === "quantity" || field === "rate") {
      const qVal = newItems[index].quantity;
      const rateVal = newItems[index].rate;

      let quantity: number;
      if (typeof qVal === "string") {
        quantity = qVal === "" ? 0 : Number.parseInt(qVal);
      } else {
        quantity = qVal;
      }

      let rate: number;
      if (typeof rateVal === "string") {
        rate = rateVal === "" ? 0 : Number.parseInt(rateVal);
      } else {
        rate = rateVal;
      }

      newItems[index].amount = quantity * rate;
    }
    updateInvoice({ items: newItems });
  }

  return (
    <InvoiceContext.Provider
      value={{ invoice, updateInvoice, addItem, removeItem, updateItem }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}

// to consume the context
export function useInvoice() {
  const context = useContext(InvoiceContext);
  if (context === undefined) {
    throw new Error("useInvoice must be used within a InvoiceProvider");
  }
  return context;
}
