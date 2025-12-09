import type { Metadata } from 'next';
import './globals.css';
import { LabHeader } from '@/components/layout/LabHeader';

export const metadata: Metadata = {
  title: 'Travel Laboratory // Project TL',
  description: 'Open sourcing the journey.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-lab-sans bg-[var(--lab-bg)] text-[var(--lab-text-main)] min-h-screen flex flex-col">
        <LabHeader />
        <div className="flex-1 pt-16"> {/* Add padding for fixed header */}
          {children}
        </div>
      </body>
    </html>
  );
}
