import { MessageCircle, Phone } from "lucide-react";

const PHONE = "+34604934138";
const WA_URL = `https://wa.me/${PHONE.replace(/\+/g, "")}?text=Hola,%20tengo%20una%20urgencia`;

const UrgencyBand = () => (
  <section className="bg-secondary py-8 md:py-10">
    <div className="container text-center">
      <h2 className="font-heading text-xl md:text-3xl text-secondary-foreground mb-5">
        Servicio urgente de calderas en Lleida – Atención rápida
      </h2>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href={WA_URL} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-base font-bold hover:brightness-110 transition-all">
          <MessageCircle className="w-5 h-5" /> WhatsApp
        </a>
        <a href={`tel:${PHONE}`}
          className="inline-flex items-center gap-2 bg-secondary-foreground text-secondary px-6 py-3 rounded-xl text-base font-bold hover:opacity-90 transition-all">
          <Phone className="w-5 h-5" /> Llamar ahora
        </a>
      </div>
    </div>
  </section>
);

export default UrgencyBand;
