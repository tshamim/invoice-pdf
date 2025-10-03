import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FileText, Tag } from "lucide-react";
import PrintableLabels from "@/components/PrintableLabels";

export default function Labels() {
  const sampleLabels = [
    {
      orderNo: "5",
      customerName: "Test Customer",
      customerAddress: "Dhaka, Bangladesh",
      customerPhone: "123456789",
      barcodeValue: "PFLbd-2342343",
      pointCodeName: "Gazipur-B9",
      routeCode: "D",
      cod: "2,000.00 Tk"
    },
    {
      orderNo: "6",
      customerName: "Another Customer",
      customerAddress: "Uttara, Dhaka",
      customerPhone: "987654321",
      barcodeValue: "PFLbd-2342343",
      pointCodeName: "Gazipur-B9",
      routeCode: "D",
      cod: "1,500.00 Tk"
    },
    {
      orderNo: "7",
      customerName: "Third Customer",
      customerAddress: "Mirpur, Dhaka",
      customerPhone: "555666777",
      barcodeValue: "PFLbd-2342343",
      pointCodeName: "Gazipur-B9",
      routeCode: "D",
      cod: "3,200.00 Tk"
    },
    {
      orderNo: "8",
      customerName: "Fourth Customer",
      customerAddress: "Banani, Dhaka",
      customerPhone: "444555666",
      barcodeValue: "PFLbd-2342343",
      pointCodeName: "Gazipur-B9",
      routeCode: "D",
      cod: "1,800.00 Tk"
    }
  ];

  return (
    <div>
      {/* Navigation */}
      <div className="no-print p-4 bg-gray-100 border-b flex gap-3">
        <Link href="/">
          <Button variant="outline" data-testid="button-nav-invoices-from-labels">
            <FileText className="w-4 h-4 mr-2" />
            Invoices
          </Button>
        </Link>
        <Button variant="default" data-testid="button-nav-labels">
          <Tag className="w-4 h-4 mr-2" />
          Shipping Labels
        </Button>
      </div>
      
      <PrintableLabels labels={sampleLabels} />
    </div>
  );
}
