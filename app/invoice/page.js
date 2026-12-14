import InvoiceClient from './InvoiceClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Free Invoice Generator PDF Download — ToolVoid",
  description: "Create professional invoices online for free and download as PDF. Generate invoices with custom logo, items, tax, and payment details. No sign-up needed.",
  keywords: ["free invoice generator PDF download", "invoice maker", "create invoice online", "invoice generator", "free PDF invoice"],
  openGraph: {
    title: "Free Invoice Generator PDF Download | ToolVoid",
    description: "Create professional invoices online for free and download as PDF. Custom logo, items, tax included.",
    url: "https://toolvoid.com/invoice",
  },
  ...createToolMetadata('invoice'),
}

export default function Page() {
  return (
    <>
      <div style={{maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem 0'}}>
        <h1 style={{fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem'}}>Invoice Generator</h1>
        <p style={{color: '#6b6b85', lineHeight: 1.7, fontSize: '1rem'}}>
          Enter your business and customer details, add line items, and set the applicable taxes and payment terms. Preview the invoice before downloading it as a PDF.
        </p>
      </div>
      <InvoiceClient />
      <script type="application/json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is this invoice generator free to use?",
            "acceptedAnswer": { "@type": "Answer", "text": "You can create and download an invoice without signing in." }
          },
          {
            "@type": "Question",
            "name": "Can I download invoices as PDF?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes, you can download any invoice as a professional PDF file ready for emailing or printing." }
          },
          {
            "@type": "Question",
            "name": "Can I add my logo and customize the design?",
            "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. You can upload your business logo, set your company details, choose color schemes, and customize templates to match your brand." }
          }
        ]
      })}} />
    </>
  )
}
