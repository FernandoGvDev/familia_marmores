import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="w-full h-[90vh] relative flex items-center justify-center overflow-hidden mt-17"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2100&q=80"
          alt="Bancada de mármore"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="max-w-4xl text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-white text-4xl md:text-6xl font-bold leading-tight"
        >
          Família <span className="text-amber-500">Mármores & Granitos</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-white/90 mt-6 text-lg md:text-xl"
        >
          Especialistas em pias esculpidas, bancadas, mesas, peitoris, soleiras, escadas e acabamentos em geral.
          Transformamos seu projeto em realidade com qualidade e precisão.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#orcamento"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl text-lg font-medium shadow-lg transition"
          >
            Pedir Orçamento
          </a>
        </motion.div>
      </div>
    </section>
  );
}
