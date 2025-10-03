import ShippingLabel from "../ShippingLabel";

export default function ShippingLabelExample() {
  return (
    <ShippingLabel
      orderNo="5"
      customerName="Test Customer"
      customerAddress="Dhaka, Bangladesh"
      customerPhone="123456789"
      barcodeValue="PFLbd-2342343"
      pointCodeName="Gazipur-B9"
      routeCode="D"
      cod="2,000.00 Tk"
    />
  );
}
