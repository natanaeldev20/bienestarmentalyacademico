"use client";

import { motion } from "framer-motion";
import StudyCard from "./StudyCard";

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

const titleVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};
const cardItemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

export default function StudyTechniquesSection() {
  return (
    <motion.section
      className="py-20 px-6 text-center bg-gradient-to-br from-cyan-50 to-purple-50"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.h2
        variants={titleVariants}
        className="text-4xl md:text-5xl font-extrabold mb-12 text-purple-700 tracking-tight"
      >
        🛠️ Técnicas de <span className="text-cyan-600">estudio</span>
      </motion.h2>
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
      >
        <motion.div variants={cardItemVariants}>
          <StudyCard
            url={`/stopwatch.png`}
            title="Técnica Pomodoro"
            text="Estudia 25 minutos y descansa 5. Repite 4 veces."
          />
               
        </motion.div>
        <motion.div variants={cardItemVariants}>
          <StudyCard
            url={`/problem-solving.png`}
            title="Mapas mentales"
            text="Organiza la información con dibujos y colores."
          />
        </motion.div>
        <motion.div variants={cardItemVariants}>
          <StudyCard
            url={`/book-1.png`}
            title="Resúmenes"
            text="Escribe con tus propias palabras lo más importante."
          />
        </motion.div>
        <motion.div variants={cardItemVariants}>
          <StudyCard
            url={`/brain-3.png`}
            title="Técnica Feynman"
            text="Explica el tema como si enseñaras a otra persona."
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
