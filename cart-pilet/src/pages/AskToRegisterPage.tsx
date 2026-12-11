import * as React from "react";
import { Link } from "react-router-dom";

export default function AskToRegisterPage() {
  return (
    <section className="rounded-lg bg-cart p-6 text-white">
      <h2 className="text-2xl font-semibold">This is the AskToRegister page from cart-mfe</h2>
      <nav className="mt-4 flex flex-col items-start gap-2">
        <Link className="underline hover:no-underline" to="/30723/checkout/login">→ /30723/checkout/login</Link>
      </nav>
    </section>
  );
}
