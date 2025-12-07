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

export default function TimeSection() {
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
        📆 Organización del
        <span className="text-purple-700"> tiempo</span>?
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <TimeCard
            text="Haz un horario semanal de estudio"
            url={`/calendar.png`}
          />{" "}
           
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <TimeCard
            text="Estudia a la misma hora todos los días"
            url={`/clock.png`}
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <TimeCard
            text="Primero lo difícil, luego lo fácil"
            url={`/approved.png`}
          />{" "}
           
        </motion.div>
      </div>
    </motion.section>
  );
}
