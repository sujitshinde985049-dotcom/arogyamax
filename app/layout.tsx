import './globals.css';import Header from '@/components/Header';
export const metadata={title:'Arogya Max | Digital Healthcare Platform',description:'Find trusted doctors and book online consultations.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<footer className="footer"><div className="container"><h3>Arogya Max</h3><p>Trusted doctors. Better care. Anytime.</p><small>Teleconsultation is not for emergencies. Call local emergency services for urgent care.</small></div></footer></body></html>}
