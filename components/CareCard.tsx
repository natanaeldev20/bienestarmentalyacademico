import { motion } from "framer-motion";
import Image from "next/image";

interface CareCardProps {
  url: string;
  text: string;
}

export default function CareCard({ url, text }: CareCardProps) {
  const safeUrl = url && url.startsWith("/") ? url : "/placeholder.png";

  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        boxShadow: "0 10px 15px rgba(103, 232, 249, 0.7)",
      }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="bg-white p-6 rounded-3xl 
        border-b-4 border-cyan-400 
        shadow-lg 
        text-center flex flex-col items-center gap-4 
        cursor-pointer"
    >
      <figure className="w-full flex justify-center items-center">
        <div
          className="p-3 rounded-full 
            bg-purple-50"
        >
          <Image
            src={safeUrl}
            alt={text}
            width={100}
            height={100}
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
            unoptimized
          />
        </div>
      </figure>
      <p className="font-bold text-lg text-gray-800">{text}</p>
    </motion.div>
  );
}
