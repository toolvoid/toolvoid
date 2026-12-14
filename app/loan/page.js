import LoanClient from './LoanClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Personal Loan Eligibility Calculator India — ToolVoid",
  description: "Check your personal loan eligibility and calculate monthly EMI with our free loan calculator for India. Instant approval estimation based on income, age, and credit score.",
  keywords: ["personal loan eligibility calculator India", "loan eligibility calculator", "personal loan India", "loan calculator", "EMI eligibility"],
  openGraph: {
    title: "Personal Loan Eligibility Calculator | ToolVoid",
    description: "Check personal loan eligibility and calculate EMI instantly for Indian borrowers. Free and private.",
    url: "https://toolvoid.com/loan",
  },
  ...createToolMetadata('loan'),
}

export default function Page() {
  return (
    <>
      <div style={{maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem 0'}}>
        <h1 style={{fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem'}}>Personal Loan Eligibility Calculator</h1>
        <p style={{color: '#6b6b85', lineHeight: 1.7, fontSize: '1rem'}}>
          Enter your income, existing payments, and loan assumptions to estimate what you could borrow and what the monthly payment might be. Saved scenarios stay in this browser.
        </p>
      </div>
      <LoanClient />
      <script type="application/json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is this loan eligibility calculator free?",
            "acceptedAnswer": { "@type": "Answer", "text": "You can compare loan scenarios without signing in." }
          },
          {
            "@type": "Question",
            "name": "How is loan eligibility calculated?",
            "acceptedAnswer": { "@type": "Answer", "text": "The tool estimates borrowing capacity using your inputs and its own repayment assumptions. A lender makes the approval decision." }
          },
          {
            "@type": "Question",
            "name": "What does the calculator save?",
            "acceptedAnswer": { "@type": "Answer", "text": "Saved results, including your loan inputs, stay in your browser. ToolVoid does not receive your loan inputs. The site uses cookies as described in the Privacy Policy." }
          }
        ]
      })}} />
    </>
  )
}
