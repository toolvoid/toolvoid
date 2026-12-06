import Base64Client from './Base64Client'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Base64 Encoder Decoder Online — ToolVoid",
  description: "Encode and decode Base64 data instantly with our free online Base64 encoder decoder. Convert text, images, and files to Base64 format. No sign-up needed.",
  keywords: ["base64 encoder decoder online", "base64 encode", "base64 decode", "base64 converter", "base64 tool"],
  openGraph: {
    title: "Base64 Encoder Decoder | ToolVoid",
    description: "Encode and decode Base64 data instantly. Convert text, images, and files to Base64 format free.",
    url: "https://toolvoid.com/base64",
  },
  ...createToolMetadata('base64'),
}

export default function Page() {
  return <Base64Client />;
}
