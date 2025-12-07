"use client";

import { motion } from "framer-motion";
import CareCard from "./CareCard"; // Asegúrate que la ruta sea correcta

// 1. Variantes para el Contenedor (maneja el stagger)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.08, // Retraso rápido de 0.08s entre cada tarjeta para fluidez
    },
  },
};

// 2. Variantes para los elementos (título y tarjetas)
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function CareSection() {
  return (
    <motion.section
      className="max-w-6xl mx-auto mb-20 px-6 py-12"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.h2
        variants={itemVariants}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-cyan-600"
      >
        ✅ ¿Cómo cuidar tu
        <span className="text-purple-700"> salud mental</span>?
      </motion.h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <CareCard url={`/brain-1.png`} text="Dormir bien todos los días" />   
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <CareCard url={`/eating.png`} text="Alimentarte de forma saludable" />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <CareCard url={`/running.png`} text="Realizar actividad física" />   
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <CareCard url={`/listening.png`} text="Escuchar música y relajarte" />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <CareCard
            url={`/talking.png`}
            text="Hablar con alguien de confianza"
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
                    <CareCard url={`/hug.png`} text="Expresar lo que sientes" />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          <CareCard url={`/smartphone.png`} text="Descansar del celular" />     
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          <CareCard url={`/self-love.png`} text="Ser amable contigo mismo" />   
        </motion.div>
      </div>
    </motion.section>
  );
}
