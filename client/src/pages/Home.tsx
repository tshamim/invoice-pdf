import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FileText, Tag } from "lucide-react";
import PrintableInvoices from "@/components/PrintableInvoices";

export default function Home() {
  const sampleInvoices = [
    {
      orderNo: "5",
      invoiceDate: "14/01/2024",
      cod: "2,000.00 Tk",
      customerName: "Test Customer",
      customerAddress: "Dhaka, Bangladesh",
      customerPhone: "123456789",
      items: [
        {
          name: "খেজুর বানাম বরফি + honey",
          price: "2,000.00 Tk",
          quantity: 1,
          total: "2,000.00 Tk",
        },
      ],
      productTotal: "2,000.00 Tk",
      shipping: "0.00 Tk",
      payableAmount: "2,000.00 Tk",
      paid: "0.00 Tk",
      due: "2,000.00 Tk",
      barcodeValue: "PFLbd-2342343",
      pointCodeName: "Gazipur-B9",
      routeCode: "D",
      bottomLeft: "🌐 devsify.com",
      bottomRight: "On behalf of PaperFly",
    },
    {
      orderNo: "6",
      invoiceDate: "14/01/2024",
      cod: "1,500.00 Tk",
      customerName: "Another Customer",
      customerAddress: "Uttara, Dhaka",
      customerPhone: "987654321",
      items: [
        {
          name: "Product Sample Item",
          price: "1,500.00 Tk",
          quantity: 1,
          total: "1,500.00 Tk",
        },
      ],
      productTotal: "1,500.00 Tk",
      shipping: "0.00 Tk",
      payableAmount: "1,500.00 Tk",
      paid: "0.00 Tk",
      due: "1,500.00 Tk",
      barcodeValue: "PFLbd-2342343",
      pointCodeName: "Gazipur-B9",
      routeCode: "D",
      bottomLeft: "🌐 devsify.com",
      bottomRight: "On behalf of PaperFly",
    },
    {
      orderNo: "7",
      invoiceDate: "14/01/2024",
      cod: "3,200.00 Tk",
      customerName: "Third Customer",
      customerAddress: "Mirpur, Dhaka",
      customerPhone: "555666777",
      items: [
        {
          name: "Premium Product Bundle",
          price: "3,200.00 Tk",
          quantity: 1,
          total: "3,200.00 Tk",
        },
      ],
      productTotal: "3,200.00 Tk",
      shipping: "0.00 Tk",
      payableAmount: "3,200.00 Tk",
      paid: "0.00 Tk",
      due: "3,200.00 Tk",
      barcodeValue: "PFLbd-2342343",
      pointCodeName: "Gazipur-B9",
      routeCode: "D",
      bottomLeft: "🌐 devsify.com",
      bottomRight: "© paperfly.com.bd",
    },
  ];

  return (
    <div>
      {/* Navigation */}
      <div className="no-print p-4 bg-gray-100 border-b flex gap-3">
        <Button variant="default" data-testid="button-nav-invoices">
          <FileText className="w-4 h-4 mr-2" />
          Invoices
        </Button>
        <Link href="/labels">
          <Button variant="outline" data-testid="button-nav-labels">
            <Tag className="w-4 h-4 mr-2" />
            Shipping Labels
          </Button>
        </Link>
      </div>
      
      <PrintableInvoices invoices={sampleInvoices} />
    </div>
  );
}
