import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold text-zinc-900">O nás</h1>
        <div className="prose prose-orange text-zinc-600">
          <p className="mb-4">
            Vítejte na portálu Restaurace ČR, vašem nejlepším průvodci světem gastronomie v České republice.
            Naším cílem je spojovat milovníky dobrého jídla s těmi nejlepšími restauracemi, které naše země nabízí.
          </p>
          <p className="mb-4">
            Ať už hledáte tradiční českou svíčkovou, autentickou italskou pizzu, nebo exotické asijské chutě,
            u nás najdete přesně to, na co máte chuť. Díky našemu interaktivnímu vyhledávání a mapě je objevení
            vaší příští oblíbené restaurace snazší než kdy dřív.
          </p>
          <h2 className="mb-4 mt-8 text-xl font-bold text-zinc-900">Naše mise</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Podporovat lokální gastronomii.</li>
            <li>Poskytovat uživatelům aktuální a relevantní informace.</li>
            <li>Tvořit komunitu lidí, kteří milují jídlo.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
