import { Phone } from "lucide-react";
import logo from "@/assets/logo.webp";

const Footer = () => (
  <footer className="py-8 bg-foreground text-background/70">
    <div className="container flex flex-col items-center gap-4 text-center">
      <img src={logo} alt="Calderes Multimarca Toni Canelles" className="h-14 md:h-16 w-auto" />
      <p className="font-body text-sm">Calderes Multimarca Toni Canelles · Lleida</p>
      <a href="tel:+34604934138" className="inline-flex items-center gap-1.5 text-sm hover:text-background transition-colors">
        <Phone className="w-4 h-4" /> +34 604 934 138
      </a>
      <p className="text-xs text-background/40">© 2026 Todos los derechos reservados</p>
    </div>
  </footer>
);

export default Footer;
