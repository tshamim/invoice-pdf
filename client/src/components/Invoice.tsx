import Barcode from "react-barcode";
import logoImage from "@assets/generated_images/Green_tree_company_logo_a1cbfc7d.png";
import paperflyLogo from "@assets/stock_images/paperfly_courier_del_6b53cefd.jpg";
import { Scissors } from "lucide-react";

interface InvoiceItem {
  name: string;
  price: string;
  quantity: number;
  total: string;
}

interface InvoiceProps {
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

export default function Invoice({
  orderNo,
  invoiceDate,
  cod,
  customerName,
  customerAddress,
  customerPhone,
  items,
  productTotal,
  shipping,
  payableAmount,
  paid,
  due,
  barcodeValue,
  pointCodeName,
  routeCode,
  bottomLeft,
  bottomRight,
}: InvoiceProps) {
  return (
    <div className="invoice-container bg-white text-black p-4 w-full" data-testid="invoice-container">
      {/* Header */}
      <div className="flex justify-between items-start mb-4 gap-4">
        <div className="flex items-start gap-3">
          <img 
            src={logoImage} 
            alt="Company Logo" 
            className="w-12 h-12 object-contain"
            data-testid="img-company-logo"
          />
          <div>
            <h1 className="text-lg font-bold" data-testid="text-company-name">Sarker Food Test</h1>
            <p className="text-xs" data-testid="text-company-phone">123456789900</p>
            <p className="text-xs" data-testid="text-company-address">Uttara-11, Dhaka, Bangladesh</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="mb-1">
            <span className="text-xs font-semibold">Order No</span>
            <span className="text-xs ml-2" data-testid="text-order-no">: #{orderNo}</span>
          </div>
          <div className="mb-1">
            <span className="text-xs font-semibold">Invoice Date</span>
            <span className="text-xs ml-2" data-testid="text-invoice-date">: {invoiceDate}</span>
          </div>
          <div>
            <span className="text-xs font-semibold">COD:</span>
            <span className="text-xs ml-2" data-testid="text-cod">: {cod}</span>
          </div>
        </div>
      </div>

      {/* Billing Info */}
      <div className="mb-3">
        <h2 className="text-sm font-bold mb-1" data-testid="text-billing-header">BILLING TO:</h2>
        <p className="text-xs font-semibold" data-testid="text-customer-name">{customerName}</p>
        <p className="text-xs" data-testid="text-customer-address">{customerAddress}</p>
        <p className="text-xs" data-testid="text-customer-phone">{customerPhone}</p>
      </div>

      {/* Courier Partner */}
      <div className="flex items-center justify-end gap-2 mb-2 pb-2 border-b border-gray-200">
        <span className="text-xs font-semibold text-gray-600">Courier Partner:</span>
        <img 
          src={paperflyLogo} 
          alt="PaperFly" 
          className="h-6 object-contain"
          data-testid="img-paperfly-logo"
        />
        <span className="text-xs font-bold" style={{ color: 'rgb(126, 34, 206)' }} data-testid="text-paperfly-name">PaperFly</span>
      </div>

      {/* Items Table */}
      <table className="w-full mb-3 text-xs border-collapse" data-testid="table-items">
        <thead>
          <tr style={{ backgroundColor: 'rgb(126, 34, 206)' }} className="text-white">
            <th className="text-left py-1 px-2 font-semibold" data-testid="header-item-name">ITEM NAME</th>
            <th className="text-right py-1 px-2 font-semibold" data-testid="header-price">PRICE</th>
            <th className="text-center py-1 px-2 font-semibold" data-testid="header-qty">QTY</th>
            <th className="text-right py-1 px-2 font-semibold" data-testid="header-total">TOTAL</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index} className="border-b border-gray-200" data-testid={`row-item-${index}`}>
              <td className="py-1 px-2" data-testid={`text-item-name-${index}`}>{item.name}</td>
              <td className="text-right py-1 px-2" data-testid={`text-item-price-${index}`}>{item.price}</td>
              <td className="text-center py-1 px-2" data-testid={`text-item-qty-${index}`}>{item.quantity}</td>
              <td className="text-right py-1 px-2" data-testid={`text-item-total-${index}`}>{item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary and Signature */}
      <div className="flex justify-between mb-3 gap-4">
        <div className="pt-6">
          <div className="border-t w-32 pt-1" style={{ borderColor: 'rgb(126, 34, 206)' }}>
            <p className="text-xs" data-testid="text-signature-label">SIGNATURE</p>
          </div>
        </div>
        
        <div className="text-right text-xs">
          <div className="flex justify-between gap-8 mb-1">
            <span className="font-semibold">Product Total</span>
            <span data-testid="text-product-total">: {productTotal}</span>
          </div>
          <div className="flex justify-between gap-8 mb-1">
            <span className="font-semibold">Shipping</span>
            <span data-testid="text-shipping">: {shipping}</span>
          </div>
          <div className="flex justify-between gap-8 mb-1">
            <span className="font-semibold">Payable Amount</span>
            <span data-testid="text-payable-amount">: {payableAmount}</span>
          </div>
          <div className="flex justify-between gap-8 mb-2">
            <span className="font-semibold">Paid</span>
            <span data-testid="text-paid">: {paid}</span>
          </div>
          <div className="border-t pt-1" style={{ borderColor: 'rgb(126, 34, 206)' }}>
            <div className="flex justify-between gap-8">
              <span className="font-bold">Due</span>
              <span className="font-bold" data-testid="text-due">: {due}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Barcode Section */}
      <div className="mb-3 flex justify-center">
        <div className="text-center">
          <Barcode 
            value={barcodeValue} 
            width={2}
            height={50}
            fontSize={14}
            displayValue={true}
            data-testid="barcode-element"
          />
          <div className="flex justify-between items-center gap-12 mt-2 text-sm">
            <span className="font-bold" style={{ color: 'rgb(126, 34, 206)' }} data-testid="text-point-code">{pointCodeName}</span>
            <span className="font-bold" style={{ color: 'rgb(126, 34, 206)' }} data-testid="text-route-code">Route: {routeCode}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-white py-1 px-2 flex justify-between items-center text-xs -mx-4" style={{ backgroundColor: 'rgb(126, 34, 206)' }}>
        <div className="flex items-center gap-2">
          <span data-testid="text-footer-left">{bottomLeft}</span>
        </div>
        <div className="flex items-center gap-2">
          <span data-testid="text-footer-phone">📞 123456789900</span>
        </div>
        <div>
          <span data-testid="text-footer-right">{bottomRight}</span>
        </div>
      </div>
    </div>
  );
}
