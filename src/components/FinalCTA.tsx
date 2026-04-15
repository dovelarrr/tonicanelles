import { MessageCircle } from "lucide-react";

const PHONE = "+34604934138";
const WA_URL = `https://wa.me/${PHONE.replace(/\+/g, "")}?text=Hola,%20necesito%20hablar%20con%20un%20técnico`;

const FinalCTA = () => (
  <section className="py-16 md:py-20 bg-surface-dark">
    <div className="container text-center">
      <h2 className="font-heading text-2xl md:text-4xl text-surface-dark-foreground mb-6">
        Habla ahora con un técnico de confianza en Lleida
      </h2>
      <a href={WA_URL} target="_blank" rel="noopener noreferrer"
        className="animate-pulse-whatsapp inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-2xl text-xl font-bold hover:brightness-110 transition-all">
        <MessageCircle className="w-7 h-7" />
        WhatsApp ahora
      </a>
    </div>
  </section>
);

export default FinalCTA;
