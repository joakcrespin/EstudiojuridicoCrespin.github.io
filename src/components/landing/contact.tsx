import { Link, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function Contact() {
  return (
    <section id="contact" className="py-12 md:py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="rounded-2xl bg-gray-800 p-8 text-white shadow-xl md:p-12">
          <h2 className="mb-4 text-center text-3xl font-semibold md:text-4xl">
            Contáctenos
          </h2>
          <p className="mb-8 text-center text-gray-300">
            Estamos aquí para resolver sus dudas y ofrecerle la mejor asesoría.
          </p>

          <div className="flex flex-col gap-8 md:flex-row">
            <div className="flex flex-col justify-center md:w-1/2">
              <p className="mb-2 text-lg font-bold">Información de Contacto</p>
              <p className="mb-2 flex items-center">
                <Phone className="mr-2 h-5 w-5 text-primary" /> +XX XXXX-XXXX
              </p>
              <p className="mb-2 flex items-center">
                <Mail className="mr-2 h-5 w-5 text-primary" />{' '}
                contacto@estudiocrespin.com
              </p>
              <p className="mb-2 flex items-center">
                <MapPin className="mr-2 h-5 w-5 text-primary" /> Dirección del
                Estudio, Ciudad, País
              </p>
              <a
                href="https://linktr.ee/EstudioJuridicoCrespin?fbclid=PAZXh0bgNhZW0CMTEAAac6uK1yepNLGjrEqHF0CQNmWcdmxYvsgM6ef0vrBAMYte-9BAs9ZyCuenJeww_aem_nEuBtlDw5dIAtKkAHULutg"
                target="_blank"
                rel="noopener noreferrer"
                className="mb-2 flex items-center transition-colors hover:text-primary"
              >
                <Link className="mr-2 h-5 w-5 text-primary" />
                <span>Nuestro Linktree</span>
              </a>
            </div>

            <div className="md:w-1/2">
              <form action="#" method="POST" className="space-y-4">
                <div>
                  <Label htmlFor="name" className="mb-1 block text-sm font-medium">
                    Nombre Completo
                  </Label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    className="bg-slate-100 text-gray-900"
                    placeholder="Su nombre"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="mb-1 block text-sm font-medium">
                    Correo Electrónico
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    className="bg-slate-100 text-gray-900"
                    placeholder="su.email@ejemplo.com"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="mb-1 block text-sm font-medium"
                  >
                    Mensaje
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="bg-slate-100 text-gray-900"
                    placeholder="Escriba su mensaje aquí..."
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                >
                  Enviar Mensaje
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
