import QrClient from './QrClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Free QR Code Generator Online — ToolVoid",
  description: "Generate QR codes, barcodes, fingerprint patterns and data matrices instantly with our free online QR code generator. Custom colors, sizes, and export to PNG or SVG. No sign-up required.",
  keywords: ["free qr code generator online", "qr code maker", "barcode generator", "custom qr code", "qr creator"],
  openGraph: {
    title: "Free QR Code Generator | ToolVoid",
    description: "Generate QR codes, barcodes, and data matrices instantly. Custom colors, sizes, PNG/SVG export.",
    url: "https://toolvoid.com/qr",
  },
  ...createToolMetadata('qr'),
}

export default function Page() {
  return <QrClient />;
}
