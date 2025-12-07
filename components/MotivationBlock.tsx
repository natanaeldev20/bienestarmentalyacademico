"use client";

import { motion, Variants } from "framer-motion";

const blockVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 10,
      delay: 0.2,
    },
  },
};

export default function MotivationBlock() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      variants={blockVariants}
      viewport={{ once: true, amount: 0.5 }}
      className="bg-white max-w-4xl mx-auto p-10 rounded-3xl shadow-2xl text-center 
                 border-b-4 border-cyan-400 hover:border-purple-500 transition-colors duration-500"
    >
      <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-purple-700">
        🚀 Tú puedes lograrlo
      </h2>

      <p className="text-lg text-gray-700 mb-6 max-w-3xl mx-auto">
        No se trata de ser perfecto, sino de mejorar poco a poco. Con
        disciplina, organización y buena salud mental puedes lograr todo lo que
        te propongas.
      </p>

      <div className="p-4 bg-cyan-50 rounded-xl border-l-4 border-cyan-400">
        <p className="italic font-bold text-xl text-gray-800">
          “El éxito comienza cuando crees en ti mismo”
        </p>
        <p className="mt-2 text-sm text-gray-600">— Lección de superación</p>
      </div>
    </motion.section>
  );
}
