// src/components/CtaFinal.tsx
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function CtaFinal() {
  return (
    <section className="w-full py-20 bg-amber-600 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Transforme sua casa com o toque perfeito em mármore ou granito
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-lg md:text-xl mb-10 opacity-90"
        >
          Solicite um orçamento sem compromisso e veja como a Família Mármores
          pode elevar o nível do seu ambiente.
        </motion.p>

        <motion.button
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 mx-auto bg-white text-amber-700 font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition"
        >
          <FaWhatsapp size={24} />
          Falar com especialista
        </motion.button>
      </div>
    </section>
  );
}
