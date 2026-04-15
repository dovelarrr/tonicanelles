import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  { name: "Wioletta Rak", time: "Hace 3 meses", text: "Tenia problema con caldera. Venir un tecnico con nombre Jordi.Estaba muy amable,me explico que problema tiene caldera.Arreglado rapido y bien. Muy Professional. Siempre quiero tener asi tecnicos,como va pasar algo. Gracias Jordi." },
  { name: "Jordi Godoy", time: "Hace 6 meses", text: "Averia de la caldera un sábado, llamo el lunes servicio técnico i me dicen que ya me llamarán para concertar cita, aún sigo esperando que llamen, busque por Google y encontré Toni Canelles con las mas altas reseñas, lo llame esa mañana del lunes y sobre las 15:15 del mismo día ya tenía el técnico en casa y la caldera reparada sin hacer un gasto excesivo ni cambiar piezas, todo excelente trato con Toni, rapidez y eficacia, y el técnico que vino un excelente profesional. Recomendado 100x100" },
  { name: "FAM", time: "Hace 2 años", text: "Espectacularmente profesionales. A veces cuesta encontrar gente tan agradable, empática con el cliente y que disfruta con su trabajo. No van a intentar cambiarte piezas sin ton ni son cuando vayan a revisarte la caldera, ni tampoco intentar cambiarla por una nueva aunque la tuya sea muy antigua. Su preferencia siempre es repararla si es posible." },
  { name: "elisa rs", time: "Hace 2 años", text: "Teníamos un problema con la caldera... decidimos llamar a Toni. Fué muy honesto, nos la arregló y después de tres meses aun funciona. Gran profesional, sincero, amable y responsable. Recomiendo 100%" },
  { name: "Marisa Orba", time: "Hace 2 años", text: "Se me estropeó el calentador de gas y en menos de una hora estaba arreglado. Sin duda repetiré." },
  { name: "Francisco Javier Valdivia Cruz", time: "Hace 1 año", text: "Me solucionaron en 2 días lo que otros no solucionaron en 15. Es la mejor empresa en calderas en Lleida hoy por hoy." },
];

const Stars = () => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
  </div>
);

const Reviews = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const prev = () => { setDirection(-1); setCurrent(c => (c - 1 + reviews.length) % reviews.length); };
  const next = () => { setDirection(1); setCurrent(c => (c + 1) % reviews.length); };

  const r = reviews[current];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -200 : 200, opacity: 0 }),
  };

  return (
    <section className="py-16 md:py-20 bg-background" id="resenas">
      <div className="container">
        <motion.h2 className="font-heading text-2xl md:text-4xl text-center mb-3"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Lo que dicen nuestros clientes
        </motion.h2>
        <p className="text-center text-muted-foreground mb-10 font-body">Reseñas reales de Google</p>

        <div className="relative max-w-2xl mx-auto">
          <button onClick={prev} aria-label="Reseña anterior"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-12 z-10 w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary/10 transition-colors">
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button onClick={next} aria-label="Siguiente reseña"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-12 z-10 w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary/10 transition-colors">
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          <div className="overflow-hidden min-h-[220px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="bg-card border border-border rounded-xl p-6 shadow-sm w-full"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center font-heading text-primary text-base">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.time}</p>
                  </div>
                </div>
                <Stars />
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed font-body">{r.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-5">
            {reviews.map((_, i) => (
              <button key={i} onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? "bg-primary scale-125" : "bg-border"}`}
                aria-label={`Ir a reseña ${i + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
