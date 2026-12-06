import { createToolMetadata } from '../../lib/toolMetadata';
import KeywordClient from './KeywordClient';
export const metadata = {
  ...createToolMetadata('keyword'),
  title: 'Keyword Generator for SEO Ideas and Content | ToolVoid',
  description: 'Generate SEO keywords for free, find long-tail ideas, and plan content faster with ToolVoid. Sign in with Google for 10 free generations per day.',
  alternates: { canonical: 'https://toolvoid.com/keyword' },
  openGraph: {
    title: 'Keyword Generator for SEO Ideas and Content | ToolVoid',
    description: 'Generate SEO keywords for free, find long-tail ideas, and plan content faster with ToolVoid.',
    url: 'https://toolvoid.com/keyword',
    type: 'website',
  },
};

export default function Page() {
  return <KeywordClient />;
}
