"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, Variants } from "framer-motion";
import { Timer } from "lucide-react";

const PHASES = [
  { name: "Inhala", duration: 4, variant: "inhale", color: "text-green-600" },
  { name: "Retén", duration: 4, variant: "hold", color: "text-yellow-600" },
  { name: "Exhala", duration: 4, variant: "exhale", color: "text-red-600" },
  { name: "Descanso", duration: 4, variant: "initial", color: "text-blue-600" },
];
const TOTAL_ROUNDS = 5;

export default function Respiracion() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentRound, setCurrentRound] = useState(1);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(PHASES[0].duration);

  const currentPhase = PHASES[phaseIndex];

  const resetExercise = useCallback(() => {
    setIsRunning(false);
    setCurrentRound(1);
    setPhaseIndex(0);
    setTimeLeft(PHASES[0].duration);
  }, []);

  useEffect(() => {
    if (!isRunning || currentRound > TOTAL_ROUNDS) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime > 1) {
          return prevTime - 1;
        }

        let nextPhaseIndex = 0;

        setPhaseIndex((prevPhaseIndex) => {
          nextPhaseIndex = (prevPhaseIndex + 1) % PHASES.length;

          if (nextPhaseIndex === 0) {
            setCurrentRound((prevRound) => prevRound + 1);
          }

          return nextPhaseIndex;
        });

        return PHASES[nextPhaseIndex].duration;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, currentRound, phaseIndex]);

  const currentStatusText =
    currentRound > TOTAL_ROUNDS
      ? "¡Ejercicio Terminado! 🎊"
      : isRunning
      ? `${currentPhase.name} (Ronda ${currentRound} de ${TOTAL_ROUNDS})`
      : "Listo para comenzar";

  return (
    <div className="mt-20 min-h-screen bg-gradient-to-br from-indigo-50 to-pink-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white p-8 md:p-12 rounded-3xl shadow-2xl text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold mb-4 text-purple-700"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Respiración de la Caja (4-4-4)
        </motion.h1>

        <motion.p
          className="text-lg text-gray-600 mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Una técnica sencilla para calmar el sistema nervioso y mejorar la
          concentración.
        </motion.p>

        <div className="flex flex-col items-center justify-center h-80 w-full relative mb-10">
          <motion.div
            className="w-40 h-40 md:w-64 md:h-64 rounded-full flex items-center justify-center shadow-xl border-4 border-gray-300"
            animate={
              isRunning && currentRound <= TOTAL_ROUNDS
                ? currentPhase.variant
                : "initial"
            }
            initial="initial"
          >
            <motion.p
              className={`text-2xl md:text-3xl font-bold transition-colors duration-500 ${currentPhase.color}`}
              key={phaseIndex}
              initial="hidden"
              animate="visible"
            >
              {currentRound > TOTAL_ROUNDS
                ? "¡FIN!"
                : isRunning
                ? currentPhase.name
                : "¡Listo!"}
            </motion.p>
          </motion.div>

          <div className="mt-6 flex items-center gap-2">
            <Timer className="w-6 h-6 text-indigo-500" />
            <span className="text-4xl font-extrabold text-indigo-700 w-12 text-left">
              {timeLeft}
            </span>
          </div>

          <p className="mt-4 text-xl font-semibold text-gray-800">
            {currentStatusText}
          </p>
        </div>

        <div className="flex justify-center gap-4">
          {!isRunning && currentRound <= TOTAL_ROUNDS ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRunning(true)}
              className="px-8 py-3 bg-green-500 text-white font-bold rounded-full text-lg shadow-lg hover:bg-green-600 transition duration-300"
            >
              Iniciar (5 Rondas)
            </motion.button>
          ) : currentRound <= TOTAL_ROUNDS ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRunning(false)}
              className="px-8 py-3 bg-yellow-500 text-white font-bold rounded-full text-lg shadow-lg hover:bg-yellow-600 transition duration-300"
            >
              Pausar
            </motion.button>
          ) : null}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetExercise}
            className="px-8 py-3 bg-gray-200 text-gray-800 font-bold rounded-full text-lg shadow-lg hover:bg-gray-300 transition duration-300"
          >
            Reiniciar
          </motion.button>
        </div>
      </div>
    </div>
  );
}
