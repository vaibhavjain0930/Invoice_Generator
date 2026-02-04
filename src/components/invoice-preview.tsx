import React from "react";
import { Button } from "./ui/button";
import { ArrowLeft, Download } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { useInvoice } from "@/context/invoice-context";
import { formatDate } from "@/utils/invoice-format-date";
import { generatePDF } from "@/utils/generatePDF";

export const InvoicePreview = ({ onBack }: { onBack: () => void }) => {
  const { invoice } = useInvoice();

  //function to download the pdf file
  function handleDownloadPDF() {
    generatePDF(invoice);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Invoice Preview</h1>
          <div className="space-x-2">
            <Button
              variant={"outline"}
              className="cursor-pointer"
              size={"sm"}
              onClick={onBack}
            >
              <ArrowLeft className="w-4 h-4" /> Back to Edit
            </Button>
            <Button
              className="cursor-pointer"
              size={"sm"}
              onClick={handleDownloadPDF}
            >
              <Download className="w-4 h-4" /> Download PDF
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-8">
            {/* invoice header  */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">INVOICE</h1>
                <p className="text-gray-600">{invoice.invoiceNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">
                  Date : {formatDate(invoice.invoiceDate)}
                </p>
              </div>
            </div>

            {/* invoice body  */}

            {/* from/to  */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h1 className="font-semibold mb-2">From :</h1>
                <p className="font-medium">{invoice.fromName}</p>
                <p className="text-gray-600">{invoice.fromEmail}</p>
              </div>
              <div>
                <h1 className="font-semibold mb-2">To :</h1>
                <p className="font-medium">{invoice.clientName}</p>
                <p className="text-gray-600">{invoice.clientEmail}</p>
              </div>
            </div>

            {/* items tables  */}
            <Table className="w-full mb-8">
              <TableHeader>
                <TableRow className="border-b-2">
                  <TableHead className="text-left py-2">Description</TableHead>
                  <TableHead className="text-center py-2">Quantity</TableHead>
                  <TableHead className="text-right py-2">Rate</TableHead>
                  <TableHead className="text-right py-2">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.items.map((item) => (
                  <TableRow key={item.id} className="border-b">
                    <TableCell className="text-left py-2">
                      {item.description}
                    </TableCell>
                    <TableCell className="text-center py-2">
                      {item.quantity}
                    </TableCell>
                    <TableCell className="text-right py-2">
                      {item.rate}
                    </TableCell>
                    <TableCell className="text-right py-2">
                      {item.amount}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* totals  */}
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{Number(invoice.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({invoice.taxRate})</span>
                  <span>{invoice.taxAmount}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total : </span>
                  <span>{invoice.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
