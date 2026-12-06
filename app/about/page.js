import Link from 'next/link'
import BackButton from './BackButton'

export const metadata = {
  title: 'About ToolVoid',
  description: 'ToolVoid is a set of free online tools built by Sparsh Pathak for creators and everyday users in India.',
  alternates: {
    canonical: 'https://toolvoid.com/about',
  },
}

export default function AboutPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#07070f', color: '#f0f0fa', padding: '5rem 1.25rem', fontFamily: 'system-ui, sans-serif' }}>
      <style>{`.content-link{color:#00FFB2;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}.content-link:hover{color:#8fe7c8;text-decoration-thickness:2px}.content-link:focus-visible{color:#8fe7c8;outline:2px solid #00FFB2;outline-offset:3px;border-radius:2px}`}</style>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <BackButton />
        <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', marginBottom: '1rem' }}>About ToolVoid</h1>

        <p style={{ color: 'rgba(255,255,255,.7)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
          I&apos;m Sparsh Pathak, the founder and owner of ToolVoid. I build and maintain the site from Punjab, India.
        </p>

        <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '.75rem' }}>Why I started ToolVoid</h2>
        <p style={{ color: 'rgba(255,255,255,.7)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
          I started ToolVoid in 2026 to make everyday tasks such as resizing a photo, preparing an invoice, or checking a loan payment easier to do for free.
        </p>

        <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '.75rem' }}>What you can find here</h2>
        <p style={{ color: 'rgba(255,255,255,.7)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
          ToolVoid has tools for everyday tasks. These include an EMI calculator, a JSON formatter, PDF tools, image tools, and a photo and signature resizer for Indian exam forms. There are also AI tools for hashtags, keywords, scripts and images. The Guides section has step-by-step guides with worked examples.
        </p>

        <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '.75rem' }}>How ToolVoid earns money</h2>
        <p style={{ color: 'rgba(255,255,255,.7)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
          ToolVoid is free to use. The site shows Google ads. Some AI features have daily limits. The Privacy Policy explains how cookies and ads work.
        </p>

        <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '.75rem' }}>Who runs it</h2>
        <p style={{ color: 'rgba(255,255,255,.7)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
          You can find me on LinkedIn. <a className="content-link" href="https://www.linkedin.com/in/sparsh-pathak-330118330/" target="_blank" rel="noopener noreferrer">Sparsh Pathak on LinkedIn</a>.
        </p>

        <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '.75rem' }}>Contact</h2>
        <p style={{ color: 'rgba(255,255,255,.7)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '2rem' }}>
          Write to <a className="content-link" href="mailto:hello@toolvoid.com">hello@toolvoid.com</a>, or use the <Link className="content-link" href="/contact">Contact page</Link>.
        </p>
      </div>
    </main>
  )
}
