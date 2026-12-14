import PasswordClient from './PasswordClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Strong Password Generator Free — ToolVoid",
  description: "Generate strong, secure, random passwords instantly with our free password generator. Custom length, include symbols, numbers, uppercase and lowercase for maximum security.",
  keywords: ["strong password generator free", "secure password creator", "random password maker", "password generator online", "strong password maker"],
  openGraph: {
    title: "Strong Password Generator | ToolVoid",
    description: "Generate strong, secure passwords instantly with customizable length, symbols, and numbers.",
    url: "https://toolvoid.com/password",
  },
  ...createToolMetadata('password'),
}

export default function Page() {
  return (
    <>
      <PasswordClient />
      <script type="application/json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is this password generator free?",
            "acceptedAnswer": { "@type": "Answer", "text": "You can generate passwords, passphrases, and PINs without signing in." }
          },
          {
            "@type": "Question",
            "name": "Where are passwords generated?",
            "acceptedAnswer": { "@type": "Answer", "text": "The tool generates them in your browser and saves recent results in this browser’s history panel." }
          },
          {
            "@type": "Question",
            "name": "Can I customize which characters are included?",
            "acceptedAnswer": { "@type": "Answer", "text": "Choose uppercase letters, lowercase letters, numbers, and symbols, and set a length from 8 to 128 characters." }
          }
        ]
      })}} />
    </>
  )
}
