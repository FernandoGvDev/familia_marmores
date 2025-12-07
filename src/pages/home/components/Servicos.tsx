import { motion } from "framer-motion";
import { FaCubes, FaSink, FaTable, FaBorderAll, FaThLarge, FaAngleRight } from "react-icons/fa";

export default function Servicos() {
  const servicos = [
    {
      icon: <FaSink className="text-4xl text-amber-600" />,
      titulo: "Pias Esculpidas",
      desc: "Modelos modernos e sofisticados, esculpidos com precisão para banheiros e lavabos.",
    },
    {
      icon: <FaTable className="text-4xl text-amber-600" />,
      titulo: "Bancadas Sob Medida",
      desc: "Bancadas para cozinhas, gourmet, lavanderias e áreas externas com acabamento impecável.",
    },
    {
      icon: <FaBorderAll className="text-4xl text-amber-600" />,
      titulo: "Mesas & Tampos",
      desc: "Mesas e tampos em mármore, granito e superfícies especiais feitas sob projeto.",
    },
    {
      icon: <FaThLarge className="text-4xl text-amber-600" />,
      titulo: "Peitoris & Soleiras",
      desc: "Acabamentos resistentes e elegantes para janelas, portas e ambientes internos.",
    },
    {
      icon: <FaCubes className="text-4xl text-amber-600" />,
      titulo: "Escadas & Degraus",
      desc: "Escadas revestidas com perfeição, garantindo durabilidade e beleza.",
    },
  ];

  return (
    <section id="servicos" className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nossos <span className="text-amber-600">Serviços</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Trabalhamos com uma linha completa de produtos em mármore, granito e superfícies especiais,
            sempre com qualidade, precisão e acabamento premium.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10 mt-16">
          {servicos.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-xl transition cursor-pointer group"
            >
              <div className="mb-4">{item.icon}</div>

              <h3 className="text-2xl font-semibold mb-3 group-hover:text-amber-600 transition">
                {item.titulo}
              </h3>

              <p className="text-gray-600 mb-6">{item.desc}</p>

              <span className="text-amber-600 font-medium flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                Saiba mais <FaAngleRight />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
