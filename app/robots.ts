import type {MetadataRoute} from 'next';
export default function robots():MetadataRoute.Robots{const base=process.env.NEXT_PUBLIC_SITE_URL||'https://arogyamax.in';return{rules:[{userAgent:'*',allow:'/',disallow:['/admin','/dashboard','/doctor-dashboard','/api/']}],sitemap:`${base}/sitemap.xml`}}
