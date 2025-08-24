"use client";
import About from '@/components/landing/about';
import Contact from '@/components/landing/contact';
import Footer from '@/components/landing/footer';
import Locations from '@/components/landing/locations';
import Navbar from '@/components/landing/navbar';
import Services from '@/components/landing/services';
import Team from '@/components/landing/team';
import { LampContainer } from '@/components/ui/lamp';
import { motion } from 'framer-motion';
import DynamicText from '@/components/landing/dynamic-text';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navbar />
      <LampContainer>
        <motion.div
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="flex flex-col items-center justify-center gap-4 px-4 text-center"
        >
          <h1 className="bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text text-4xl font-medium tracking-tight text-transparent md:text-7xl">
            Estudio Jurídico Crespín
          </h1>
          <DynamicText />
        </motion.div>
      </LampContainer>
      <main className="flex-1">
        <About />
        <Services />
        <Team />
        <Locations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
