export type WhatsAppService='Weight Loss Consultation'|'Knee Pain Consultation'|'General Support';
export function getWhatsAppNumber(){return(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'').replace(/\D/g,'')}
export function buildWhatsAppUrl(message:string){const number=getWhatsAppNumber();const base=number?`https://wa.me/${number}`:'https://wa.me/';return`${base}?text=${encodeURIComponent(message)}`}
export function isWhatsAppConfigured(){return getWhatsAppNumber().length>=10}
