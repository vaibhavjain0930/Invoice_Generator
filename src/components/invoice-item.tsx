import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Trash2 } from "lucide-react";
import { InvoiceItem as InvoiceItemType } from "@/types/invoice-types";
import { useInvoice } from "@/context/invoice-context";

interface InvoiceItemProps {
  item: InvoiceItemType;
  index: number;
  canRemove?: boolean;
}

export const InvoiceItem = ({ item, index, canRemove }: InvoiceItemProps) => {
  const { removeItem, updateItem } = useInvoice();

  function handleQuantityChange(value: string) {
    //Allow empty string temporarily, but convert to 1 if it's empty
    if (value === "") {
      updateItem(index, "quantity", "");
    } else {
      const numVal = Number.parseInt(value);
      if (!isNaN(numVal) && numVal >= 0) {
        updateItem(index, "quantity", numVal);
      }
    }
  }

  //function to handle blur
  const handleQuantityBlur = () => {
    if (item.quantity === "" || item.quantity === 0) {
      updateItem(index, "quantity", 1);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-4 p-4 border rounded-lg">
      <div className="col-span-5">
        <Label className="text-sm">Description</Label>
        <Input
          type="text"
          placeholder="Enter Description"
          className="mt-2"
          value={item.description}
          onChange={(e) => updateItem(index, "description", e.target.value)}
        />
      </div>

      <div className="col-span-2">
        <Label className="text-sm">Quantity</Label>
        <Input
          type="number"
          placeholder="Enter Quantity"
          className="mt-2"
          min={1}
          value={item.quantity}
          onChange={(e) => handleQuantityChange(e.target.value)}
          onBlur={handleQuantityBlur}
        />
      </div>

      <div className="col-span-2">
        <Label className="text-sm">Rate ($)</Label>
        <Input
          type="number"
          placeholder="Enter Rate"
          min={0}
          step={0.01}
          className="mt-2"
          value={item.rate}
          onChange={(e) => updateItem(index, "rate", Number(e.target.value))}
          onBlur={() => {
            if (item.rate === "") {
              updateItem(index, "rate", 0);
            }
          }}
        />
      </div>

      <div className="col-span-2">
        <Label className="text-sm">Amount</Label>
        <div className="h-9 px-3 py-1 mt-2 bg-gray-50 border rounded-md flex items-center">
          ${typeof item.amount === "number" ? item.amount.toFixed(2) : "0.00"}
        </div>
      </div>

      <div className="col-span-1 flex items-end">
        <Button
          variant={"destructive"}
          size={"icon"}
          className="cursor-pointer"
          disabled={!canRemove}
          onClick={() => removeItem(index)}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
