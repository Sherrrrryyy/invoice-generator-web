'use client'

import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative">
      <div className="glass-nav p-4 w-full flex items-center gap-6">
        <h1 className="text-black text-2xl font-bold"><a href="">INVOICE.CO</a></h1>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 text-black list-none m-0 p-0">
          <li>Invoices</li>
          <li>Estimates</li>
          <li>Expenses</li>
          <li>Reports</li>
          <li>Items</li>
        </ul>

        {/* Right actions (desktop) */}
        <div className="hidden md:flex ml-auto gap-2">
          <button className="text-black px-4 py-2 rounded bg-transparent border border-white/20">Login</button>
          <button className="text-black px-4 py-2 rounded bg-white/10">Signup</button>
        </div>

        {/* Mobile controls */}
        <div className="ml-auto md:hidden flex items-center">
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="p-2 rounded bg-transparent border border-white/10"
          >
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu (collapsible) */}
      {open && (
        <div className="md:hidden mt-2 p-3 glass-nav mx-4 rounded-lg">
          <ul className="flex flex-col gap-3 text-black list-none m-0 p-0">
            <li>Invoices</li>
            <li>Estimates</li>
            <li>Expenses</li>
            <li>Reports</li>
            <li>Items</li>
          </ul>
          <div className="mt-3 flex gap-2">
            <button className="flex-1 text-black px-4 py-2 rounded bg-transparent border border-white/20">Login</button>
            <button className="flex-1 text-black px-4 py-2 rounded bg-white/10">Signup</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
