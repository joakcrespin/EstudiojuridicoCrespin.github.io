import type { LucideIcon } from 'lucide-react';
import { Briefcase, Landmark, Scale, TrendingUp } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Landmark,
    title: 'Derecho Civil',
    description:
      'Asesoramiento en contratos, propiedad, responsabilidad civil y litigios.',
  },
  {
    icon: Briefcase,
    title: 'Derecho Laboral',
    description:
      'Representación en conflictos laborales, despidos, indemnizaciones y negociaciones.',
  },
  {
    icon: Scale,
    title: 'Derecho de Familia',
    description:
      'Casos de divorcio, custodia de menores, pensiones alimenticias y herencias.',
  },
  {
    icon: TrendingUp,
    title: 'Derecho Comercial',
    description:
      'Constitución de sociedades, contratos comerciales y resolución de disputas.',
  },
];

const ServiceCard = ({ service }: { service: Service }) => {
  const Icon = service.icon;
  return (
    <Card className="flex flex-col items-center rounded-2xl border-0 bg-white p-6 text-center shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-slate-100 hover:shadow-xl">
      <CardHeader className="items-center p-0">
        <div className="mb-4 rounded-full bg-blue-100 p-3 text-primary">
          <Icon className="h-8 w-8" />
        </div>
        <CardTitle className="mb-2 text-xl font-bold text-gray-900">
          {service.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <p className="text-gray-600">{service.description}</p>
      </CardContent>
    </Card>
  );
};

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 py-12 md:py-20">
      <div className="container mx-auto px-6">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-3xl font-semibold text-gray-900 md:text-4xl">
            Áreas de Práctica
          </h2>
          <p className="text-lg text-gray-600">
            Ofrecemos asesoría y representación en una amplia gama de campos
            legales.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
