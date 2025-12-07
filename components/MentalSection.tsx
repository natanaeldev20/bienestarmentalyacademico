import { motion } from "framer-motion";
import Image from "next/image";

// Variantes para la animación escalonada de entrada
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.3, // Retraso entre título y párrafo
    },
  },
};

// Variantes para los elementos de texto
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// Variantes para la imagen (animación de entrada diferente)
const imageVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.8, delay: 0.5 },
  },
};

export default function MentalHealthSection() {
  return (
    <motion.section
      className="py-20 bg-white px-4 md:px-10 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      variants={sectionVariants}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
        <div>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-extrabold mb-4 text-purple-700 leading-tight"
          >
            ¿Por qué es importante tu
            <span className="text-cyan-500"> salud mental</span>?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-lg md:text-xl text-gray-700 mb-8 lg:mb-0"
          >
            Cuando tu mente está bien, aprendes mejor, te concentras más,
            manejas el estrés y tomas mejores decisiones en tu vida académica y
            personal. ¡Es la base de todo tu{" "}
            <span className="font-bold text-green-600">rendimiento</span>!      
          </motion.p>
        </div>
        <figure className="w-full flex items-center justify-center relative">
          <div className="absolute w-48 h-48 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob top-0 left-0"></div>
          <div className="absolute w-56 h-56 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000 bottom-0 right-0"></div>
          <motion.div
            variants={imageVariants}
            className="relative z-10 p-6 bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100"
          >
            <Image
              src={`/mental-health.png`}
              alt="brain"
              width={400}
              height={400}
            />
          </motion.div>
        </figure>
      </div>
    </motion.section>
  );
}
