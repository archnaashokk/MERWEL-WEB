import type {MetadataRoute} from 'next';
import {products} from '../lib/products';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';const routes=['','/shop','/our-story','/contact','/wishlist'];return [...routes.map(path=>({url:`${base}${path}`,lastModified:new Date()})),...products.map(product=>({url:`${base}/product/${product.id}`,lastModified:new Date()}))]}
