import Image from 'next/image';
import {
  CardBody,
  CardContainer,
  CardItem,
} from '@/components/ui/3d-card';

export default function About() {
  return (
    <section id="about" className="container mx-auto px-6 py-12 md:py-20">
      <CardContainer className="inter-var">
        <CardBody className="relative h-auto w-auto rounded-xl border border-black/[0.1] bg-gray-50 p-6 group/card dark:border-white/[0.2] dark:bg-black dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <div className="text-center md:w-1/2 md:text-left">
              <CardItem
                translateZ="50"
                className="text-3xl font-semibold text-neutral-600 md:text-4xl dark:text-white"
              >
                Acerca de Nuestro Estudio
              </CardItem>
              <CardItem
                as="p"
                translateZ="60"
                className="mt-4 max-w-sm text-lg leading-relaxed text-neutral-500 dark:text-neutral-300"
              >
                En el Estudio Jurídico Crespín, nos dedicamos a ofrecer
                soluciones legales de la más alta calidad. Con años de
                experiencia y un compromiso inquebrantable con la ética y la
                justicia, nuestro equipo de abogados está listo para
                representarlo y defender sus derechos.
              </CardItem>
              <CardItem
                as="p"
                translateZ="60"
                className="mt-4 max-w-sm text-lg italic text-gray-500 dark:text-neutral-300"
              >
                Nuestra misión es su tranquilidad.
              </CardItem>
            </div>
            <div className="mt-8 flex justify-center md:mt-0 md:w-1/2 md:justify-end">
              <CardItem translateZ="100" className="w-full">
                <Image
                  src="https://placehold.co/500x350.png"
                  alt="Imagen de la oficina del estudio jurídico"
                  width={500}
                  height={350}
                  className="h-auto w-full max-w-md rounded-lg shadow-md group-hover/card:shadow-xl"
                  data-ai-hint="law office gavel"
                />
              </CardItem>
            </div>
          </div>
        </CardBody>
      </CardContainer>
    </section>
  );
}
