"use client";

import { motion, AnimatePresence } from "framer-motion"; // AGREGADO: AnimatePresence
import Link from "next/link";
import { useState } from "react";
import { Play } from "lucide-react";

interface Video {
  id: string;
  title: string;
  desc: string;
  category: "Ansiedad" | "Autoestima" | "Estrés" | "Concentración";
  duration: string;
}

const galleryVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const ALL_VIDEOS: Video[] = [
  {
    id: "a7YiPndgktE",
    title: "Consejos prácticos para el manejo del estrés",
    desc: "Aprende a reconocer los síntomas y aplica técnicas para afrontar situaciones difíciles.",
    category: "Estrés",
    duration: "13:20",
  },
  {
    id: "XT9VEY-pra0",
    title: "Ejercicios para RELAJARSE y aliviar la ANSIEDAD",
    desc: "Rutina suave de estiramientos y respiración para calmar el sistema nervioso.",
    category: "Ansiedad",
    duration: "10:31",
  },
  {
    id: "t4x6ZIZ1pxE",
    title: "¿Cómo mejorar la autoestima y construir el amor propio?",
    desc: "Estrategias para cambiar tu diálogo interno, fomentar el autocuidado y establecer límites.",
    category: "Autoestima",
    duration: "13:58",
  },
  {
    id: "2PzsMfJNFm0",
    title: "Música Relajante para Estudiar y Concentrarse (Ondas Alfa)",
    desc: "Música instrumental de piano y ondas alfa para mejorar la memoria y el enfoque.",
    category: "Concentración",
    duration: "4:00:00",
  },
];

export default function VideoGallery() {
  const [selected, setSelected] = useState<Video | null>(null);

  const [filter, setFilter] = useState<"Todos" | Video["category"]>("Todos");

  const shown =
    filter === "Todos"
      ? ALL_VIDEOS
      : ALL_VIDEOS.filter((video) => video.category === filter);

  return (
    <>
      <motion.section
        className="max-w-6xl mx-auto mb-20 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div
          className="flex gap-3 flex-wrap justify-center mb-12 p-3 rounded-xl bg-purple-50 shadow-inner"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {(
            [
              "Todos",
              "Ansiedad",
              "Autoestima",
              "Estrés",
              "Concentración",
            ] as const
          ).map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full font-semibold transition duration-300 shadow-md ${
                filter === cat
                  ? "bg-cyan-600 text-white shadow-cyan-400/50"
                  : "bg-white text-gray-700 hover:bg-purple-100"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={galleryVariants}
          >
            {shown.map((video) => (
              <motion.article
                key={video.id}
                variants={cardItemVariants}
                exit="hidden"
                whileHover={{
                  scale: 1.03,
                  y: -5,
                  boxShadow: "0 10px 15px -3px rgba(139, 92, 246, 0.4)",
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="bg-white rounded-3xl shadow-xl border-t-4 border-cyan-400 overflow-hidden cursor-pointer flex flex-col"
                onClick={() => setSelected(video)}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={`Thumbnail ${video.title}`}
                    className="w-full h-52 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 hover:opacity-100">
                    <Play className="w-12 h-12 text-white fill-white drop-shadow-lg" />
                  </div>
                  <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
                    {video.category}
                  </span>
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded shadow-md">
                    {video.duration ?? ""}
                  </div>
                </div>
                <div className="p-5 flex-grow">
                  <h3 className="font-extrabold text-xl mb-2 text-gray-800">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">{video.desc}</p>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                    <button
                      className="px-4 py-2 bg-purple-500 text-white rounded-lg font-bold hover:bg-purple-600 transition shadow-md"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(video);
                      }}
                    >
                      Ver Video
                    </button>
                    <Link
                      href={`https://www.youtube.com/watch?v=${video.id}`}
                      target="_blank"
                      className="text-sm text-cyan-600 hover:text-cyan-800 transition font-medium flex items-center gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Abrir en YouTube
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-3 border-b">
              <h4 className="font-semibold">{selected.title}</h4>
              <button
                className="text-gray-600"
                onClick={() => setSelected(null)}
              >
                Cerrar ✕
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                title={selected.title}
                src={`https://www.youtube.com/embed/${selected.id}?autoplay=1&rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-700 mb-3">{selected.desc}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    alert(
                      "Guardado en favoritos (ejemplo local). Implementa con Prisma en backend."
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200"
                >
                  Guardar
                </button>
                <a
                  href={`https://www.youtube.com/watch?v=${selected.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white"
                >
                  Abrir en YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
