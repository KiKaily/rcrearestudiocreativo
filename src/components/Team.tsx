
import { motion } from "framer-motion";

/* 
 * ORIGINAL TEAM SECTION - SAVED FOR FUTURE UPDATE
 * 
 * const team = [
 *   {
 *     name: "Cristina Casas",
 *     role: "diseñadora gráfica y desarrolladora web",
 *     image: "./cris.webp",
 *     description: "Con más de 10 años de experiencia en diseño y dirección creativa, Cristina lidera nuestro equipo de diseño gráfico con profesionalismo, pasión y una visión innovadora. Su enfoque único combina estrategia y creatividad, especializándose en la conexión con la esencia de la marca.",
 *     social: {
 *       linkedin: "https://www.linkedin.com/in/cristinacasasdesign/",
 *       behance: "https://www.behance.net/cristinacasasdesign?locale=es_ES",
 *       pinterest: "https://es.pinterest.com/cristinacasas/"
 *     }
 *   },
 *   {
 *     name: "Noel Cresencio",
 *     role: "creativo, comunicador, todo en foto, video y audio",
 *     image: "./noel.webp",
 *     description: "Responsable de comunicación, web, foto, video y redes sociales. Formado en foto, video e interpretación, así como en educación viva, terapeuta psico-corporal y comunicación consciente. Muy autodidacta y multidisciplinar. Solucionador de problemas. Prompt engineer de IA. Curioso por naturaleza, de acción eficiente y pensamiento innovador. Apasionado sobre cómo funciona el mundo y las relaciones humanas. Pregúntale sobre cualquier cosa y te podrá decir algo interesante al respecto.",
 *     social: {
 *       youtube: "https://www.youtube.com/@narunaru.podcast",
 *       instagram: "https://www.instagram.com/noelcrefoto/"
 *     }
 *   },
 * ];
 */

export const Team = () => {
  return (
    <section id="team" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-4xl font-bold text-center text-white mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          nosotros
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-white opacity-90 text-lg leading-relaxed">
            Somos un equipo de dos, formado por una diseñadora gráfica, artista, astróloga y terapeuta de IPC (integración psico-corporal), y un fotógrafo videógrafo, editor de video, creador de webs, terapeuta de IPC y acompañante infantil.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
