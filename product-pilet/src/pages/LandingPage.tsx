import * as React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <section className="rounded-lg bg-brand p-6 text-white">
      <h2 className="text-2xl font-semibold">
        This is the landing page component from product-mfe
      </h2>
      <nav className="mt-4 flex flex-col items-start gap-2">
        <Link className="underline hover:no-underline" to="/30722/csc">
          product page
        </Link>
        <Link className="underline hover:no-underline" to="/30722/favorite">
          fav page
        </Link>
      </nav>
    </section>
  );
}
