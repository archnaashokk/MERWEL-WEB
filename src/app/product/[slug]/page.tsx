import type {Metadata} from 'next';
import {ProductPage} from '../../../components/Store';
import {products} from '../../../lib/products';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const{slug}=await params;const product=products.find(p=>p.id===slug);if(!product)return{title:'Footwear'};return{title:product.name,description:product.description,openGraph:{title:product.name,description:product.description,images:[product.image],type:'website'}}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const{slug}=await params;return <ProductPage slug={slug}/>}
