'use client';

import { useState, useEffect } from 'react';

const phrases = [
  'Su socio en excelencia legal y confianza.',
  'Excelencia Legal',
  'Asesoría Profesional',
  'Defendemos sus Derechos',
];

export default function DynamicText() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setPhraseIndex((prevIndex) => (prevIndex + 1) % phrases.length);
    }, 4000); // Change text every 4 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <p
      key={phraseIndex}
      className="fade-in-out text-lg font-light italic sm:text-xl md:text-2xl text-slate-400"
    >
      {phrases[phraseIndex]}
    </p>
  );
}
