// src/components/PorQueEscolherMinimal.tsx
import { ShieldCheck, Clock, Ruler, UserCheck, Hammer } from "lucide-react";
import { motion } from "framer-motion";

export default function PorQueEscolherMinimal() {
  const itens = [
    {
      icon: <ShieldCheck className="text-amber-600" size={42} />,
      title: "Qualidade Superior",
      desc: "Trabalhamos com materiais nobres e acabamento refinado em cada projeto.",
    },
    {
      icon: <Clock className="text-amber-600" size={42} />,
      title: "Entrega Rápida",
      desc: "Equipe ágil e processos organizados para cumprir prazos sem surpresas.",
    },
    {
      icon: <Ruler className="text-amber-600" size={42} />,
      title: "Precisão nos Detalhes",
      desc: "Cortes milimétricos, encaixes perfeitos e instalação impecável.",
    },
    {
      icon: <UserCheck className="text-amber-600" size={42} />,
      title: "Atendimento Humanizado",
      desc: "Transparência, clareza e orientação do início ao fim.",
    },
    {
      icon: <Hammer className="text-amber-600" size={42} />,
      title: "Experiência Real",
      desc: "Anos de trabalho em pias esculpidas, bancadas, escadas e peças sob medida.",
    },
  ];

  return (
    <section id="vantagens" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-14"
        >
          Por que escolher a{" "}
          <span className="text-amber-600">Família Mármores</span>
        </motion.h2>

        <div className="flex flex-col gap-10">
          {itens.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-start gap-5"
            >
              <div>{item.icon}</div>

              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
