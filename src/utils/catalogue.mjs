export function searchProducts(products,query='',category='',make='',model='') {
 const q=query.trim().toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 return products.filter(p=>(!category||p.category===category)&&(!make||p.make===make)&&(!model||p.model===model)&&(!q||[p.name,p.part,p.oem,p.category,p.make,p.model].some(v=>v.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'').includes(q))));
}
export function cleanCart(value,ids){if(!Array.isArray(value))return [];return value.filter(x=>x&&ids.includes(x.id)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=999).filter((x,i,a)=>a.findIndex(y=>y.id===x.id)===i).map(x=>({id:x.id,qty:x.qty}));}
export function orderMessage(items,customer={}) {return ['AB Spare Parts — order enquiry',...Object.entries(customer).map(([k,v])=>`${k}: ${v}`),'Requested parts:',...items.map(x=>`${x.name} | ${x.part} | Quantity: ${x.qty}`),'Please confirm price, availability and vehicle compatibility.'].join('\n');}
export function whatsappUrl(number,message){const n=number.replace(/\D/g,'');return n.length>=8&&n.length<=15?`https://wa.me/${n}?text=${encodeURIComponent(message)}`:null;}
