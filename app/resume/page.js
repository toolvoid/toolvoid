import ResumeClient from './ResumeClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Free ATS Resume Builder Online — ToolVoid",
  description: "Build professional, ATS-friendly resumes online for free with our resume builder. Customize templates, add experience, education, skills and download as PDF. No sign-up needed.",
  keywords: ["free ATS resume builder online", "resume maker", "free resume builder", "ATS friendly resume", "professional resume creator"],
  openGraph: {
    title: "Free ATS Resume Builder | ToolVoid",
    description: "Build professional, ATS-friendly resumes online for free. Customize templates and download PDF.",
    url: "https://toolvoid.com/resume",
  },
  ...createToolMetadata('resume'),
}

export default function Page() {
  return <ResumeClient />;
}
