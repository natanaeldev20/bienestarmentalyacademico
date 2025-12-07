"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const footerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  return (
    <motion.footer
      className="bg-white border-t border-gray-100 mt-12 py-10 px-6"
      initial="hidden"
      whileInView="visible"
      variants={footerVariants}
      viewport={{ once: true, amount: 0.1 }}
    >
           {" "}
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <motion.h3
          variants={itemVariants}
          transition={{ duration: 0.4 }}
          className="text-2xl md:text-3xl font-extrabold text-center text-purple-700 max-w-4xl mx-auto"
        >
          “Cuidar tu mente es el primer paso para
          <span className="text-cyan-600"> cumplir tus sueños</span>”        
        </motion.h3>
        <motion.div
          variants={footerVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left border-b border-gray-100 pb-8"
        >
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-gray-800 uppercase text-sm mb-1">
              Secciones
            </h4>
            <motion.div variants={itemVariants}>
              <Link
                href="/salud-mental"
                className="text-gray-600 hover:text-cyan-600 transition"
              >
                Salud Mental
              </Link>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link
                href="/emociones"
                className="text-gray-600 hover:text-cyan-600 transition"
              >
                Emociones
              </Link>
            </motion.div>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-gray-800 uppercase text-sm mb-1">
              Recursos
            </h4>
            <motion.div variants={itemVariants}>
              <Link
                href="/rendimiento-academico"
                className="text-gray-600 hover:text-cyan-600 transition"
              >
                Técnicas de Estudio
              </Link>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link
                href="/videos"
                className="text-gray-600 hover:text-cyan-600 transition"
              >
                Videos Educativos
              </Link>
            </motion.div>
          </div>
            <div></div>                   
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-gray-800 uppercase text-sm mb-1">
              Conéctate
            </h4>
            <motion.div variants={itemVariants}>
              <Link
                href="/contacto"
                className="text-gray-600 hover:text-cyan-600 transition"
              >
                Contacto
              </Link>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link
                href="/faq"
                className="text-gray-600 hover:text-cyan-600 transition"
              >
                Preguntas Frecuentes
              </Link>
            </motion.div>
          </div>
        </motion.div>
        <motion.p
          variants={itemVariants}
          transition={{ delay: 0.3 }}
          className="text-center text-sm text-gray-500 pt-4"
        >
          &copy; {new Date().getFullYear()} Cuidando Mentes. Todos los derechos
          reservados.
        </motion.p>
      </div>
    </motion.footer>
  );
}
