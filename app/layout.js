import { Poppins } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Motion from '../components/Motion';
import FooterHeight from '../components/FooterHeight';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata = {
  title: 'Host a Retreat in Bali | Floating Leaf Eco-Luxury Retreat',
  description: 'Host a private wellness, yoga, or corporate retreat at Floating Leaf in Bali, with planning support, nourishing food, and authentic local experiences.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#183C2C',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <Motion />
        <FooterHeight />
        {children}
      </body>
    </html>
  );
}
