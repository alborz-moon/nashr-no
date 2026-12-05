import { Suspense } from "react";
import BooksClient from "./BooksClient";
export default function BooksPage(){return <Suspense fallback={<div className="container page-space">در حال بارگذاری فروشگاه...</div>}><BooksClient/></Suspense>}
