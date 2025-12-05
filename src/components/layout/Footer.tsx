import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-300">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white">
              <Utensils className="h-6 w-6" />
              <span className="text-xl font-bold">Restaurace ČR</span>
            </Link>
            <p className="text-sm text-zinc-400">
              Váš průvodce nejlepšími restauracemi v České republice. Objevujte, ochutnávejte a sdílejte své zážitky.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Odkazy
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Domů
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  O nás
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Pro restauratéry
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/add-restaurant" className="hover:text-white">
                  Přidat restauraci
                </Link>
              </li>
              <li>
                <Link to="/partner" className="hover:text-white">
                  Partnerský program
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Kontakt
            </h3>
            <ul className="space-y-2 text-sm">
              <li>info@restaurace-cr.cz</li>
              <li>+420 123 456 789</li>
              <li>Praha, Česká republika</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-800 pt-8 text-center text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} Restaurace ČR. Všechna práva vyhrazena.</p>
          <p className="mt-2 opacity-60">Toto je studentský projekt. Stránka neslouží ke komerčním účelům.</p>
        </div>
        
        {/* SEO Text moved to footer as requested */}
        <div className="mt-8 text-xs text-zinc-600">
           <p>
             Restaurace nejsou jen místem, kde jdeme v rychlosti naplnit naše prázdné žaludky.
             Restaurace jsou místa, kde se setkáváme s lidmi, které máme rádi.
             Restaurace jsou místa příjemné atmosféry a poznání nových chutí, barev a vůní.
           </p>
        </div>
      </div>
    </footer>
  );
};
