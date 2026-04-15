import { MessageCircle, FileText, Home } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  { icon: MessageCircle, title: "Nos contactas por WhatsApp", desc: "Escríbenos y cuéntanos tu problema" },
  { icon: FileText, title: "Te damos presupuesto rápido", desc: "Sin compromiso ni sorpresas" },
  { icon: Home, title: "Vamos a tu domicilio y lo solucionamos", desc: "Reparación eficaz y profesional" },
];

const ProcessSteps = () => (
  <section className="py-16 md:py-20 bg-background">
    <div className="container">
      <motion.h2 className="font-heading text-2xl md:text-4xl text-center mb-12"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Así de fácil
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <motion.div key={i} className="text-center"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <s.icon className="w-9 h-9 text-primary" />
            </div>
            <div className="font-heading text-4xl text-primary/20 mb-2">{i + 1}</div>
            <h3 className="font-heading text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground font-body">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSteps;
