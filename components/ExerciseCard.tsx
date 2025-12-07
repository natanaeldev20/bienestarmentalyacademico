// "use client";

// import { motion } from "framer-motion";
// import Image from "next/image";
// import Link from "next/link";

// interface ExerciseCardProps {
//   title: string;
//   url: string;
//   text: string;
//   href: string;
// }

// export default function ExerciseCard({
//   title,
//   url,
//   text,
//   href,
// }: ExerciseCardProps) {
//   const safeUrl = url && url.startsWith("/") ? url : "/placeholder.png";
//   return (
//     <Link href={href} passHref>
//       <motion.div
//         whileHover={{ scale: 1.07, rotate: 1 }}
//         whileTap={{ scale: 0.95 }}
//         transition={{ type: "spring", stiffness: 350, damping: 10 }}
//         className="bg-white p-6 rounded-3xl
//           shadow-2xl border-b-4 border-green-500
//           text-center flex flex-col items-center gap-3
//           cursor-pointer
//           hover:shadow-green-400/50 transition-shadow duration-300"
//       >
//         <figure className="w-full flex justify-center items-center mb-2">
//           <div
//             className="p-4 rounded-full
//               bg-purple-100 border-2 border-green-300"
//           >
//             <Image
//               src={safeUrl}
//               alt={title}
//               width={100}
//               height={100}
//               className="w-20 h-20 object-contain"
//               unoptimized
//             />
//           </div>
//         </figure>
//         <h3
//           className="text-2xl font-extrabold mb-1
//           text-purple-700"
//         >
//           {title}
//         </h3>
//         <p className="text-gray-600 text-base">{text}</p>
//         <motion.span
//           className="mt-2 px-4 py-1.5
//             bg-green-500 text-white font-bold rounded-full text-sm
//             shadow-md"
//           initial={{ opacity: 0 }}
//           whileHover={{ opacity: 1, y: -2 }}
//           transition={{ duration: 0.2 }}
//         >
//           ¡JUGAR AHORA!
//         </motion.span>
//       </motion.div>
//     </Link>
//   );
// }

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface ExerciseCardProps {
  title: string;
  url: string;
  text: string;
  href: string;
}

export default function ExerciseCard({
  title,
  url,
  text,
  href,
}: ExerciseCardProps) {
  const safeUrl = url && url.startsWith("/") ? url : "/placeholder.png";

  const borderHover = {
    initial: { scaleX: 0 },
    hover: { scaleX: 1 },
  };

  return (
    <Link href={href} passHref>
      <motion.div
        whileHover="hover"
        initial="initial"
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 350, damping: 15 }}
        className="bg-white p-6 rounded-3xl 
          shadow-2xl 
          text-center flex flex-col items-center gap-3 
          cursor-pointer relative overflow-hidden 
          hover:shadow-green-400/50 transition-shadow duration-300"
      >
        <motion.div
          variants={borderHover}
          transition={{ duration: 0.4 }}
          className="absolute bottom-0 left-0 w-full h-1 bg-green-500 origin-left"
        />
        <figure className="w-full flex justify-center items-center mb-2">
          <div
            className="p-4 rounded-full 
              bg-purple-100 border-2 border-green-300"
          >
            <Image
              src={safeUrl}
              alt={title}
              width={100}
              height={100}
              className="w-20 h-20 object-contain"
              unoptimized
            />
          </div>
        </figure>
        <h3
          className="text-2xl font-extrabold mb-1 
          text-purple-700"
        >
          {title}
        </h3>
        <p className="text-gray-600 text-base">{text}</p>        
        <motion.span
          className="mt-2 px-4 py-1.5 
            bg-green-500 text-white font-bold rounded-full text-sm 
            shadow-md"
          variants={{
            initial: { opacity: 0, y: 10 },
            hover: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          ¡JUGAR AHORA!
        </motion.span>
      </motion.div>
    </Link>
  );
}
