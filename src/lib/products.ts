export type Gender='Men'|'Women';
export type Product={id:string,name:string,gender:Gender,category:string,subcategory:string,collections:string[],price:number,oldPrice?:number,color:string,sizes:string[],image:string,gallery:string[],tag?:string,description:string};
export const categoryTree={
Men:[
{name:'Sneakers',subcategories:['Low-top','High-top','Retro','Minimal']},
{name:'Formal',subcategories:['Oxford','Derby','Brogues','Monk Strap']},
{name:'Loafers',subcategories:['Penny','Tassel','Suede']},
{name:'Casual',subcategories:['Canvas','Slip-on','Boat Shoes']},
{name:'Sandals',subcategories:['Leather','Sports','Casual']},
{name:'Slides',subcategories:['Minimal','Comfort','Premium']},
{name:'Boots',subcategories:['Chelsea','Ankle','Chukka']},
{name:'Sports',subcategories:['Running','Training','Walking']}],
Women:[
{name:'Sneakers',subcategories:['Retro','Minimal','Platform']},
{name:'Heels',subcategories:['Stilettos','Kitten','Block','Pumps']},
{name:'Flats',subcategories:['Ballet','Pointed-toe','Everyday']},
{name:'Sandals',subcategories:['Flat','Strappy','T-Strap']},
{name:'Mary Janes',subcategories:['Classic','Platform']},
{name:'Loafers',subcategories:['Classic','Chunky','Minimal']},
{name:'Slides',subcategories:['Everyday','Premium']},
{name:'Boots',subcategories:['Ankle','Knee-high']}]
} as const;
export const specialCollections=['New Arrivals','Trending Now','Best Sellers','Just Dropped','Everyday Essentials','Office Wear','Occasion Wear','Premium Collection','Sale & Offers'];
export const products:Product[]=[
{id:'slingback',name:'The No. 04 Slingback',gender:'Women',category:'Heels',subcategory:'Stilettos',collections:['Best Sellers','Occasion Wear','Premium Collection','Sale & Offers'],price:6490,oldPrice:8290,color:'Burgundy',sizes:['36','37','38','39','40'],image:'/images/slingback.webp',gallery:['/images/slingback.webp','/images/slingback-gallery-2.webp'],tag:'Bestseller',description:'A refined pointed-toe silhouette in polished leather, balanced on a sculptural mid heel.'},
{id:'court',name:'The Everyday Court',gender:'Women',category:'Heels',subcategory:'Pumps',collections:['New Arrivals','Just Dropped','Office Wear'],price:5890,color:'Burgundy',sizes:['36','37','38','39','40'],image:'/images/court.webp',gallery:['/images/court.webp','/images/court-gallery-2.webp'],tag:'New',description:'Quiet confidence for long days and late evenings. Finished in supple, rich leather.'},
{id:'muse',name:'Muse Leather Sandal',gender:'Women',category:'Sandals',subcategory:'Strappy',collections:['Trending Now','Everyday Essentials'],price:4290,color:'Brown',sizes:['36','37','38','39','40'],image:'/images/muse-sandal.webp',gallery:['/images/muse-sandal.webp','/images/muse-gallery-2.webp'],description:'An effortless warm-weather staple with considered straps and a cushioned footbed.'},
{id:'atelier',name:'Atelier Mary Jane',gender:'Women',category:'Mary Janes',subcategory:'Classic',collections:['Trending Now','Occasion Wear','Sale & Offers'],price:4990,oldPrice:5990,color:'Burgundy',sizes:['36','37','38','39','40'],image:'/images/atelier-mary-jane.webp',gallery:['/images/atelier-mary-jane.webp','/images/atelier-gallery-2.webp'],tag:'Limited',description:'A modern classic with a delicate buckle and a softly squared toe.'},
{id:'stride',name:'Studio Leather Sneaker',gender:'Men',category:'Sneakers',subcategory:'Low-top',collections:['New Arrivals','Just Dropped','Trending Now','Everyday Essentials'],price:5490,color:'Ivory',sizes:['36','37','38','39','40','41'],image:'/images/stride-sneaker.webp',gallery:['/images/stride-sneaker.webp','/images/stride-gallery-2.webp'],tag:'New',description:'Clean lines, premium leather, all-day ease. The sneaker that goes everywhere.'},
{id:'loafer',name:'The Sunday Loafer',gender:'Men',category:'Loafers',subcategory:'Penny',collections:['Best Sellers','Everyday Essentials','Office Wear','Premium Collection'],price:6990,color:'Brown',sizes:['37','38','39','40','41'],image:'/images/sunday-loafer.webp',gallery:['/images/sunday-loafer.webp','/images/loafer-gallery-2.webp'],description:'A softly structured loafer in polished leather, made for a life in motion.'},
{id:'formal',name:'Forma Oxford',gender:'Men',category:'Formal',subcategory:'Oxford',collections:['Office Wear','Premium Collection'],price:7490,color:'Black',sizes:['39','40','41','42','43'],image:'/images/forma-oxford.webp',gallery:['/images/forma-oxford.webp','/images/formal-gallery-2.webp'],description:'Sharp, timeless lines meet a comfortable sole in this enduring formal shoe.'},
{id:'weekend',name:'Weekend Slide',gender:'Men',category:'Slides',subcategory:'Comfort',collections:['Everyday Essentials'],price:3290,color:'Tan',sizes:['36','37','38','39','40'],image:'/images/weekend-slide.webp',gallery:['/images/weekend-slide.webp','/images/weekend-gallery-2.webp'],description:'An easy slip-on with softly padded straps and a grounded, everyday sole.'}];
export const formatPrice=(n:number)=>`₹${n.toLocaleString('en-IN')}`;
