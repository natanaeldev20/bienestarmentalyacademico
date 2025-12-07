"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Variantes para el contenedor (maneja el stagger)
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2, // Retraso entre las dos columnas
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const textBlockVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
  },
};

export default function EmotionIntroSplit() {
  return (
    <motion.section
      className="max-w-6xl mx-auto py-16 px-6 
        bg-gradient-to-br from-white to-purple-50 rounded-3xl shadow-xl mb-20"
      initial="hidden"
      whileInView="visible"
      variants={sectionVariants}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <motion.div variants={itemVariants} className="flex justify-center">
          <motion.figure
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="p-6 bg-white rounded-full shadow-2xl border-4 border-cyan-400"
          >
            <Image
              src={`/emociones.png`}
              alt="Emociones y Corazón"
              width={300}
              height={300}
              className="object-contain w-60 h-60 md:w-72 md:h-72"
            />
          </motion.figure>
        </motion.div>
        <motion.div variants={textBlockVariants} className="text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-purple-700 tracking-tight">
            <span className="text-cyan-600">Emociones</span> y Autorregulación
          </h1>
          <p className="text-xl text-gray-700 mb-4">
            Aprender a reconocer y gestionar tus emociones te ayudará a sentirte
            mejor contigo mismo, resolver conflictos y rendir mejor en el
            colegio.
          </p>
          <p className="text-xl font-semibold text-gray-600 border-l-4 border-purple-400 pl-4 py-2 mt-4">
            La autorregulación es el superpoder para manejar lo que sientes.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
