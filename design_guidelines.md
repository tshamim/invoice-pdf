# Design Guidelines: Printable Invoice Template

## Design Approach
**Utility-Focused Print Document** - This is a functional invoice template optimized for printing, not a web application. Design decisions prioritize clarity, printability, and efficient paper usage.

## Core Design Principles
1. **Print-First Design**: All measurements and spacing optimized for A4 paper (297mm × 210mm)
2. **High Contrast**: Black text on white background for optimal print quality
3. **Clear Hierarchy**: Bold headers, structured data tables, distinct sections
4. **Efficient Layout**: Maximize paper usage while maintaining readability

## Layout System

**A4 Print Layout**
- Each invoice: 99mm height (3 invoices per page)
- Full width: 210mm (A4 width)
- Cut lines: 1px dashed border between invoices (#cccccc)
- Margins: 10mm on all sides of each invoice section

**Spacing**
- Section padding: 8px (internal spacing)
- Between elements: 4px-8px
- Table row spacing: 2px
- Cut line zones: 3mm dotted borders

## Typography

**Font Family**: System fonts for reliable printing
- Primary: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif

**Font Sizes**
- Company name/logo: 18px, bold
- Section headers: 12px, semi-bold
- Body text: 10px, regular
- Table data: 9px, regular
- Point/Route codes: 11px, medium
- Barcode label: 8px

## Color Palette

**Print-Optimized Colors** (HSL format)
- Text: 0 0% 0% (pure black)
- Borders: 0 0% 80% (light gray)
- Cut lines: 0 0% 70% (medium gray, dashed)
- Background: 0 0% 100% (white)
- Table headers: 0 0% 95% (very light gray background)

## Component Specifications

### Invoice Header
- Company logo/name: Top-left, 18px bold
- Invoice number: Top-right, aligned
- Date and billing info: Below header, 2-column grid

### Information Sections
- Billing/Shipping: Side-by-side layout (50/50 split)
- Labels: Bold, 10px
- Values: Regular, 10px
- Line height: 1.4 for readability

### Barcode Section
- Barcode: JsBarcode library, CODE128 format
- Display value: "PFLbd-2342343"
- Barcode height: 40px
- Below barcode: Point code "Gazipur-B9" (left), Route code "D" (right)

### Order Table
- Bordered table with alternating row backgrounds
- Headers: Bold, 10px, light gray background
- Columns: S/N, Product Info, Unit Price, Quantity, Total
- Right-align numeric values
- Total row: Bold, larger font (11px)

### Cut Lines
- Dotted border: 1px dashed #999999
- Scissors icon: Small SVG or text symbol (✂) at left edge
- Text: "Cut along dotted line" in 8px gray text

## Print Media Specifications

**@media print rules**
- Remove all shadows and unnecessary decorative elements
- Ensure pure black (#000000) text for crisp printing
- Page breaks: avoid breaking invoices mid-section
- Hide print button when printing
- Margins: 0mm (handled by invoice internal spacing)

## Barcode Implementation
- Library: JsBarcode (CODE128 format)
- Value: "PFLbd-2342343"
- Width: 2, Height: 40
- Display value: true (show text below barcode)
- Font size: 12px

## Point & Route Display
- Point code and name: "Gazipur-B9" (11px, medium weight)
- Route code: "D" (11px, medium weight, right-aligned)
- Position: Directly below barcode, full width flex layout

## Quality Standards
- All text must be crisp and readable when printed
- Tables must have clear borders (0.5px solid)
- Adequate spacing prevents cramped appearance
- Barcode must scan reliably (test print required)
- Cut lines visible but not intrusive
- Each invoice section self-contained and complete