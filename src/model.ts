export type Layer = 'cities' | 'events' | 'people' | 'water' | 'culture' | 'boundaries';
export type RecordItem = {id:string; name:string; modern:string; layer:Layer; start:number; end:number; coordinates:[number,number]; description:string; status:'example'|'draft'; sources:string[]};
export const layers: {id:Layer; name:string; icon:string; color:string}[] = [
{id:'cities',name:'城市聚落',icon:'◎',color:'#1c6860'}, {id:'events',name:'历史事件',icon:'◇',color:'#ba613e'}, {id:'people',name:'人物行迹',icon:'⌁',color:'#765796'}, {id:'water',name:'水运交通',icon:'≈',color:'#5086a1'}, {id:'culture',name:'文化地标',icon:'✧',color:'#a38436'}, {id:'boundaries',name:'行政区划',icon:'▧',color:'#7b867f'}];
export const visibleAt = (item:{start:number;end:number}, year:number) => item.start <= year && year <= item.end;
export const nextYear = (year:number, step=1) => Math.min(907, Math.max(618, year+step));
export const period = (year:number) => year<712?'初唐':year<755?'盛唐':year<835?'中唐':'晚唐';
