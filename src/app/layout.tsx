import './globals.css';
import type { Metadata } from 'next';
import Store from '../components/Store';
export const metadata:Metadata={title:{default:'MERWEL | Made to Move With You',template:'%s | MERWEL'},description:'Considered premium footwear for wherever life takes you.',openGraph:{title:'MERWEL | Made to Move With You',description:'Considered premium footwear for wherever life takes you.',siteName:'MERWEL',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Store>{children}</Store></body></html>}
