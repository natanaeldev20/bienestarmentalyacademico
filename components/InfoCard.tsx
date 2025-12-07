import { motion } from "framer-motion";
import Image from "next/image";

interface InfoCardProps {
  title: string;
  text: string;
  url: string;
}

export default function InfoCard({ title, text, url }: InfoCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white p-6 rounded-2xl 
        shadow-xl 
        border-t-4 border-purple-500 
        transition duration-300 ease-in-out 
        hover:shadow-purple-300/70 hover:shadow-2xl 
        cursor-pointer text-center"
    >
      <figure className="mb-4 flex justify-center">
        <div
          className="p-2 rounded-full 
            bg-cyan-100"
        >
          <Image
            src={url}
            alt={title}
            width={100}
            height={100}
            className="w-16 h-16 md:w-24 md:h-24 object-contain"
          />
        </div>
      </figure>
      <h3
        className="text-2xl font-extrabold mb-2 
        text-purple-700"
      >
        {title}
      </h3>
      <p className="text-gray-600 text-base">{text}</p>
    </motion.div>
  );
}
