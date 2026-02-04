"use client";

import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import React, { useState } from "react";
import { InvoicePreview } from "@/components/invoice-preview";
import { InvoiceForm } from "@/components/invoice-form";

const Home = () => {
  const [preview, setPreview] = useState(false);

  if (preview) {
    return <InvoicePreview onBack={() => setPreview(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold">Invoice Generator</h1>
            <p className="text-gray-600">
              Create professional invoices in minutes
            </p>
          </div>
          <Button onClick={() => setPreview(true)} className="cursor-pointer">
            <Eye className="w-4 h-4" />
            Preview
          </Button>
        </div>
        <InvoiceForm />
      </div>
    </div>
  );
};

export default Home;
