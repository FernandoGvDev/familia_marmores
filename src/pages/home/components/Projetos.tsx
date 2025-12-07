// src/components/ProjetosRecentes.tsx
import { useState } from "react";

interface Projeto {
  src: string;
  alt: string;
}

const projetos: Projeto[] = [
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJcjFtshxSNGIoa0DHV4GwHzIpqqGcyt-COQ&s",
    alt: "Cozinha com bancada de mármore clara",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJcjFtshxSNGIoa0DHV4GwHzIpqqGcyt-COQ&s",
    alt: "Bancada de granito em cozinha moderna",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJcjFtshxSNGIoa0DHV4GwHzIpqqGcyt-COQ&s",
    alt: "Cozinha com ilha central em mármore",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJcjFtshxSNGIoa0DHV4GwHzIpqqGcyt-COQ&s",
    alt: "Escada com degraus de mármore",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJcjFtshxSNGIoa0DHV4GwHzIpqqGcyt-COQ&s",
    alt: "Mesa de jantar de pedra e madeira",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJcjFtshxSNGIoa0DHV4GwHzIpqqGcyt-COQ&s",
    alt: "Bancada de banheiro em mármore",
  },
];

export default function ProjetosRecentes() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="projetos" className="w-full py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
          Nossos <span className="text-amber-600">Projetos Recentes</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {projetos.map((p, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-lg cursor-pointer group"
              onClick={() => setLightboxIndex(i)}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <img
            src={projetos[lightboxIndex].src}
            alt={projetos[lightboxIndex].alt}
            className="max-w-full max-h-full rounded-lg"
          />
        </div>
      )}
    </section>
  );
}
