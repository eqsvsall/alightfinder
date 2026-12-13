import type {Metadata} from 'next';
import {Space_Grotesk, JetBrains_Mono} from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-grotesk',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'PresetFinder Studio',
  description:
    'Mesin pencari dan penyaring link preset Alight Motion (5MB, XML Google Drive, Sound MediaFire) dari deskripsi dan komentar YouTube serta TikTok.',
  openGraph: {
    title: 'PresetFinder Studio',
    description:
      'Mesin pencari dan penyaring link preset Alight Motion (5MB, XML Google Drive, Sound MediaFire) dari deskripsi dan komentar YouTube serta TikTok.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PresetFinder Studio',
    description:
      'Mesin pencari dan penyaring link preset Alight Motion (5MB, XML Google Drive, Sound MediaFire) dari deskripsi dan komentar YouTube serta TikTok.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#ece8ff] text-[#111111] antialiased selection:bg-[#ffe27a] selection:text-[#111111]"
        style={{fontFamily: 'var(--font-body), sans-serif'}}
      >
        {children}
      </body>
    </html>
  );
}
