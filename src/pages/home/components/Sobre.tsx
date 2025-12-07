import { motion } from "framer-motion";

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="w-full py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Sobre a <span className="text-amber-600">Família Mármores & Granitos</span>
          </h2>

          <p className="text-gray-700 leading-relaxed text-lg mb-5">
            Somos especialistas na fabricação e instalação de pias esculpidas, bancadas, mesas,
            peitoris, soleiras, escadas e acabamentos sob medida.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg mb-5">
            Trabalhamos com granitos, mármores e superfícies especiais, oferecendo **qualidade,
            precisão nos cortes e entrega rápida** para transformar qualquer ambiente com elegância
            e durabilidade.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg">
            Com anos de experiência e atendimento humanizado, garantimos que cada peça tenha um
            acabamento impecável, alinhado ao seu projeto e ao seu estilo.
          </p>

          <a
            href="#servicos"
            className="inline-block mt-8 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg text-lg font-medium transition"
          >
            Conheça nossos serviços
          </a>
        </motion.div>

        {/* Imagem */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://marmorariarj.com.br/wp-content/uploads/2025/06/Marmoraria-RJ.webp"
            alt="Trabalho em mármore"
            className="rounded-2xl shadow-xl object-cover w-full h-[420px]"
          />

          {/* Detalhe decorativo */}
          <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-amber-600/20 rounded-2xl blur-2xl"></div>
        </motion.div>
      </div>
    </section>
  );
}
