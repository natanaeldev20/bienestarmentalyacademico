import EmotionCard from "./EmotionCard";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
};

const titleVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};
const cardItemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

export default function EmotionSection() {
  return (
    <motion.section
      className="py-20 px-6 text-center bg-gradient-to-br from-cyan-50 to-purple-50"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.h2
        variants={titleVariants}
        className="text-4xl md:text-5xl font-extrabold mb-12 text-purple-700 tracking-tight"
      >
        Conoce y <span className="text-cyan-600">controla</span> tus emociones
        🧠
      </motion.h2>
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
      >
        <motion.div variants={cardItemVariants}>
          <EmotionCard title="Ansiedad" url={`/ansiedad.png`} />     
        </motion.div>
        <motion.div variants={cardItemVariants}>
          <EmotionCard title="Estrés" url={`/estres.png`} />
        </motion.div>
        <motion.div variants={cardItemVariants}>
          <EmotionCard title="Autoestima" url={`/autoestima.png`} /> 
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
