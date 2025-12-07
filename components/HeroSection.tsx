"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section
      className="min-h-screen pt-28 pb-16 flex flex-col items-center justify-center text-center 
        bg-gradient-to-br from-cyan-50 to-purple-100 
        px-4 md:px-10 overflow-hidden"
    >
      <div className="max-w-4xl w-full">
        <div className="flex items-center justify-center mb-8">
          <motion.div
            initial={{ opacity: 0, x: -50, rotate: -30 }}
            animate={{ opacity: 1, x: 0, rotate: -5 }}
            className="w-32 h-32 md:w-48 md:h-48 p-1 mr-2 sm:mr-4 rounded-xl 
              // Cambio de bg-rose-500 a Morado
              bg-purple-500 shadow-xl hover:rotate-0 transition duration-300 cursor-pointer flex items-center justify-center shrink-0"
          >
            <Image
              src={`/logo-csr.png`}
              alt="logo-csr"
              width={200}
              height={200}
              className="w-full h-full object-contain"
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-purple-800 leading-tight tracking-tighter"
          >
            Tu Bienestar es tu
            <span className="text-cyan-600"> Superpoder</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 30 }}
            animate={{ opacity: 1, x: 0, rotate: 5 }}
            className="w-32 h-32 md:w-48 md:h-48 p-1 ml-2 sm:ml-4 rounded-xl 
              // Cambio de bg-yellow-400 a Celeste
              bg-cyan-400 text-gray-900 shadow-xl hover:rotate-0 transition duration-300 cursor-pointer flex items-center justify-center shrink-0"
          >
            <Image
              src={`/logo-et-2025.png`}
              alt="logo-et"
              width={200}
              height={200}
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.5 }}
          className="text-xl md:text-2xl max-w-3xl mx-auto mb-10 text-gray-700 font-medium"
        >
          Aprende a gestionar tus emociones y potenciar tu rendimiento con
           herramientas prácticas y modernas.
        </motion.p>
        <div className="flex flex-wrap gap-4 justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Link
              href="/salud-mental"
              className="modern-btn-primary font-semibold flex flex-row items-center gap-2"
            >
              <Image
                src={`/brain.png`}
                width={50}
                height={50}
                alt="Salud Mental"
              />
              Salud Mental
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <Link
              href="/emociones"
              className="modern-btn-secondary font-semibold flex flex-row items-center gap-2"
            >
              <Image
                src={`/emotional.png`}
                width={50}
                height={50}
                alt="Emociones"
              />
              Emociones
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <Link
              href="/videos"
              className="modern-btn-primary font-semibold flex flex-row items-center gap-2"
            >
              <Image
                src={`/multimedia.png`}
                width={50}
                height={50}
                alt="Videos Cool"
              />
              Videos Cool
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.4 }}
          >
            <Link
              href="/rendimiento-academico"
              className="modern-btn-secondary font-semibold flex flex-row items-center gap-2"
            >
              <Image
                src={`/coete.png`}
                width={50}
                height={50}
                alt="Alto Rendimiento"
              />
              Alto Rendimiento
            </Link>
          </motion.div>
        </div>
        <motion.div
          animate={{
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-5 right-5 w-16 h-16 bg-purple-200/50 rounded-full blur-2xl z-0 hidden lg:block"
        ></motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
