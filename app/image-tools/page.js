import ImageToolsClient from './ImageToolsClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Compress Image Online Free — ToolVoid",
  description: "Compress, resize, and optimize images online for free with our image tools. Reduce JPG, PNG, and WebP file sizes without losing quality. No uploads needed.",
  keywords: ["compress image online free", "image compressor", "resize image online", "optimize image", "free image tool"],
  openGraph: {
    title: "Compress Image Online Free | ToolVoid",
    description: "Compress, resize, and optimize JPG, PNG, WebP images for free. Files stay in your browser.",
    url: "https://toolvoid.com/image-tools",
  },
  ...createToolMetadata('image-tools'),
}

export default function Page() {
  return <ImageToolsClient />;
}
