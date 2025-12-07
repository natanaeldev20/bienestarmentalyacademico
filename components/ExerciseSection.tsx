"use client";

import { motion } from "framer-motion";
import ExerciseCard from "./ExerciseCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function ExerciseSection() {
  return (
    <motion.section
      className="max-w-6xl mx-auto mb-20 px-6 py-12"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h2
        variants={itemVariants}
        transition={{ type: "spring", stiffness: 100, duration: 0.6 }}
        className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-gray-800"
      >
        <span className="text-green-600">Ejercicios</span> para controlar tus{" "}
        <span className="text-purple-700">emociones</span>
      </motion.h2>
      <div className="grid md:grid-cols-3 gap-8">
        <motion.div
          variants={itemVariants}
          transition={{
            type: "spring",
            stiffness: 100,
            duration: 0.6,
            delay: 0.15,
          }}
        >
          <ExerciseCard
            href="/emociones/ejercicios/respiracion"
            title="Respiración 4-4-4"
            text="Inhala 4 segundos, retén 4 segundos, exhala 4 segundos. Repite 5 veces."
            url={`/breathing.png`}
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{
            type: "spring",
            stiffness: 100,
            duration: 0.6,
            delay: 0.3,
          }}
        >
          <ExerciseCard
            href="emociones/ejercicios/conteo"
            title="Cuenta regresiva"
            text="Cuenta del 10 al 1 lentamente para calmar tu mente."
            url={`/countdown.png`}
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{
            type: "spring",
            stiffness: 100,
            duration: 0.6,
            delay: 0.45,
          }}
        >
          <ExerciseCard
            href="emociones/ejercicios/escritura"
            title="Escribe lo que sientes"
            text="Escribir lo que sientes te ayuda a liberar emociones negativas."
            url={`/notebook.png`}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
