import { books } from "@/data/books"; import { mockOrders } from "@/data/mock"; import type { Book, Order } from "@/types";
const wait=(ms=250)=>new Promise(r=>setTimeout(r,ms));
export const bookService={ async getAll():Promise<Book[]>{await wait();return books;}, async getBySlug(slug:string):Promise<Book|undefined>{await wait(120);return books.find(b=>b.slug===slug);}, async search(q:string):Promise<Book[]>{await wait(150);const s=q.trim().toLowerCase();return books.filter(b=>[b.title,b.author,b.publisher,b.isbn].some(v=>v.toLowerCase().includes(s)));} };
export const orderService={async getAll():Promise<Order[]>{await wait();return mockOrders;}};
