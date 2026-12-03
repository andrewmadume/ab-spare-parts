import {Cog,Disc3,Zap,CarFront,Wind,Settings2,Droplets,Wrench,Package} from 'lucide-react';
const icons=[Cog,Settings2,Disc3,Wrench,Zap,CarFront,Wind,Droplets,Package,Wind,Disc3,CarFront];
export function PartArt({category=0,large=false}:{category?:number;large?:boolean}){const Icon=icons[category%icons.length];return <div className={`part-art ${large?'large':''}`} role="img" aria-label="Illustrative component silhouette"><div className="part-shadow"/><Icon strokeWidth={1.1}/><span>AB / COMPONENT SERIES</span></div>}
