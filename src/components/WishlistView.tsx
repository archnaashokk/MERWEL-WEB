'use client';
import Link from 'next/link';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { products, formatPrice } from '../lib/products';
import { useStore } from './Store';

export default function WishlistView(){
 const {wish,toggle,add}=useStore();
 const items=products.filter(p=>wish.includes(p.id));
 return <section className="wishlist-page"><span className="eyebrow">SAVED FOR LATER</span><h1>Your wishlist.</h1><p className="shop-intro">A considered edit of pairs you love.</p>{items.length?<div className="product-grid">{items.map(p=><article className="product-card" key={p.id}><div className="prod-image"><Link href={`/product/${p.id}`}><img src={p.image} alt={p.name}/></Link><button className="wish-btn active" aria-label="Remove from wishlist" onClick={()=>toggle(p.id)}><Heart size={18} fill="currentColor"/></button></div><div className="product-meta"><div><Link href={`/product/${p.id}`} className="product-name">{p.name}</Link><span className="product-category">{p.category} · {p.color}</span></div><div className="price">{formatPrice(p.price)}</div></div><button className="button white-button full" onClick={()=>add({id:p.id,size:p.sizes[0],color:p.color,qty:1})}>Move to bag <ShoppingBag size={16}/></button></article>)}</div>:<div className="empty-cart"><p>Your wishlist is ready for a favourite.</p><Link className="button white-button" href="/shop">Discover the collection <ArrowRight size={16}/></Link></div>}</section>
}
