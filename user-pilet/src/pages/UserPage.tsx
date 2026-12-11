import * as React from "react";
import { Link } from "react-router-dom";

export default function UserPage() {
  return (
    <section className="rounded-lg bg-user p-6 text-white">
      <h2 className="text-2xl font-semibold">
        This is the user page from user-mfe
      </h2>
      <nav className="mt-4 flex flex-col items-start gap-2">
        <Link className="underline hover:no-underline" to="/30724/login">→ /30724/login</Link>
        <Link className="underline hover:no-underline" to="/30724/register">→ /30724/register</Link>
      </nav>
    </section>
  );
}
