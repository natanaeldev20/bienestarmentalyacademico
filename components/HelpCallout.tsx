"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

const calloutVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
  },
};

const ReasonItem = ({ children }: { children: React.ReactNode }) => (
  <motion.li
    initial={{ x: -10, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.4 }}
    className="flex items-start gap-3 text-gray-700 p-2 rounded-lg bg-cyan-50"
  >
    <ChevronRight className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />   
    <span className="text-lg font-medium">{children}</span>
  </motion.li>
);

export default function HelpCallout() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      variants={calloutVariants}
      viewport={{ once: true, amount: 0.4 }}
      className="max-w-5xl mx-auto p-8 md:p-12 rounded-3xl 
        bg-gradient-to-br from-white to-cyan-50 shadow-2xl 
        border-b-4 border-purple-500 text-center mb-20"
    >
      <figure className="w-full flex justify-center items-center">
        <Image
          src={`/handshake.png`}
          alt="handshake"
          width={200}
          height={200}
        />
      </figure>
      <h2 className="text-4xl font-extrabold mb-6 text-purple-700">
        ¿Cuándo <span className="text-cyan-600">pedir ayuda</span>?
      </h2>
      <p className="text-xl mb-6 max-w-3xl mx-auto text-gray-600">
        Pedir ayuda no es malo, es una decisión valiente. Es fundamental buscar
        apoyo cuando:
      </p>
      <ul className="text-left max-w-lg mx-auto space-y-3 mb-8">
        <ReasonItem>
          Te sientes mal por mucho tiempo o de forma intensa.
        </ReasonItem>
        <ReasonItem>
          Sientes que no puedes solo o pierdes el control.
        </ReasonItem>
        <ReasonItem>
          Tus estudios o responsabilidades están siendo afectados.
        </ReasonItem>
        <ReasonItem>
          Tienes pensamientos negativos constantes o de autolesión.
        </ReasonItem>
      </ul>
      <p className="mt-8 text-xl font-bold text-gray-800">
        Habla con un <span className="text-purple-600">profesor</span>, un
        <span className="text-purple-600">familiar</span> o un
        <span className="text-purple-600">orientador</span>. ¡Ellos están para
        ayudarte!
      </p>
    </motion.section>
  );
}
