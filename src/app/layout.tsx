import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/app-context';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import WhatsappButton from '@/components/shared/whatsapp-button';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Palace Boys Hostel - Kottayam',
  description: 'Your ideal stay in Kottayam. Comfortable, secure, and affordable boys hostel.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@48,400,0,0" />
      </head>
      <body className="font-body antialiased">
        <AppProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <WhatsappButton />
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}
