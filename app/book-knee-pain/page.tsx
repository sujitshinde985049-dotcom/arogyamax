import type {Metadata} from 'next';import WhatsAppBookingPage from '@/components/WhatsAppBookingPage';
export const metadata:Metadata={title:'Book Knee Pain Consultation on WhatsApp',description:'Request an Arogya Max Knee Pain Consultation and receive payment, confirmation and WhatsApp video consultation instructions.',alternates:{canonical:'/book-knee-pain'}};
export default function Page(){return <WhatsAppBookingPage service="Knee Pain Consultation"/>}
