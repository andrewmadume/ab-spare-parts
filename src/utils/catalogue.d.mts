import type {Product} from '../data/catalogue';
export function searchProducts(products:Product[],query?:string,category?:string,make?:string,model?:string):Product[];
export function cleanCart(value:unknown,ids:string[]):{id:string;qty:number}[];
export function orderMessage(items:{name:string;part:string;qty:number}[],customer?:Record<string,string>):string;
export function whatsappUrl(number:string,message:string):string|null;
