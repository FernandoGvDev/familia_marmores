// src/components/Depoimentos.tsx
import { motion } from "framer-motion";

interface Depoimento {
  img: string;
  nome: string;
  texto: string;
}

const depoimentos: Depoimento[] = [
  {
    img: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=300",
    nome: "Mariana Silva",
    texto: "Fiquei encantada com a pia esculpida — ficou exatamente como imaginava. Atendimento excelente e entrega rápida!",
  },
  {
    img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=300",
    nome: "Diego Fernandes",
    texto: "A bancada de granito transformou minha cozinha. Profissionais muito cuidadosos e acabamento impecável.",
  },
  {
    img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=300",
    nome: "Letícia Costa",
    texto: "Ótimo custo-benefício, entrega antes do prazo e equipe super atenciosa. Recomendo a Família Mármores!",
  },
  {
    img: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=300",
    nome: "Carlos Henrique",
    texto: "Serviço profissional do início ao fim — da medição à instalação da escada de mármore. Ficou sensacional.",
  },
];

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="w-full py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          O que nossos clientes dizem
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {depoimentos.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center text-center"
            >
              <img
                src={d.img}
                alt={`Foto de ${d.nome}`}
                className="w-24 h-24 rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{d.nome}</h3>
              <p className="text-gray-700">{d.texto}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
