import type {MetadataRoute} from 'next';
import {blogPosts,doctors} from '@/lib/data';
export default function sitemap():MetadataRoute.Sitemap{
 const base=process.env.NEXT_PUBLIC_SITE_URL||'https://arogyamax.in';
 const routes=['','/weight-loss','/knee-pain','/knee-assessment','/doctors','/book','/book-weight-loss','/book-knee-pain','/bmi-calculator','/health-calculators','/symptom-checker','/dashboard','/doctor-dashboard','/labs','/medicines','/blog','/auth'];
 const staticRoutes:MetadataRoute.Sitemap=routes.map(url=>({url:`${base}${url}`,lastModified:new Date(),changeFrequency:url===''?'daily':'weekly',priority:url===''?1:.8}));
 const doctorRoutes:MetadataRoute.Sitemap=doctors.map(x=>({url:`${base}/doctors/${x.slug}`,lastModified:new Date(),changeFrequency:'weekly',priority:.8}));
 const articleRoutes:MetadataRoute.Sitemap=blogPosts.map(x=>({url:`${base}/blog/${x.slug}`,lastModified:new Date(),changeFrequency:'monthly',priority:.7}));
 return [...staticRoutes,...doctorRoutes,...articleRoutes]
}
