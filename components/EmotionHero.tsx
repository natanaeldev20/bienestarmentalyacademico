"use client";

import { motion } from "framer-motion";
import Image from "next/image";
// Importar Variants para tipado, aunque no es estrictamente necesario para la funcionalidad
import { Variants } from "framer-motion";

// Nota: Puedes agregar : Variants a tus variantes para eliminar errores de tipado si aparecen.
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
      // Añadir una transición explícita para asegurar la suavidad de los hijos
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

export default function EmotionHero() {
  return (
    <motion.section
      className="min-h-[85vh] mb-10 pt-28 pb-16 flex flex-col items-center justify-center text-center 
        bg-gradient-to-br from-cyan-50 to-purple-100 
        px-4 md:px-10 overflow-hidden relative"
      initial="hidden"
      // CAMBIO CLAVE: Usamos 'animate' en lugar de 'whileInView'
      animate="visible"
      // Eliminamos 'viewport' ya que ya no se necesita el control de scroll.
      variants={headerVariants}
    >
      <motion.figure
        variants={imageVariants}
        // Se mantiene la transición para esta figura, pero sin el delay explícito aquí
        transition={{ type: "spring", stiffness: 100 }}
        className="mb-6 p-4 bg-white rounded-full shadow-2xl border-4 border-purple-500 hover:shadow-cyan-400/50 transition-shadow duration-500"
      >
        <Image
          src={`/mood.png`}
          alt="Emociones y Corazón"
          width={200}
          height={200}
          className="object-contain w-32 h-32 md:w-48 md:h-48"
        />
      </motion.figure>

      {/* El staggerChildren del padre (headerVariants) ahora controla el retraso */}
      <motion.h1
        variants={itemVariants}
        // Eliminado el transition y delay explícitos aquí, ya que el staggerChildren y el transition en itemVariants lo manejan
        className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 text-purple-800 tracking-tight max-w-4xl mx-auto"
      >
        <span className="text-cyan-600">Emociones</span> y
        <span className="text-green-600"> Autorregulación</span>
      </motion.h1>

      <motion.p
        variants={itemVariants}
        // Eliminado el transition y delay explícitos aquí
        className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-700 font-medium"
      >
        Aprender a reconocer y gestionar tus emociones te ayudará a sentirte
        mejor contigo mismo, resolver conflictos y rendir mejor en el colegio.
      </motion.p>

      {/* Las animaciones de fondo se mantienen sin cambios ya que son animaciones en bucle */}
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
