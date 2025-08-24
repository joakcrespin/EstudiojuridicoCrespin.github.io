import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface TeamMember {
  name: string;
  imageUrl: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Veronica Crespin',
    imageUrl: 'https://placehold.co/150x150.png',
  },
  {
    name: 'Carla Crespin',
    imageUrl: 'https://placehold.co/150x150.png',
  },
  {
    name: 'Sergio Crespin',
    imageUrl: 'https://placehold.co/150x150.png',
  },
  {
    name: 'Enrique Crespin',
    imageUrl: 'https://placehold.co/150x150.png',
  },
];

const TeamCard = ({ member }: { member: TeamMember }) => (
  <Card className="w-full rounded-2xl border-0 bg-white p-6 text-center shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl sm:w-64 hover:rotate-[-1deg]">
    <CardHeader className="items-center p-0">
      <Avatar className="mb-4 h-32 w-32">
        <AvatarImage
          src={member.imageUrl}
          alt={`Foto de ${member.name}`}
          data-ai-hint="lawyer portrait"
        />
        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <CardTitle className="text-xl font-bold text-gray-900">
        {member.name}
      </CardTitle>
    </CardHeader>
  </Card>
);

export default function Team() {
  return (
    <section id="team" className="bg-slate-900 py-12 md:py-20">
      <div className="container mx-auto px-6">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-3xl font-semibold text-gray-100 md:text-4xl">
            Conozca a Nuestro Equipo
          </h2>
          <p className="text-lg text-gray-400">
            Abogados dedicados y experimentados listos para ayudarle.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {teamMembers.map((member, index) => (
            <TeamCard key={index} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
