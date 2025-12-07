"use client";

import { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { Send, FileText, Heart } from "lucide-react";

const MOTIVATIONAL_PHRASES = [
  "Lo que sientes es válido. El solo hecho de escribirlo ya es un gran paso.",
  "Has liberado una carga importante. Continúa cuidando tu bienestar.",
  "Recuerda que las nubes pasan, pero el sol siempre vuelve a brillar. ¡Bien hecho!",
  "Tu fortaleza reside en tu capacidad para enfrentar tus emociones. Hoy lo has demostrado.",
  "Cada palabra escrita es un ladrillo menos en la pared que te aprisiona. Eres libre.",
];

const formVariants: Variants = {
  initial: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5 } },
};

const messageVariants: Variants = {
  initial: { opacity: 0, scale: 0.8 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      delay: 0.2,
    },
  },
};

export default function Escritura() {
  const [text, setText] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [motivationalMessage, setMotivationalMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() === "") return;

    const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_PHRASES.length);
    setMotivationalMessage(MOTIVATIONAL_PHRASES[randomIndex]);

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setText("");
    setIsSubmitted(false);
    setMotivationalMessage("");
  };

  return (
    <div className="mt-15 min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 flex flex-col items-center justify-center p-4">
           {" "}
      <div className="max-w-3xl w-full bg-white p-8 md:p-12 rounded-3xl shadow-2xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-rose-700 flex items-center justify-center gap-3">
          <FileText className="w-8 h-8" />
          Escribe lo que Sientes  
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Tómate un momento. Escribe tus emociones, preocupaciones o          
          pensamientos sin juzgar. Este espacio es solo para ti.    
        </p>
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="message"
              variants={messageVariants}
              initial="initial"
              animate="animate"
              className="mt-10 p-8 bg-rose-50 border-l-4 border-rose-500 rounded-lg shadow-md"
            >
              <Heart className="w-10 h-10 text-rose-500 mx-auto mb-4" />       
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                ¡Emociones Liberadas!
              </h2>
              <p className="text-xl text-gray-700 italic">
                {motivationalMessage}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReset}
                className="mt-8 px-6 py-2 bg-rose-600 text-white font-bold rounded-full shadow-lg hover:bg-rose-700 transition duration-300"
              >
                Escribir de Nuevo
              </motion.button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              variants={formVariants}
              initial="initial"
              exit="exit"
              className="flex flex-col gap-4"
            >
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Empieza a escribir aquí... ¿Qué te está pesando hoy? ¿Qué te alegra?"
                rows={10}
                className="w-full p-4 border border-gray-300 rounded-xl focus:border-rose-500 focus:ring-1 focus:ring-rose-500 resize-none shadow-inner transition duration-200 text-lg"
                required
              />
              <motion.button
                type="submit"
                disabled={text.trim() === ""}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center justify-center gap-2 px-6 py-3 text-white font-bold rounded-full text-lg shadow-lg transition duration-300
                  ${
                  text.trim() === ""
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-rose-600 hover:bg-rose-700"
                }`}
              >
                <Send className="w-5 h-5" />
                Liberar Emociones  
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
