import { Wrench, Zap, ShieldCheck, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: Wrench, text: "Técnicos especializados en calderas y gas" },
  { icon: Zap, text: "Reparaciones rápidas en domicilio" },
  { icon: ShieldCheck, text: "Servicio honesto sin cambiar piezas innecesarias" },
  { icon: MapPin, text: "Atención urgente en Lleida y alrededores" },
];

const SocialProof = () => (
  <section className="py-12 md:py-16 bg-muted">
    <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, i) => (
        <motion.div key={i} className="flex items-start gap-4 p-5 bg-card rounded-xl shadow-sm"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.4 }}>
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <item.icon className="w-6 h-6 text-primary" />
          </div>
          <p className="font-body font-semibold text-foreground text-sm leading-snug">{item.text}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default SocialProof;
