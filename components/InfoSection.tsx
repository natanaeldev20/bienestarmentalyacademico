"use client";

import { motion } from "framer-motion";
import InfoCard from "./InfoCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export default function InfoSection() {
  return (
    <motion.section
      className="max-w-6xl mx-auto px-6 py-12"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2
        variants={cardItemVariants}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-purple-700"
      >
        Conceptos Fundamentales
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        <motion.div
          variants={cardItemVariants}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <InfoCard
            title="¿Qué es la salud mental?"
            text="Es el estado de bienestar en el que una persona puede manejar sus emociones, enfrentar el estrés, relacionarse bien con los demás y aprender de forma adecuada."
            url={`/focus.png`}
          />
        </motion.div>
        <motion.div
          variants={cardItemVariants}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <InfoCard
            title="¿Por qué es importante en el colegio?"
            text="Porque influye directamente en tu concentración, tu actitud, tus calificaciones, tu autoestima y tu forma de relacionarte con otras personas."
            url={`/school.png`}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
