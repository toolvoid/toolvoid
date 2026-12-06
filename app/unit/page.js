import UnitClient from './UnitClient'
import { createToolMetadata } from '../../lib/toolMetadata'

export const metadata = {
  title: "Free Unit Converter Online — ToolVoid",
  description: "Convert between units of measurement online for free. Length, mass, volume, temperature, area, speed, time, and more. Instant conversion, no sign-up needed.",
  keywords: ["free unit converter online", "unit converter", "measurement converter", "length converter", "weight converter"],
  openGraph: {
    title: "Free Unit Converter | ToolVoid",
    description: "Convert length, mass, volume, temperature, area, speed, time units online for free.",
    url: "https://toolvoid.com/unit",
  },
  ...createToolMetadata('unit'),
}

export default function Page() {
  return <UnitClient />;
}
