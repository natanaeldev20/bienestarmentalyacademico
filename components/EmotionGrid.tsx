"use client";

import { motion } from "framer-motion";
import Emotion1Card from "./Emotion1Card";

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

export default function EmotionGrid() {
  return (
    <motion.section
      className="max-w-6xl mx-auto mb-20 px-6 py-12"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.2 }} // Se anima cuando el 20% es visible
    >
      <motion.h2
        variants={itemVariants}
        className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-gray-800"
      >
        Conoce tus <span className="text-purple-700">emociones</span>
      </motion.h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={itemVariants}>
          <Emotion1Card
            title="Ansiedad"
            url={`/ansiedad.webp`}
            text="Preocupación excesiva, nervios, miedo constante."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Emotion1Card
            title="Estrés"
            url={`/estres.png`}
            text="Cansancio mental por presión escolar o problemas."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Emotion1Card
            title="Tristeza"
            url={`/tristeza.webp`}
            text="Sensación de vacío, ganas de llorar, desmotivación."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Emotion1Card
            title="Alegría"
            url={`/alegria.webp`}
            text="Emoción positiva que te llena de energía y motivación."
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
