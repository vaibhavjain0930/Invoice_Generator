import React from "react";
import {InvoiceBasicDetails} from "./invoice-basic-details";
import {InvoiceContactDetails} from "./invoice-contact-details";
import {InvoiceItemsLists} from "./invoice-items-list";
import {InvoiceTaxAndTotals} from "./invoice-tax-and-totals";

export const InvoiceForm = () => {
  return (
    <div className="space-y-4">
      <InvoiceBasicDetails />
      <InvoiceContactDetails />
      <InvoiceItemsLists />
      <InvoiceTaxAndTotals />
    </div>
  );
};
