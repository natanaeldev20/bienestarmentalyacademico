"use client";

import { motion, Variants } from "framer-motion"; // <-- Importar Variants
import Image from "next/image";

// 1. Tipar las variantes para evitar errores de compilación
const headerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      // Añadimos una transición de resorte para suavidad
      type: "spring",
      stiffness: 120,
      damping: 14,
    },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
  },
};

export default function MentalHealthHero() {
  return (
    <motion.section
      className="min-h-[85vh] mb-10 pt-28 pb-16 flex flex-col items-center justify-center text-center 
        bg-gradient-to-br from-cyan-50 to-purple-100 
        px-4 md:px-10 overflow-hidden relative"
      initial="hidden"
      // CAMBIO CLAVE: Usamos 'animate' en lugar de 'whileInView'
      animate="visible"
      // Eliminamos 'whileInView' y 'viewport'
      variants={headerVariants}
    >
      <motion.figure
        variants={imageVariants}
        // Quitamos la transición explícita aquí para que el staggerChildren la maneje
        className="mb-6 p-4 bg-white rounded-full shadow-2xl border-4 border-purple-500 hover:shadow-cyan-400/50 transition-shadow duration-500"
      >
        <Image
          src={`/salud-mental.png`}
          alt="salud-mental"
          width={200}
          height={200}
          className="object-contain w-32 h-32 md:w-48 md:h-48"
        />
      </motion.figure>

      <motion.h1
        variants={itemVariants}
        // Quitamos la transición explícita y el delay, el staggerChildren lo gestiona
        className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 text-purple-800 tracking-tight max-w-4xl mx-auto"
      >
        Cuidar tu <span className="text-cyan-600"> Salud Mental</span> es tu
        <span className="text-green-600"> mayor poder</span>
      </motion.h1>

      <motion.p
        variants={itemVariants}
        // Quitamos la transición explícita y el delay
        className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-700 font-medium"
      >
        Tu salud mental es tan importante como tu salud física. Cuidar tu mente
        te ayuda a sentirte mejor, aprender mejor y vivir mejor.
      </motion.p>

      {/* Burbujas de fondo (se mantienen, ya que usan 'animate' para bucle) */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 left-5 w-24 h-24 bg-purple-200/50 rounded-full blur-3xl z-0 hidden lg:block"
      ></motion.div>

      <motion.div
        animate={{
          y: [0, 15, 0],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 right-5 w-32 h-32 bg-cyan-200/50 rounded-full blur-3xl z-0 hidden lg:block"
      ></motion.div>
    </motion.section>
  );
}
