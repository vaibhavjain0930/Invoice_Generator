import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "./ui/button";
import { PlusCircle } from "lucide-react";
import { InvoiceItem } from "./invoice-item";
import { useInvoice } from "@/context/invoice-context";

export const InvoiceItemsLists = () => {
  const { invoice, addItem } = useInvoice();

  return (
    <Card>
      <CardHeader className="flex justify-between item-center flex-row">
        <CardTitle>Invoice Items</CardTitle>
        <Button
          variant="outline"
          className="cursor-pointer"
          size="sm"
          onClick={addItem}
        >
          <PlusCircle className="w-4 h-4 mr-2" /> Add Item
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {invoice.items.map((item, index) => (
          <InvoiceItem
            key={item.id}
            item={item}
            index={index}
            canRemove={invoice.items.length > 1}
          />
        ))}
      </CardContent>
    </Card>
  );
};
