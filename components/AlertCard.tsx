"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface AlertCardProps {
  text: string;
  url: string;
}

export default function AlertCard({ text, url }: AlertCardProps) {
  const safeUrl = url && url.startsWith("/") ? url : "/placeholder.png";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ type: "spring", stiffness: 150, duration: 0.5 }}
      className="bg-white p-6 rounded-3xl 
        shadow-xl border-b-4 border-green-400 
        text-center flex flex-col items-center gap-4 
        hover:shadow-green-300/80 hover:scale-[1.01] 
        transition-all duration-300 cursor-default"
    >
      <figure className="w-full flex items-center justify-center mb-2">
        <div
          className="p-3 rounded-full 
          bg-purple-100 border-2 border-purple-300"
        >
          <Image
            src={safeUrl}
            alt={text}
            width={100}
            height={100}
            className="w-16 h-16 object-contain"
            unoptimized
          />
        </div>
      </figure>
      <p className="font-semibold text-lg text-gray-700">{text}</p>
    </motion.div>
  );
}
