"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Send, CheckCircle, NotebookPen } from "lucide-react";
import Image from "next/image";

interface DiaryFormData {
  emocion: string;
  comoMeSiento: string;
}

const formVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function EmotionDiaryForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<DiaryFormData>();
  const [mensaje, setMensaje] = useState<string | null>(null);

  const onSubmit = (data: DiaryFormData) => {
    console.log("Diario Guardado:", data);
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setMensaje(
          "¡Tu entrada ha sido guardada con éxito! Gracias por compartir."
        );
        reset();
        resolve();
      }, 1500);
    });
  };

  return (
    <div className="min-h-screen pt-12 pb-20 bg-gray-50 flex justify-center items-start">
      <motion.section
        className="max-w-4xl w-full mx-auto p-8 md:p-12 rounded-3xl 
          // Diseño de Tarjeta Elegante
          bg-white shadow-2xl border-t-8 border-purple-500"
        initial="hidden"
        animate="visible"
        variants={formVariants}
      >
        <figure className="w-full flex items-center justify-center mb-4">
          <Image src={`/writing.png`} alt="writing" width={200} height={200} />
        </figure>
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8 text-purple-700 flex items-center justify-center gap-3">
           Diario
          <span className="text-cyan-600">Emocional</span>
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <motion.div
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-lg font-semibold mb-3 text-gray-700 border-l-4 border-cyan-500 pl-3">
              1. ¿Qué emoción sientes ahora?
            </label>
            <select
              {...register("emocion")}
              className="w-full p-4 rounded-xl border-2 border-gray-300 focus:border-purple-500 focus:ring focus:ring-purple-200 transition duration-300 bg-gray-50 appearance-none"
              required
            >
              <option value="">Selecciona una emoción...</option> 
              <option value="Ansiedad">Ansiedad (Nervios, Preocupación)</option>
              <option value="Estrés">Estrés (Presión, Sobrecarga)</option>     
              <option value="Tristeza">Tristeza (Desánimo, Vacío)</option>     
              <option value="Alegría">Alegría (Felicidad, Entusiasmo)</option> 
              <option value="Ira">Ira (Frustración, Enojo)</option> 
            </select>
          </motion.div>
          <motion.div
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-lg font-semibold mb-3 text-gray-700 border-l-4 border-cyan-500 pl-3">
              2. Describe: ¿Cómo te sientes ahora mismo?          
            </label>
            <textarea
              {...register("comoMeSiento")}
              className="w-full p-4 rounded-xl border-2 border-gray-300 focus:border-purple-500 focus:ring focus:ring-purple-200 transition duration-300 resize-none bg-gray-50"
              rows={5}
              placeholder="Ej: Me siento frustrado porque no entiendo el último tema de matemáticas..."
              required
            ></textarea>
          </motion.div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            disabled={isSubmitting}
            className="w-full px-6 py-4 rounded-xl 
              bg-purple-600 text-white font-bold text-lg 
              shadow-lg hover:bg-purple-700 transition duration-300 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              "Guardando..."
            ) : (
              <>
                <Send className="w-5 h-5" /> Guardar mi entrada
              </>
            )}
          </motion.button>
          {mensaje && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-green-100 p-4 rounded-xl border border-green-400 flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-6 h-6 text-green-600" />
              <p className="text-green-700 font-semibold">{mensaje}</p>         
            </motion.div>
          )}
        </form>
      </motion.section>
    </div>
  );
}
