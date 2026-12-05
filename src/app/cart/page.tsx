import { Suspense } from "react";
import CartClient from "./CartClient";
export default function CartPage(){return <Suspense fallback={<div className="container page-space">در حال بارگذاری سبد خرید...</div>}><CartClient/></Suspense>}
