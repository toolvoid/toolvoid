import DomainClient from './DomainClient'
import { createToolMetadata } from '../../lib/toolMetadata'

const faqs = [
  {
    question: 'What does the domain check show?',
    answer: 'The checker compares DNS responses across supported extensions. Confirm registration availability with a registrar before relying on a result.',
  },
  {
    question: 'Can I look up a registered domain?',
    answer: 'Open the WHOIS tab to see any registration details returned by the lookup, such as the registrar or expiry date.',
  },
];

export const metadata = createToolMetadata('domain');

export default function Page() {
  return (
    <>
      <div style={{maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem 0'}}>
        <h1 style={{fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem'}}>Domain Name Checker</h1>
        <p style={{color: '#6b6b85', lineHeight: 1.7, fontSize: '1rem'}}>
          Compare DNS results for a name across supported domain extensions. Confirm availability with a registrar before buying.
        </p>
      </div>
      <DomainClient />
      <section style={{maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 3rem'}}>
        <p style={{ margin: '0 0 12px', color: '#6b6b85', fontSize: 14 }}>
          Related tools: <a href="/keyword" style={{ color: '#2563eb' }}>Keyword generator</a> · <a href="/passport" style={{ color: '#2563eb' }}>Passport photo maker</a>
        </p>
        <h2 style={{fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem'}}>Domain availability checker FAQs</h2>
        <div style={{display: 'grid', gap: 10}}>
          {faqs.map(({question, answer}) => <details key={question} style={{border: '1px solid #e4e4eb', borderRadius: 10, padding: '0 16px'}}><summary style={{cursor: 'pointer', padding: '15px 0', fontWeight: 700}}>{question}</summary><p style={{color: '#6b6b85', lineHeight: 1.7, margin: '0 0 15px'}}>{answer}</p></details>)}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(({question, answer}) => ({"@type": "Question", "name": question, "acceptedAnswer": {"@type": "Answer", "text": answer}}))
      })}} />
    </>
  )
}
