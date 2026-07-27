import type {Metadata} from 'next';import WhatsAppBookingPage from '@/components/WhatsAppBookingPage';
export const metadata:Metadata={title:'Book Weight Loss Consultation on WhatsApp',description:'Request a personalised Arogya Max Weight Loss Consultation and receive payment, confirmation and WhatsApp video consultation instructions.',alternates:{canonical:'/book-weight-loss'}};
export default function Page(){return <WhatsAppBookingPage service="Weight Loss Consultation"/>}
