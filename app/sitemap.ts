import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {const routes=['','/about','/products','/sustainability','/careers','/contact']; return routes.map(r=>({url:`https://bidcoindustry.com${r}`,lastModified:new Date()}));}
