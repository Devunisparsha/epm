import React from "react";
import Link from "next/link";
import { SearchX, Home } from "lucide-react";

const NotFoundPage: React.FC = () => {
  return (
    <main className="min-h-[85vh] pt-32 pb-20 flex flex-col items-center justify-center bg-gradient-to-b from-primary/5 to-white px-6">
      <div className="glass p-8 sm:p-12 rounded-[2.5rem] border border-primary/10 shadow-premium text-center max-w-lg w-full">
        <div className="w-20 h-20 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
          <SearchX className="w-10 h-10" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-primary mb-3 tracking-tighter">
          404
        </h1>
        <p className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
          Page Not Found
        </p>
        <p className="text-slate-600 text-sm md:text-base mb-8 leading-relaxed">
          The page you are looking for may have moved or no longer exists.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl shadow-premium text-white bg-primary hover:bg-primary-dark active:scale-[0.98] font-bold text-base transition-[background-color,transform] duration-150"
        >
          <Home className="w-5 h-5" aria-hidden="true" />
          Return to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
