import { motion } from "framer-motion";
import work1 from "@/assets/work1.jpg";
import work2 from "@/assets/work2.jpg";
import work3 from "@/assets/work3.jpg";
import work4 from "@/assets/work4.jpg";
import work5 from "@/assets/work5.jpg";
import work6 from "@/assets/work6.jpg";

const images = [
  { src: work1, alt: "Reparación interna de caldera", desc: "Reparación completa del interior de una caldera de gas con sustitución de componentes" },
  { src: work2, alt: "Instalación caldera Vaillant", desc: "Instalación de caldera Vaillant de alta eficiencia en vivienda" },
  { src: work3, alt: "Caldera instalada", desc: "Montaje y puesta en marcha de caldera en domicilio particular" },
  { src: work4, alt: "Instalación caldera completa", desc: "Instalación completa con conexiones de gas y agua certificadas" },
  { src: work5, alt: "Caldera con etiqueta energética", desc: "Caldera con certificación energética clase A instalada" },
  { src: work6, alt: "Caldera Cointra instalada", desc: "Instalación caldera Cointra con termostato digital" },
];

const Gallery = () => (
  <section className="py-16 md:py-20 bg-muted" id="galeria">
    <div className="container">
      <motion.h2 className="font-heading text-2xl md:text-4xl text-center mb-10"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Galería de trabajos
      </motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((img, i) => (
          <motion.div key={i} className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            initial={{ opacity: 0, y: 30, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
            <img src={img.src} alt={img.alt} loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
              <p className="text-surface-dark-foreground text-xs md:text-sm font-body font-medium leading-snug">{img.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
