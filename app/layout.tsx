import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Arogyamax | Personalised Online Healthcare',
  description: 'Consult trusted doctors online for weight management, knee pain and everyday health concerns.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <footer className="footer" id="contact">
          <div className="container footer-grid">
            <div>
              <Link href="/" className="brand footer-brand">
                <span className="brand-mark">A</span>
                <span><strong>Arogyamax</strong><small>Care. Consult. Cure.</small></span>
              </Link>
              <p>Digital-first care for healthier Indian families.</p>
            </div>
            <div><h4>Care</h4><Link href="/doctors">Find doctors</Link><Link href="/book">Book consultation</Link><Link href="/#services">Our services</Link></div>
            <div><h4>Company</h4><Link href="/#process">How it works</Link><Link href="/#about">About</Link><Link href="/admin">Admin</Link></div>
            <div><h4>Important</h4><p>Teleconsultation is not for emergencies. Contact local emergency services for urgent care.</p></div>
          </div>
          <div className="container footer-bottom">© {new Date().getFullYear()} Arogyamax. All rights reserved.</div>
        </footer>
      </body>
    </html>
  );
}
