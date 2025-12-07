import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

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

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1 },
};

export default function PerformanceSection() {
  return (
    <motion.section
      className="py-20 px-6 max-w-7xl mx-auto bg-white overflow-hidden relative"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
        <div className="flex flex-col items-center lg:items-start">
          <motion.h2
            variants={itemVariants}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-extrabold mb-4 text-purple-700 leading-tight"
          >
            Tu rendimiento también{" "}
            <span className="text-green-600">importa</span>     
          </motion.h2>
          <motion.p
            variants={itemVariants}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="max-w-md text-lg md:text-xl text-gray-700 mb-8"
          >
            Aprender técnicas de estudio te ayuda a
            <span className="font-semibold text-cyan-600">
              reducir el estrés
            </span>
            , organizar tu tiempo y sentirte más seguro en el colegio.
          </motion.p>
          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            <Link
              href="/rendimiento-academico"
              className="inline-block 
                bg-purple-600 text-white 
                px-8 py-3 rounded-full 
                font-bold text-lg tracking-wider 
                shadow-xl transition duration-300 ease-in-out 
                hover:bg-purple-700 hover:scale-[1.03]"
            >
              Ver técnicas de estudio
            </Link>
          </motion.div>
        </div>
        <figure className="w-full flex justify-center items-center relative">
          <div className="absolute w-64 h-64 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-3000 top-[-20px] left-[-20px]"></div>
          <motion.div
            variants={imageVariants}
            className="relative z-10 p-4 bg-white rounded-full shadow-2xl border-4 border-purple-500"
          >
            <Image
              src={`/reading.png`}
              alt="Mejora tu rendimiento académico"
              width={350}
              height={350}
              className="object-contain"
            />
          </motion.div>
        </figure>
      </div>
    </motion.section>
  );
}
