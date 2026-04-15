import { Phone, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.webp";

const PHONE = "+34604934138";
const WA_URL = `https://wa.me/${PHONE.replace(/\+/g, "")}?text=Hola,%20necesito%20información`;

const StickyHeader = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-b border-border shadow-sm">
    <div className="container flex items-center justify-between h-16 md:h-20 gap-2">
      <img src={logo} alt="Calderes Multimarca Toni Canelles" className="h-12 md:h-14 w-auto" />
      <span className="hidden md:block text-xs font-body text-muted-foreground font-medium">Respuesta rápida en el día</span>
      <div className="flex items-center gap-2">
        <a href={`tel:${PHONE}`} className="flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-secondary transition-colors">
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">604 934 138</span>
        </a>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg text-sm font-bold hover:brightness-110 transition-all">
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
    </div>
  </header>
);

export default StickyHeader;
