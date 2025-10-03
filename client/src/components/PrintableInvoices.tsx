import { Button } from "@/components/ui/button";
import { Printer, Scissors } from "lucide-react";
import Invoice from "./Invoice";

interface InvoiceItem {
  name: string;
  price: string;
  quantity: number;
  total: string;
}

interface InvoiceData {
  orderNo: string;
  invoiceDate: string;
  cod: string;
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  items: InvoiceItem[];
  productTotal: string;
  shipping: string;
  payableAmount: string;
  paid: string;
  due: string;
  barcodeValue: string;
  pointCodeName: string;
  routeCode: string;
  bottomLeft: string;
  bottomRight: string;
}

interface PrintableInvoicesProps {
  invoices: InvoiceData[];
}

export default function PrintableInvoices({ invoices }: PrintableInvoicesProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      {/* Print Button - Hidden when printing */}
      <div className="no-print p-4 bg-gray-100">
        <Button onClick={handlePrint} data-testid="button-print">
          <Printer className="w-4 h-4 mr-2" />
          Print Invoices
        </Button>
      </div>

      {/* A4 Page Container */}
      <div className="print-container">
        {invoices.map((invoice, index) => (
          <div key={index}>
            <Invoice {...invoice} />
            {/* Cut Line - Only show between invoices, not after the last one */}
            {index < invoices.length - 1 && (
              <div className="cut-line flex items-center justify-center gap-2 my-2 py-2 border-t-2 border-dashed border-gray-400 no-print-cutline">
                <Scissors className="w-4 h-4 text-gray-500" data-testid={`icon-scissors-${index}`} />
                <span className="text-xs text-gray-500" data-testid={`text-cut-line-${index}`}>
                  Cut along dotted line
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          
          .no-print-cutline {
            display: flex !important;
          }
          
          .print-container {
            width: 210mm;
            margin: 0;
            padding: 0;
          }
          
          .invoice-container {
            page-break-inside: avoid;
            height: auto;
            margin: 0;
          }
          
          .cut-line {
            page-break-inside: avoid;
          }
          
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          
          @page {
            size: A4;
            margin: 10mm;
          }
        }

        @media screen {
          .print-container {
            max-width: 210mm;
            margin: 0 auto;
            background: white;
          }
        }
      `}</style>
    </div>
  );
}
