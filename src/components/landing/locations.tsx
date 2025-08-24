import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Locations() {
  const locations = [
    {
      title: 'Santiago del Estero, Capital',
      href: 'https://maps.app.goo.gl/JT1ykFDPhU5aVSw3A',
      description: 'Visite nuestra oficina principal en la capital.',
    },
    {
      title: 'Real Sayana',
      href: 'https://maps.app.goo.gl/k6ddBBAZqRtVq5AW8',
      description: 'Encuéntrenos también en Real Sayana.',
    },
    {
      title: 'Añatuya',
      href: 'https://maps.app.goo.gl/tUmdJU9tcLCgsrBJA',
      description: 'Asesoría legal disponible en Añatuya.',
    },
  ];

  return (
    <section id="locations" className="container mx-auto px-6 py-12 md:py-20">
      <div className="mb-10 text-center">
        <h2 className="mb-2 text-3xl font-semibold text-gray-100 md:text-4xl">
          Nuestras Ubicaciones
        </h2>
        <p className="text-lg text-gray-400">
          Encuentre la oficina más cercana a usted.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-8">
        {locations.map((location, index) => (
          <Link
            key={index}
            href={location.href}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:w-1/3 flex justify-center"
          >
            <Card className="w-full max-w-sm transform cursor-pointer overflow-hidden rounded-2xl bg-gray-800 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30">
              <CardHeader className="p-6">
                <div className="flex items-center gap-4">
                  <MapPin className="h-8 w-8 text-primary" />
                  <CardTitle className="text-xl font-bold">
                    {location.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-gray-300">{location.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
