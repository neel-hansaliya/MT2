import type { Metadata } from 'next';
// @ts-ignore: Next.js handles global CSS imports during compilation.
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
export const metadata: Metadata = { title: 'Meshwa Thaker | Fashion Model Portfolio', description: 'Fashion, film and editorial model portfolio.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SmoothScroll /><CustomCursor />{children}</body></html>;
}
