import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useInvoice } from "@/context/invoice-context";

export const InvoiceTaxAndTotals = () => {
  const { invoice, updateInvoice } = useInvoice();

  //function to handle tax rate
  function handleTaxRateChange(value: string) {
    if (value === "") {
      updateInvoice({ taxRate: "" });
    } else {
      const numVal = Number.parseFloat(value);
      if (!isNaN(numVal) && numVal >= 0 && numVal <= 100) {
        updateInvoice({ taxRate: numVal });
      }
    }
  }

  const handleTaxRateBlur = () => {
    if (invoice.taxRate === "" || isNaN(Number(invoice.taxRate))) {
      updateInvoice({ taxRate: 0 });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tax & Totals</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-col-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="taxRate">Tax Rate (%)</Label>
          <Input
            type="number"
            id="taxRate"
            min={0}
            max={100}
            step={0.01}
            value={invoice.taxRate}
            onChange={(e) => handleTaxRateChange(e.target.value)}
            onBlur={handleTaxRateBlur}
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${Number(invoice.subtotal).toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span>Tax ({invoice.taxRate}%)</span>
            <span>${invoice.taxAmount.toFixed(2)}</span>
          </div>

          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total : </span>
            <span>${invoice.total.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
