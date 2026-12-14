import TtsClient from './TtsClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  ...createToolMetadata('tts'),
  title: 'Text to Speech | ToolVoid',
  description: 'Listen to text with browser voices and adjust the speed and pitch. Supported browsers can record audio as WebM with permission.',
  alternates: { canonical: 'https://toolvoid.com/tts' },
  openGraph: {
    title: 'Text to Speech | ToolVoid',
    description: 'Listen to text and adjust the voice, speed, and pitch.',
    url: 'https://toolvoid.com/tts',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <div style={{maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem 0'}}>
        <h1 style={{fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem'}}>Free Text to Speech Converter Online</h1>
        <p style={{color: '#6b6b85', lineHeight: 1.7, fontSize: '1rem'}}>
          Listen to text using the voices available in your browser. In supported Chromium browsers, you can record playback as WebM by sharing the current tab with audio.
        </p>
      </div>
      <TtsClient />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 1.25rem', color: '#6b6b85' }}>
        Related tools: <a href="/story" style={{ color: '#7dd3fc' }}>Story generator</a> · <a href="/keyword" style={{ color: '#7dd3fc' }}>Keyword generator</a>
      </div>
      <script type="application/json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is this text to speech converter free?",
            "acceptedAnswer": { "@type": "Answer", "text": "You can use the tool without an account. The text box holds up to 5,000 characters." }
          },
          {
            "@type": "Question",
            "name": "Can I download the speech as an audio file?",
            "acceptedAnswer": { "@type": "Answer", "text": "Supported Chromium browsers can record a WebM file when you share the current tab with audio." }
          },
          {
            "@type": "Question",
            "name": "What voices and languages are available?",
            "acceptedAnswer": { "@type": "Answer", "text": "The list depends on your browser and device. You can adjust the speaking rate and pitch." }
          }
        ]
      })}} />
    </>
  )
}
