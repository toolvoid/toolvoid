import QrClient from './QrClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Free QR Code Generator Online — ToolVoid",
  description: "Create QR codes and barcodes, or draw decorative fingerprint and grid patterns.",
  keywords: ["free qr code generator online", "qr code maker", "barcode generator", "custom qr code", "qr creator"],
  openGraph: {
    title: "Free QR Code Generator | ToolVoid",
    description: "Create QR codes and barcodes with custom colors.",
    url: "https://toolvoid.com/qr",
  },
  ...createToolMetadata('qr'),
}

export default function Page() {
  return <QrClient />;
}
