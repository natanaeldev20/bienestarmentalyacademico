"use client";

import { motion } from "framer-motion";
import TimeCard from "./TimeCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function HabitsSection() {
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
        Hábitos que mejoran tu
        <span className="text-purple-700"> rendimiento</span>?
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <TimeCard url={`/dormir.png`} text="Dormir mínimo 8 horas" /> 
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <TimeCard url={`/eating.png`} text="Alimentarte bien" />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <TimeCard
            url={`/smartphone.png`}
            text="Evitar el celular al estudiar"
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <TimeCard url={`/running.png`} text="Hacer actividad física" />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <TimeCard url={`/listening.png`} text="Escuchar música relajante" />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <TimeCard url={`/book-1.png`} text="Tener cuadernos ordenados" />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <TimeCard url={`/drop.png`} text="Tomar agua" />
        </motion.div>
      </div>
    </motion.section>
  );
}
