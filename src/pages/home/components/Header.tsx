import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Início", href: "#" },
    { label: "Sobre", href: "#" },
    { label: "Serviços", href: "#" },
    { label: "Projetos", href: "#" },
    { label: "Depoimentos", href: "#" },
  ];

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#" className="text-2xl font-semibold tracking-tight">
          Família <span className="text-amber-600">Mármores</span>
        </a>

        {/* Menu Desktop */}
        <nav className="hidden md:flex gap-8 text-[15px] font-medium">
          {navItems.map((item) => (
            <a 
              key={item.href} 
              href={item.href} 
              className="hover:text-amber-600 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop */}
        <a
          href="#orcamento"
          className="hidden md:block bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition"
        >
          Orçamento
        </a>

        {/* Botão Mobile */}
        <button 
          onClick={() => setOpen(true)} 
          className="md:hidden text-2xl"
        >
          <FaBars />
        </button>
      </div>

      {/* MENU MOBILE */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween" }}
            className="fixed top-0 right-0 w-64 h-full bg-white shadow-lg p-6 flex flex-col"
          >
            <button 
              onClick={() => setOpen(false)} 
              className="text-2xl mb-6 self-end"
            >
              <FaTimes />
            </button>

            <nav className="flex flex-col gap-5 text-lg font-medium">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="hover:text-amber-600 transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#orcamento"
              className="mt-auto bg-amber-600 text-white px-4 py-3 rounded-lg font-medium text-center hover:bg-amber-700 transition"
            >
              Pedir Orçamento
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
