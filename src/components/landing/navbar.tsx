"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { Scale } from 'lucide-react';

export default function ResizableNavbar() {
  const navItems = [
    {
      name: "Nosotros",
      link: "#about",
    },
    {
      name: "Servicios",
      link: "#services",
    },
    {
      name: "Nuestro Equipo",
      link: "#team",
    },
    {
      name: 'Ubicaciones',
      link: '#locations',
    },
    {
        name: "Contacto",
        link: "#contact",
    }
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavItems>
            <a
              href="#"
              className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black dark:text-white">
              <Scale className="h-6 w-6" />
              <span className="font-medium text-black dark:text-white">Estudio Crespín</span>
            </a>
            {navItems.map((item, idx) => (
              <a
                key={`link-${idx}`}
                href={item.link}
                className="relative px-4 py-2 text-neutral-600 dark:text-neutral-300">
                <span className="relative z-20">{item.name}</span>
              </a>
            ))}
          </NavItems>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
          <a
            href="#"
            className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black dark:text-white">
            <Scale className="h-6 w-6" />
            <span className="font-medium text-black dark:text-white">Estudio Crespín</span>
          </a>
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300">
                <span className="block">{item.name}</span>
              </a>
            ))}
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}
