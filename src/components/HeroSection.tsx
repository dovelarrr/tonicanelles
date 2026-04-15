import { MessageCircle, Phone, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const PHONE = "+34604934138";
const WA_URL = `https://wa.me/${PHONE.replace(/\+/g, "")}?text=Hola,%20necesito%20ayuda%20urgente%20con%20mi%20caldera`;

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center pt-16" id="hero">
    <div className="absolute inset-0">
      <img src={heroBg} alt="Técnico reparando caldera" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/95 via-surface-dark/80 to-surface-dark/40" />
    </div>
    <div className="container relative z-10 py-16 md:py-24">
      <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground border border-secondary/40 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
          <AlertTriangle className="w-4 h-4 text-secondary" />
          <span className="text-secondary">Atención urgente en averías de caldera</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-surface-dark-foreground mb-4">
          ¿Problemas con tu caldera o instalación de gas en Lleida?
        </h1>
        <p className="text-lg md:text-xl text-surface-dark-foreground/80 mb-2 font-body font-medium">
          Reparación rápida, honesta y sin cambiar piezas innecesarias
        </p>
        <p className="text-base text-surface-dark-foreground/60 mb-8 font-body">
          Te atendemos lo antes posible
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"
            className="animate-pulse-whatsapp inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-bold hover:brightness-110 transition-all">
            <MessageCircle className="w-6 h-6" />
            Contactar por WhatsApp
          </a>
          <a href={`tel:${PHONE}`}
            className="inline-flex items-center justify-center gap-2 border-2 border-surface-dark-foreground/30 text-surface-dark-foreground px-8 py-4 rounded-xl text-lg font-bold hover:bg-surface-dark-foreground/10 transition-all">
            <Phone className="w-5 h-5" />
            Llamar ahora
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
