import { IBM_Plex_Sans } from 'next/font/google';

const fontSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

export const fonts = [fontSans.variable];
