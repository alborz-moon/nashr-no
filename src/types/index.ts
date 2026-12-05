export type BookFormat = "digital" | "physical";
export interface Book { id:string; slug:string; title:string; author:string; publisher:string; category:string; description:string; priceDigital:number; pricePhysical:number; rating:number; reviews:number; pages:number; year:number; isbn:string; cover:string; featured?:boolean; bestseller?:boolean; }
export interface CartItem { bookId:string; format:BookFormat; quantity:number; }
export type OrderStatus = "در انتظار پرداخت" | "در حال تولید" | "آماده ارسال" | "تحویل شده";
export interface Order { id:string; customer:string; book:string; format:BookFormat; amount:number; status:OrderStatus; date:string; }
