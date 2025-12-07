// import Link from "next/link";
// import { motion } from "framer-motion";
// import Image from "next/image";

// export default function Card({
//   title,
//   desc,
//   link,
//   url,
// }: {
//   title: string;
//   desc: string;
//   link: string;
//   url: string;
// }) {
//   return (
//     <Link href={link}>
//       <motion.div
//         whileHover={{ scale: 1.05 }}
//         className="bg-white p-6 rounded-2xl shadow-md text-center cursor-pointer flex flex-col gap-2"
//       >
//         <figure className="w-full grid place-content-center">
//           <Image src={url} alt={title} width={100} height={100} />
//         </figure>
//         <h3 className="text-xl font-bold">{title}</h3>
//         <p>{desc}</p>
//       </motion.div>
//     </Link>
//   );
// }
// import Link from "next/link";
// import Image from "next/image";

// export default function Card({
//   title,
//   desc,
//   link,
//   url,
// }: {
//   title: string;
//   desc: string;
//   link: string;
//   url: string;
// }) {
//   return (
//     <Link href={link} className="block h-full">
//       <div
//         className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl
//           text-center cursor-pointer flex flex-col items-center h-full
//
//           transition-all duration-300 ease-in-out
//
//           hover:scale-[1.03]
//           hover:-translate-y-1
//           hover:shadow-2xl
//           hover:border-indigo-400"
//       >
//         <figure className="w-24 h-24 mb-4 grid place-content-center rounded-full bg-indigo-100/70 p-3">
//           <Image src={url} alt={title} width={60} height={60} />
//         </figure>
//         <h3 className="text-2xl font-extrabold text-indigo-700 mb-2">
//           {title}
//         </h3>
//         <p className="text-gray-600 text-base flex-grow">{desc}</p>
//         <div className="mt-4 text-indigo-500 font-semibold flex items-center gap-1">
//           Explorar Ahora →
//         </div>
//       </div>
//     </Link>
//   );
// }

import Link from "next/link";
import Image from "next/image";

export default function Card({
  title,
  desc,
  link,
  url,
}: {
  title: string;
  desc: string;
  link: string;
  url: string;
}) {
  return (
    <Link href={link} className="block h-full">
      <div
        className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl
          text-center cursor-pointer flex flex-col items-center h-full

          transition-all duration-300 ease-in-out

          hover:scale-[1.03]
          hover:-translate-y-1
          hover:shadow-2xl
          hover:border-cyan-400"
      >
        <figure className="w-24 h-24 mb-4 grid place-content-center rounded-full bg-cyan-100/70 p-3">
          <Image src={url} alt={title} width={180} height={180} />
        </figure>
        <h3 className="text-2xl font-extrabold text-purple-700 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 text-base flex-grow">{desc}</p>
        <div className="mt-4 text-green-500 font-semibold flex items-center gap-1">
          Explorar Ahora →
        </div>
      </div>
    </Link>
  );
}
