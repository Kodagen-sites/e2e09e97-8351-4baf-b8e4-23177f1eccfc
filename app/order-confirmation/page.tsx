import { Suspense } from "react";
import OrderConfirmationClient from "./OrderConfirmationClient";

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <OrderConfirmationClient />
    </Suspense>
  );
}
