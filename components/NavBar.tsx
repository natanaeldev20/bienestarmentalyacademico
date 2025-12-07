"use client";

import Link from "next/link";
import { useState } from "react";
import { LuBrain } from "react-icons/lu";
import { IoCloseSharp } from "react-icons/io5";
import { TiThMenuOutline } from "react-icons/ti";

const navLinks = [
  { name: "Salud Mental", href: "/salud-mental" },
  { name: "Emociones", href: "/emociones" },
  { name: "Videos", href: "/videos" },
  { name: "Estudio", href: "/rendimiento-academico" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg border-b-4 border-purple-100 fixed w-full z-20 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center space-x-4">
            <Link
              href={`/`}
              className="text-3xl p-2 rounded-full bg-red-100 text-red-600 font-bold shadow-md"
            >
              <LuBrain size={40} />
            </Link>
            <span className="text-2xl font-extrabold text-gray-900 tracking-tight hidden sm:block">
              Bienestar mental y académico
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-semibold text-gray-700 hover:text-purple-400 transition duration-300 ease-in-out transform hover:scale-105 hover:bg-purple-50 px-3 py-2 rounded-md"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-purple-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500 transition duration-150 ease-in-out"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Abrir menú principal</span>
              {!isOpen ? (
                <TiThMenuOutline size={30} />
              ) : (
                <IoCloseSharp size={30} />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden ${
          isOpen ? "block" : "hidden"
        } transition-all duration-300 ease-in-out`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition duration-300 ease-in-out"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
