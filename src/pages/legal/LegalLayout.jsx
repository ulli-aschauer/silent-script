// Gemeinsames Layout und Textbausteine für Impressum, Datenschutz und AGB.
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { LEGAL_UPDATED } from '../../data/legal';

export const LegalLayout = ({ title, kicker, children }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = `${title} — Silent Script`;
    return () => { document.title = 'Silent Script — Wissenschaftlicher Konzeptservice'; };
  }, [title]);
  return (
    <div className="bg-[#F7F3ED] min-h-screen">
      <Navbar />
      <main className="pt-32 pb-24 px-6 md:px-12">
        <article className="max-w-3xl mx-auto">
          <div className="text-[10px] uppercase tracking-widest text-[#C1613E] mb-3">{kicker || 'Rechtliches'}</div>
          <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] text-[#14110F] mb-10">{title}</h1>
          {children}
          <p className="mt-16 pt-6 border-t border-[#14110F]/10 text-xs text-[#14110F]/50">Stand: {LEGAL_UPDATED}</p>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export const H2 = ({ children, id }) => <h2 id={id} className="font-serif text-2xl md:text-3xl text-[#14110F] mt-12 mb-4">{children}</h2>;
export const H3 = ({ children }) => <h3 className="font-serif text-xl text-[#14110F] mt-8 mb-3">{children}</h3>;
export const P = ({ children }) => <p className="text-[#14110F]/80 leading-relaxed mb-4">{children}</p>;
export const UL = ({ items }) => (
  <ul className="mb-4 space-y-2">
    {items.map((it, i) => (
      <li key={i} className="flex gap-3 text-[#14110F]/80 leading-relaxed">
        <span className="text-[#C1613E] shrink-0">—</span><span>{it}</span>
      </li>
    ))}
  </ul>
);
export const Box = ({ children }) => <div className="p-6 bg-[#F0EAE0] rounded-sm border border-[#14110F]/10 mb-6">{children}</div>;

// Feld aus den Firmenangaben – leer → gut sichtbarer Platzhalter
export const V = ({ value }) => (value
  ? <>{value}</>
  : <span className="text-[#C1613E] bg-[#C1613E]/10 px-1.5 rounded-sm">[wird ergänzt]</span>);

export const Row = ({ label, value }) => (
  <div className="grid sm:grid-cols-3 gap-1 sm:gap-4 py-3 border-b border-[#14110F]/10">
    <div className="text-sm text-[#14110F]/55">{label}</div>
    <div className="sm:col-span-2 text-[#14110F]"><V value={value} /></div>
  </div>
);

export const ILink = ({ to, children }) => <Link to={to} className="text-[#C1613E] underline">{children}</Link>;
