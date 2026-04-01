import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Adarsh Waghmare - Backend Developer Portfolio',
  description: 'Backend Developer specializing in PHP, Laravel, and modern JavaScript frameworks. Building scalable APIs and backend systems.',
  keywords: 'Backend Developer, PHP, Laravel, React, Node.js, Portfolio',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
