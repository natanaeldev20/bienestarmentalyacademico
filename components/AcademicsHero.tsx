"use client";

import { motion, Variants } from "framer-motion"; // <-- Importar Variants
import Image from "next/image";

// 1. Tipar las variantes para evitar errores de TypeScript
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
      // Añadimos transición de resorte aquí para mantener la suavidad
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

export default function AcademicsHero() {
  return (
    <motion.section
      className="min-h-[85vh] mb-10 pt-28 pb-16 flex flex-col items-center justify-center text-center 
        bg-gradient-to-br from-green-50 to-cyan-100 
        px-4 md:px-10 overflow-hidden relative"
      initial="hidden"
      // CAMBIO CLAVE: Usamos 'animate' para forzar la animación al montar el componente
      animate="visible"
      // Eliminamos 'whileInView' y 'viewport'
      variants={headerVariants}
    >
      <motion.figure
        variants={imageVariants}
        transition={{ type: "spring", stiffness: 100 }} // Quitamos el 'delay: 0.1' para depender del stagger
        className="mb-6 p-4 bg-white rounded-full shadow-2xl border-4 border-cyan-500 hover:shadow-green-400/50 transition-shadow duration-500"
      >
        <Image
          src={`/student.png`}
          alt="Libro y Conocimiento"
          width={200}
          height={200}
          className="object-contain w-32 h-32 md:w-48 md:h-48"
        />
      </motion.figure>

      <motion.h1
        variants={itemVariants}
        // Quitamos la transición y el delay explícitos para que el staggerChildren lo maneje
        className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 text-green-800 tracking-tight max-w-4xl mx-auto"
      >
        <span className="text-cyan-600">📘 Rendimiento</span> y
        <span className="text-green-600"> Hábitos de Estudio</span>
      </motion.h1>

      <motion.p
        variants={itemVariants}
        // Quitamos la transición y el delay explícitos
        className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-700 font-medium"
      >
        Estudiar no tiene que ser estrés. Con buenos hábitos, organización y
        técnicas correctas puedes aprender mejor y sentirte más seguro.
      </motion.p>

      {/* Burbujas de fondo (sin cambios, ya usan 'animate' para bucle) */}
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
        className="absolute top-10 left-5 w-24 h-24 bg-cyan-200/50 rounded-full blur-3xl z-0 hidden lg:block"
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
        className="absolute bottom-10 right-5 w-32 h-32 bg-green-200/50 rounded-full blur-3xl z-0 hidden lg:block"
      ></motion.div>
    </motion.section>
  );
}
