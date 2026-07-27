import {MessageCircle} from 'lucide-react';import {buildWhatsAppUrl} from '@/lib/whatsapp';
export default function WhatsAppButton(){return <a className="floating-whatsapp" href={buildWhatsAppUrl('Hello Arogya Max, I need consultation support.')} target="_blank" rel="noopener noreferrer" aria-label="Chat with Arogya Max on WhatsApp"><MessageCircle size={25}/></a>}
