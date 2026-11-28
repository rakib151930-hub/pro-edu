import { useState } from "react";
import { images } from "../app/data";

const links = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Deals", href: "#register" },
  { label: "Success", href: "#success" },
  { label: "About", href: "#about" },
  { label: "Register", href: "#register" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="mx-auto max-w-[1320px] px-4 sm:px-6">
      <div className="flex items-center justify-between py-5">
        <a href="#home">
          <img src={images.logo} alt="Pro Edu" className="h-7 w-auto" />
        </a>

        <nav className="hidden gap-8 text-sm text-gray-500 md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#register"
          className="hidden rounded border border-brand px-5 py-2 text-sm text-brand hover:bg-brand hover:text-white md:block"
        >
          Register
        </a>

        <button
          className="text-2xl md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-3 pb-4 text-gray-600 md:hidden">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}