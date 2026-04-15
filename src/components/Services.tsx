import { Flame, Settings, Droplets, Wind, Wrench, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const PHONE = "+34604934138";
const WA_URL = (service: string) => `https://wa.me/${PHONE.replace(/\+/g, "")}?text=Hola,%20necesito%20presupuesto%20para:%20${encodeURIComponent(service)}`;

const services = [
  { icon: Wrench, title: "Reparación de calderas", desc: "Diagnóstico y reparación rápida de cualquier tipo de caldera. Todas las marcas." },
  { icon: Flame, title: "Instalación de calderas multimarca", desc: "Instalamos calderas de las mejores marcas con garantía profesional." },
  { icon: Droplets, title: "Fontanería general", desc: "Soluciones completas de fontanería para tu hogar o negocio." },
  { icon: Wind, title: "Instalaciones de gas", desc: "Instalaciones y certificaciones de gas con total seguridad." },
  { icon: Settings, title: "Mantenimiento de calderas", desc: "Revisiones periódicas para alargar la vida de tu caldera." },
];

const Services = () => (
  <section className="py-16 md:py-20 bg-muted" id="servicios">
    <div className="container">
      <motion.h2 className="font-heading text-2xl md:text-4xl text-center mb-10"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Nuestros servicios
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.div key={i} className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-lg transition-all group"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
              <s.icon className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="font-heading text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground font-body mb-4">{s.desc}</p>
            <a href={WA_URL(s.title)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-bold hover:brightness-110 transition-all">
              <MessageCircle className="w-4 h-4" />
              Solicitar presupuesto
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
