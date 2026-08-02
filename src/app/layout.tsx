import type { Metadata } from 'next';
import { Sidebar, MobileNav } from '@/components/navigation/Sidebar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Power Engineering Learn — Free 3rd & 4th Class',
  description: 'Free, interactive learning platform for Canadian Power Engineering certification. 4th and 3rd Class study materials, quizzes, animated equipment diagrams.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen">
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-screen overflow-x-hidden">
            {children}
          </main>
          <MobileNav />
        </div>
      </body>
    </html>
  );
}
