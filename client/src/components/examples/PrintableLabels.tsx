import PrintableLabels from "../PrintableLabels";

export default function PrintableLabelsExample() {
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

  return <PrintableLabels labels={sampleLabels} />;
}
