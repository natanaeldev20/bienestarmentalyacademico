import Card from "./Card";
import { motion } from "framer-motion";

// 1. Variantes para el contenedor (maneja el stagger) - SIN CAMBIOS
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.1, // Retraso de 0.1s entre cada tarjeta
    },
  },
};

// 2. Variantes para las tarjetas individuales - ¡CORREGIDO!
// Eliminamos el objeto 'transition' de la definición del estado 'visible'
const cardItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }, // Ahora solo contiene los valores target
};

export default function CardSection() {
  return (
    <motion.section
      className="py-16 px-6 max-w-6xl mx-auto"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <motion.div
          variants={cardItemVariants}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Card
            url="/salud-mental.png"
            title="Salud Mental"
            desc="Aprende a cuidar tu mente todos los días."
            link="/salud-mental"
          />
        </motion.div>
        <motion.div
          variants={cardItemVariants}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Card
            url="/emotions.png"
            title="Emociones"
            desc="Controla ansiedad, estrés y autoestima."
            link="/emociones"
          />
        </motion.div>
        <motion.div
          variants={cardItemVariants}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Card
            url="/videos.png"
            title="Videos"
            desc="Aprende con videos claros y dinámicos."
            link="/videos"
          />
        </motion.div>
        <motion.div
          variants={cardItemVariants}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Card
            url="/student.png"
            title="Estudio"
            desc="Mejora tus hábitos de estudio."
            link="/rendimiento-academico"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
