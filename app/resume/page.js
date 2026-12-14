import ResumeClient from './ResumeClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Free Resume Builder — ToolVoid",
  description: "Build a resume in your browser with our resume builder. Customize templates, add experience, education, skills and download as PDF. No sign-up needed.",
  keywords: ["free ATS resume builder online", "resume maker", "free resume builder", "ATS friendly resume", "professional resume creator"],
  openGraph: {
    title: "Free Resume Builder | ToolVoid",
    description: "Build a resume in your browser. Customize templates and download PDF.",
    url: "https://toolvoid.com/resume",
  },
  ...createToolMetadata('resume'),
}

export default function Page() {
  return <ResumeClient />;
}
