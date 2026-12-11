import * as React from "react";
import { PageComponentProps } from "shell";

export default function CheckoutPage({ piral }: PageComponentProps) {
  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-lg bg-cart p-6 text-white">
        <h2 className="text-2xl font-semibold">
          This is the checkout page from cart-mfe
        </h2>
      </section>
      <piral.Extension name="product-recommendation" />
    </div>
  );
}
