"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface EmotionCardProps {
  title: string;
  url: string;
  text: string;
}

export default function Emotion1Card({ title, url, text }: EmotionCardProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -5,
        boxShadow: "0 10px 20px rgba(109, 40, 217, 0.2)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white p-6 rounded-3xl 
        shadow-xl border-t-4 border-cyan-400 
        text-center flex flex-col items-center 
        transition duration-300 ease-in-out 
        cursor-pointer"
    >
      <figure className="w-full flex justify-center items-center mb-4">
        <div
          className="p-3 rounded-full 
            bg-purple-100"
        >
          <Image
            src={url}
            alt={title}
            height={100}
            width={100}
            className="w-30 h-30 md:w-40 md:h-40 object-contain"
          />
        </div>
      </figure>
      <h3
        className="text-2xl font-extrabold mb-2 
        // Título en color Morado
        text-purple-700"
      >
        {title}
      </h3>
      <p className="text-gray-600 text-base">{text}</p>
    </motion.div>
  );
}
