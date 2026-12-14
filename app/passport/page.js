import PassportClient from './PassportClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  ...createToolMetadata('passport'),
  title: 'Passport Photo Maker for Visa and ID Photos | ToolVoid',
  description: 'Crop a portrait using passport, visa, or ID photo presets. Download a JPG or create a sheet to print.',
  alternates: { canonical: 'https://toolvoid.com/passport' },
  openGraph: {
    title: 'Passport Photo Maker for Visa and ID Photos | ToolVoid',
    description: 'Crop a portrait to a document photo preset and download a JPG or a print sheet.',
    url: 'https://toolvoid.com/passport',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <PassportClient />
      <div style={{maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem 0'}}>
        <h1 style={{fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem'}}>Free Passport Photo Maker Online</h1>
        <p style={{color: '#d1d5db', lineHeight: 1.7, fontSize: '1rem'}}>
          Choose a passport, visa, or ID photo preset, then adjust the crop and download a JPG. Compare the result with your document’s current photo instructions before submitting it.
        </p>
      </div>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 1.25rem', color: '#6b6b85' }}>
        Related tools: <a href="/keyword" style={{ color: '#7dd3fc' }}>Keyword generator</a> · <a href="/tts" style={{ color: '#7dd3fc' }}>Text to speech</a> · <a href="/guides/passport-photo-size-india" style={{ color: '#7dd3fc' }}>Indian passport photo size and rules</a>
      </div>
      <script type="application/json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is this passport photo maker free?",
            "acceptedAnswer": { "@type": "Answer", "text": "You can crop and download photos without creating an account." }
          },
          {
            "@type": "Question",
            "name": "Does it support different country requirements?",
            "acceptedAnswer": { "@type": "Answer", "text": "The presets include India, US, UK and EU passport sizes and a Schengen visa size. Check the instructions for your application." }
          },
          {
            "@type": "Question",
            "name": "Are my photos uploaded to a server?",
            "acceptedAnswer": { "@type": "Answer", "text": "No. Everything runs in your browser. Your photos never leave your device, ensuring your privacy is protected." }
          }
        ]
      })}} />
    </>
  )
}
