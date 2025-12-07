import Image from "next/image";
import { motion } from "framer-motion";

export default function EmotionCard({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{
        scale: 1.05,
        y: -10,
        boxShadow: "0 20px 40px -10px rgba(147, 51, 234, 0.4)",
      }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="bg-white p-7 rounded-3xl shadow-xl flex flex-col items-center gap-4 cursor-pointer 
        transition-all duration-300 border-b-4 border-purple-500 hover:border-cyan-500"
    >
      <figure className="w-36 h-36 grid place-content-center rounded-full bg-cyan-100/80 p-4 transition duration-300">
        <Image
          src={url}
          alt={title}
          width={100}
          height={100}
          className="object-contain"
        />
      </figure>
      <h3 className="text-2xl font-extrabold text-purple-700 tracking-tight">
        {title} 
      </h3>
    </motion.article>
  );
}
