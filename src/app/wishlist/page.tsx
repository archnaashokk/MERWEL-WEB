import type { Metadata } from 'next';
import WishlistView from '../../components/WishlistView';
export const metadata:Metadata={title:'Wishlist | MERWEL',description:'Your saved MERWEL footwear.'};
export default function Page(){return <WishlistView/>}
