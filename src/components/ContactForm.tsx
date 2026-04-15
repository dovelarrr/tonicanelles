import { useState } from "react";
import { MessageCircle, Phone, Send, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const PHONE = "+34604934138";
const WA_URL = `https://wa.me/${PHONE.replace(/\+/g, "")}?text=Hola,%20necesito%20un%20presupuesto`;
const MAP_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2980.5!2d0.6267!3d41.6148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a6bfb5a080b38d%3A0x0!2sCarrer%20Cronista%20Muntaner%2C%2014%2C%2025001%20Lleida!5e0!3m2!1ses!2ses!4v1700000000000";

const ContactForm = () => {
  const [form, setForm] = useState({ nombre: "", telefono: "", mensaje: "" });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waText = `Hola, soy ${form.nombre}. Mi teléfono: ${form.telefono}. ${form.mensaje}`;
    window.open(`https://wa.me/${PHONE.replace(/\+/g, "")}?text=${encodeURIComponent(waText)}`, "_blank");
    toast({ title: "¡Mensaje enviado!", description: "Te responderemos lo antes posible." });
    setForm({ nombre: "", telefono: "", mensaje: "" });
  };

  return (
    <section className="py-16 md:py-20 bg-background" id="contacto">
      <div className="container">
        <motion.h2 className="font-heading text-2xl md:text-4xl text-center mb-10"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Contacta con nosotros
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Formulario */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Tu nombre" required value={form.nombre}
                onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-border bg-muted font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              <input type="tel" placeholder="Tu teléfono" required value={form.telefono}
                onChange={e => setForm(p => ({ ...p, telefono: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-border bg-muted font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              <textarea placeholder="¿Cómo podemos ayudarte?" rows={3} value={form.mensaje}
                onChange={e => setForm(p => ({ ...p, mensaje: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-border bg-muted font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              <button type="submit"
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3.5 rounded-xl font-bold text-base hover:brightness-110 transition-all">
                <Send className="w-5 h-5" /> Solicitar presupuesto
              </button>
            </form>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-bold text-sm hover:brightness-110 transition-all">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a href={`tel:${PHONE}`}
                className="inline-flex items-center gap-2 border-2 border-foreground/20 text-foreground px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-muted transition-all">
                <Phone className="w-4 h-4" /> Llamar ahora
              </a>
            </div>
          </motion.div>

          {/* Mapa */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden border border-border shadow-sm flex-1 min-h-[300px]">
              <iframe
                src={MAP_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "300px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Calderes Multimarca Toni Canelles"
              />
            </div>
            <div className="flex items-start gap-2 text-sm text-muted-foreground font-body">
              <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground">Carrer Cronista Muntaner, 14, Bajos</p>
                <p>25001 Lleida</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
