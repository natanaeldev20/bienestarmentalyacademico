"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AlertCard from "./AlertCard"; // Asegúrate que la ruta sea correcta

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export default function AlertSection() {
  return (
    <motion.section
      className="max-w-6xl mx-auto mb-20 px-6 py-12"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="flex flex-col gap-3 mb-10 items-center">
        <motion.figure
          variants={itemVariants}
          transition={{ duration: 0.6 }}
          className="w-full flex justify-center items-center p-3 rounded-full bg-red-100 border-2 border-red-400 max-w-[120px]"
        >
          <Image
            src={`/alert.png`}
            alt="alert"
            width={100}
            height={100}
            className="w-16 h-16 object-contain"
          />
        </motion.figure>
        <motion.h2
          variants={itemVariants}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-center text-purple-700"
        >
          🛑 Señales de Alerta
        </motion.h2>
        <motion.p
          variants={itemVariants}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl text-lg text-gray-700 text-center"
        >
          Es importante que identifiques si alguno de estos cambios te está
          ocurriendo. Si persisten, busca ayuda.
        </motion.p>
             {" "}
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <AlertCard
            text="Te sientes triste casi todos los días"
            url={`/triste.png`}
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <AlertCard text="No tienes ganas de hacer nada" url={`/nada.png`} /> 
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <AlertCard
            text="Te cuesta dormir o duermes demasiado"
            url={`/dormir.png`}
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <AlertCard
            text="Te sientes muy nervioso o con miedo"
            url={`/nervioso.png`}
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          <AlertCard
            text="Te cuesta concentrarte en clase"
            url={`/concentracion.png`}
          />
        </motion.div>
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          <AlertCard
            text="Te sientes solo o incomprendido"
            url={`/triste.png`}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
