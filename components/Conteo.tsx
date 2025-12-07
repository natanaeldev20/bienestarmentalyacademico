"use client";

import { useReducer, useEffect, useRef } from "react";
import { motion, Variants } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";

const START_COUNT = 50;
const DELAY_SECONDS = 3;

const ACTION = {
  TICK: "TICK",
  TOGGLE: "TOGGLE",
  RESET: "RESET",
  SET_SPEED: "SET_SPEED",
} as const;
type CountdownAction =
  | { type: typeof ACTION.TICK }
  | { type: typeof ACTION.TOGGLE }
  | { type: typeof ACTION.RESET }
  | { type: typeof ACTION.SET_SPEED; payload: number };

interface CountdownState {
  isRunning: boolean;
  currentNumber: number;
  delayLeft: number;
  speedMultiplier: number;
}

const initialState: CountdownState = {
  isRunning: false,
  currentNumber: START_COUNT,
  delayLeft: DELAY_SECONDS,
  speedMultiplier: 1,
};

function countdownReducer(
  state: CountdownState,
  action: CountdownAction
): CountdownState {
  switch (action.type) {
    case ACTION.TICK:
      if (state.currentNumber <= 0) {
        return { ...state, isRunning: false };
      }

      if (state.delayLeft > 1) {
        return { ...state, delayLeft: state.delayLeft - 1 };
      } else {
        return {
          ...state,
          currentNumber: state.currentNumber - 1,
          delayLeft: DELAY_SECONDS,
        };
      }

    case ACTION.TOGGLE:
      if (state.currentNumber <= 0) {
        return { ...initialState, isRunning: true };
      }
      return { ...state, isRunning: !state.isRunning };

    case ACTION.RESET:
      return initialState;

    case ACTION.SET_SPEED:
      return { ...state, speedMultiplier: action.payload };

    default:
      return state;
  }
}

const numberVariants: Variants = {
  enter: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.5, type: "spring", stiffness: 150 },
  },
  exit: { opacity: 0, scale: 0.8, rotate: -10, transition: { duration: 0.3 } },
};
const guideVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Conteo() {
  const [state, dispatch] = useReducer(countdownReducer, initialState);
  const { isRunning, currentNumber, delayLeft, speedMultiplier } = state;

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isRunning || currentNumber <= 0) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (currentNumber <= 0 && isRunning) {
        dispatch({ type: ACTION.TICK });
      }
      return;
    }

    const intervalTime = 1000 / speedMultiplier;

    timerRef.current = setInterval(() => {
      dispatch({ type: ACTION.TICK });
    }, intervalTime);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning, speedMultiplier, currentNumber]);

  const statusMessage =
    currentNumber <= 0
      ? "¡Conteo Terminado! Mente Clara. 🧘"
      : isRunning
      ? `Di: ${currentNumber}. (Próximo en ${delayLeft}s)`
      : `Listo para contar desde ${START_COUNT}.`;

  const currentStatusColor =
    currentNumber <= 0 ? "text-green-500" : "text-purple-700";

  return (
    <div className="mt-22 min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white p-8 md:p-12 rounded-3xl shadow-2xl text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-700"
          initial="initial"
          animate="animate"
          variants={guideVariants}
        >
          Ejercicio de Conteo Regresivo
        </motion.h1>

        <motion.p
          className="text-lg text-gray-600 mb-10"
          initial="initial"
          animate="animate"
          variants={guideVariants}
          transition={{ delay: 0.2 }}
        >
          Concéntrate y di el número en voz baja o mentalmente, lentamente,
          antes de que cambie.
        </motion.p>

        <div className="flex flex-col items-center justify-center h-48 w-full relative mb-10">
          <motion.div
            key={currentNumber}
            variants={numberVariants}
            initial="exit"
            animate="enter"
            className="text-8xl md:text-9xl font-black tabular-nums transition-colors duration-500"
            style={{
              color:
                currentNumber <= 10 && currentNumber > 0
                  ? "#ef4444"
                  : "#4f46e5",
            }}
          >
            {currentNumber > 0 ? currentNumber : "0"}
          </motion.div>

          <p className={`mt-4 text-xl font-semibold ${currentStatusColor}`}>
            {statusMessage}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => dispatch({ type: ACTION.TOGGLE })}
              className={`px-8 py-3 text-white font-bold rounded-full text-lg shadow-lg transition duration-300 flex items-center gap-2
                        ${
                          isRunning
                            ? "bg-yellow-500 hover:bg-yellow-600"
                            : "bg-indigo-600 hover:bg-indigo-700"
                        }`}
            >
              <Play
                className={`w-5 h-5 transition-transform ${
                  isRunning ? "rotate-90" : "rotate-0"
                }`}
              />
              {isRunning
                ? "Pausar"
                : currentNumber <= 0
                ? "Empezar de Nuevo"
                : "Iniciar Conteo"}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => dispatch({ type: ACTION.RESET })}
              className="px-8 py-3 bg-gray-200 text-gray-800 font-bold rounded-full text-lg shadow-lg hover:bg-gray-300 transition duration-300 flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Reiniciar
            </motion.button>
          </div>

          <div className="mt-4 flex flex-col items-center">
            <p className="text-sm font-medium text-gray-600 mb-2">
              Velocidad (Tiempo entre números):
            </p>
            <div className="flex gap-4 items-center bg-gray-100 p-2 rounded-full shadow-inner">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => dispatch({ type: ACTION.SET_SPEED, payload: 1 })}
                className={`p-2 rounded-full font-bold transition-all duration-300 ${
                  speedMultiplier === 1
                    ? "bg-indigo-500 text-white"
                    : "text-indigo-500"
                }`}
              >
                Lento (3s)
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => dispatch({ type: ACTION.SET_SPEED, payload: 2 })}
                className={`p-2 rounded-full font-bold transition-all duration-300 ${
                  speedMultiplier === 2
                    ? "bg-indigo-500 text-white"
                    : "text-indigo-500"
                }`}
              >
                Normal (1.5s)
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
