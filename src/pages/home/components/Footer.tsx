// src/components/Footer.tsx
import { FaWhatsapp, FaInstagram, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Logo / Nome */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">
            Família Mármores & Granitos
          </h3>
          <p className="text-gray-400 leading-relaxed">
            Qualidade, precisão e acabamento perfeito em cada projeto.
          </p>
        </div>

        {/* Contato */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Contato</h4>

          <div className="flex items-center gap-3 mb-3">
            <FaPhoneAlt className="text-amber-500" />
            <p>(11)97826-0515</p>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <FaWhatsapp className="text-amber-500" />
            <p>(11)97826-0515</p>
          </div>

          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-amber-500" />
            <p>Cidade - Estado</p>
          </div>
        </div>

        {/* Redes Sociais */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Redes Sociais</h4>
          <div className="flex gap-4">
            <a className="hover:text-white transition cursor-pointer">
              <FaInstagram size={26} />
            </a>
            <a className="hover:text-white transition cursor-pointer">
              <FaWhatsapp size={26} />
            </a>
          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">
        © {new Date().getFullYear()} Família Mármores & Granitos — Todos os direitos reservados.
      </div>
    </footer>
  );
}
