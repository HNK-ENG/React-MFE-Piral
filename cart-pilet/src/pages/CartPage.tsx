import * as React from "react";
import { Link } from "react-router-dom";
import type { PageComponentProps } from "shell";

export default function CartPage({ piral }: PageComponentProps) {
  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-lg bg-cart p-6 text-white">
        <h2 className="text-2xl font-semibold">
          This is the cart page from cart-mfe
        </h2>
        <nav className="mt-4 flex flex-col items-start gap-2">
          <Link className="underline hover:no-underline" to="/30723/checkout">
            → checkout
          </Link>
          <Link className="underline hover:no-underline" to="/30723/checkout/login">
            → checkout - login
          </Link>
        </nav>
      </section>
      <piral.Extension name="product-recommendation" />
    </div>
  );
}
