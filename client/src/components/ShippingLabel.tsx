import Barcode from "react-barcode";
import logoImage from "@assets/generated_images/Green_tree_company_logo_a1cbfc7d.png";
import paperflyLogo from "@assets/stock_images/paperfly_courier_del_6b53cefd.jpg";

interface ShippingLabelProps {
  orderNo: string;
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  barcodeValue: string;
  pointCodeName: string;
  routeCode: string;
  cod: string;
}

export default function ShippingLabel({
  orderNo,
  customerName,
  customerAddress,
  customerPhone,
  barcodeValue,
  pointCodeName,
  routeCode,
  cod,
}: ShippingLabelProps) {
  return (
    <div className="shipping-label bg-white text-black border-2 border-black p-3 w-full" data-testid="shipping-label-container">
      {/* Header with logos */}
      <div className="flex justify-between items-center mb-3 pb-2 border-b-2 border-black">
        <div className="flex items-center gap-2">
          <img 
            src={logoImage} 
            alt="Company Logo" 
            className="w-10 h-10 object-contain"
            data-testid="img-label-company-logo"
          />
          <div>
            <h2 className="text-sm font-bold" data-testid="text-label-company-name">Sarker Food Test</h2>
            <p className="text-xs" data-testid="text-label-order-no">Order #{orderNo}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <img 
            src={paperflyLogo} 
            alt="PaperFly" 
            className="h-8 object-contain"
            data-testid="img-label-paperfly-logo"
          />
          <span className="text-xs font-bold" data-testid="text-label-paperfly">PaperFly</span>
        </div>
      </div>

      {/* Shipping To */}
      <div className="mb-3">
        <h3 className="text-xs font-bold mb-1 bg-black text-white px-2 py-1" data-testid="text-label-ship-to">SHIP TO:</h3>
        <div className="px-2 py-1">
          <p className="text-sm font-bold" data-testid="text-label-customer-name">{customerName}</p>
          <p className="text-xs" data-testid="text-label-customer-address">{customerAddress}</p>
          <p className="text-xs" data-testid="text-label-customer-phone">📞 {customerPhone}</p>
        </div>
      </div>

      {/* COD Amount */}
      <div className="mb-3 bg-black text-white px-2 py-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-bold" data-testid="text-label-cod-label">COD AMOUNT:</span>
          <span className="text-lg font-bold" data-testid="text-label-cod-amount">{cod}</span>
        </div>
      </div>

      {/* Barcode Section */}
      <div className="mb-3 flex justify-center border-t-2 border-b-2 border-black py-2">
        <div className="text-center">
          <Barcode 
            value={barcodeValue} 
            width={2}
            height={50}
            fontSize={14}
            displayValue={true}
            data-testid="label-barcode-element"
          />
        </div>
      </div>

      {/* Route Info */}
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="border-2 border-black p-2">
          <p className="text-xs font-semibold mb-1">Point Code</p>
          <p className="text-lg font-bold" data-testid="text-label-point-code">{pointCodeName}</p>
        </div>
        <div className="border-2 border-black p-2">
          <p className="text-xs font-semibold mb-1">Route Code</p>
          <p className="text-2xl font-bold" data-testid="text-label-route-code">{routeCode}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 text-center border-t-2 border-black pt-2">
        <p className="text-xs" data-testid="text-label-footer">🌐 devsify.com | On behalf of PaperFly</p>
      </div>
    </div>
  );
}
