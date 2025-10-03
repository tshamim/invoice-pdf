import { Button } from "@/components/ui/button";
import { Printer, Scissors } from "lucide-react";
import ShippingLabel from "./ShippingLabel";

interface LabelData {
  orderNo: string;
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  barcodeValue: string;
  pointCodeName: string;
  routeCode: string;
  cod: string;
}

interface PrintableLabelsProps {
  labels: LabelData[];
}

export default function PrintableLabels({ labels }: PrintableLabelsProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      {/* Print Button - Hidden when printing */}
      <div className="no-print p-4 bg-gray-100">
        <Button onClick={handlePrint} data-testid="button-print-labels">
          <Printer className="w-4 h-4 mr-2" />
          Print Labels
        </Button>
      </div>

      {/* Labels Container - 2 labels per row */}
      <div className="print-labels-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          {labels.map((label, index) => (
            <div key={index} className="label-wrapper">
              <ShippingLabel {...label} />
              {/* Cut Line */}
              {index < labels.length - 1 && (
                <div className="cut-line-label flex items-center justify-center gap-2 my-2 py-2 border-t-2 border-dashed border-gray-400 no-print-cutline">
                  <Scissors className="w-4 h-4 text-gray-500" data-testid={`icon-scissors-label-${index}`} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          
          .no-print-cutline {
            display: flex !important;
          }
          
          .print-labels-container {
            width: 210mm;
            margin: 0;
            padding: 0;
          }
          
          .shipping-label {
            page-break-inside: avoid;
            width: 100mm;
            height: auto;
          }
          
          .label-wrapper {
            page-break-inside: avoid;
          }
          
          .cut-line-label {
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
          .print-labels-container {
            max-width: 210mm;
            margin: 0 auto;
            background: white;
          }
        }
      `}</style>
    </div>
  );
}
