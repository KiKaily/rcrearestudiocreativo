
import { motion } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";


type VideoItem = {
  id: string;
  title: string;
  description: string;
  embedUrl: string;
  videoSrc?: string;
  isHorizontal?: boolean;
  isShortForm?: boolean;
};

const videoItems: VideoItem[] = [
  {
    id: "h1",
    title: "video tutorial juego de mesa",
    description: "guión, set, grabación, dirección de actor, iluminación, sonido y edición y montaje de audio/video",
    embedUrl: "https://www.youtube.com/embed/vu-06WAeeL8?start=83",
    isHorizontal: true,
  },
  {
    id: "s1",
    title: "Short A1",
    description: "Video corto disponible",
    embedUrl: "https://www.youtube.com/embed/h3E9kwEdiGc",
    isShortForm: true,
  },
  {
    id: "s2",
    title: "Short A2",
    description: "Video corto disponible",
    embedUrl: "https://www.youtube.com/embed/NCs86wFyENQ",
    isShortForm: true,
  },
  {
    id: "s3",
    title: "Short A3",
    description: "Video corto disponible",
    embedUrl: "https://www.youtube.com/embed/h1aBYZ9M2fA",
    isShortForm: true,
  },
  {
    id: "h2",
    title: "video tutorial juego de mesa 2",
    description: "guión, grabación, dirección de actor, iluminación, sonido y edición y montaje de audio/video",
    embedUrl: "https://www.youtube.com/embed/fOll3xuqTXY?si=-V71NQrSNedqjbY6",
    isHorizontal: true,
  },
  {
    id: "v1",
    title: "10 Anys d'arts amb caliu",
    description: "Reel resumen de evento",
    embedUrl: "https://www.youtube.com/embed/NBMx4Dhvul0",
    isShortForm: true,
  },
  {
    id: "v2",
    title: "Video Portfolio",
    description: "Una selección de clips grabados para otros trabajos",
    embedUrl: "https://www.youtube.com/embed/zhMRi2sR3ls",
    isShortForm: true,
  },
  {
    id: "v3",
    title: "Testimonio de Débora",
    description: "Reel de promoción de la formación Savia, de El Roure",
    embedUrl: "https://www.youtube.com/embed/iuIxJHecfV8",
    isShortForm: true,
  },
];

export const VideoPortfolio = () => {
  // split into two groups (each: horizontal + 3 shorts)
  const group1 = videoItems.slice(0, 4);
  const group2 = videoItems.slice(4, 8);
  const firstHorizontal = group1[0];
  const firstShorts = group1.slice(1);
  const secondHorizontal = group2[0];
  const secondShorts = group2.slice(1);

  return (
    <section id="video" className="py-24 px-4 relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div 
        className="absolute top-[20%] left-[10%] w-16 h-64 bg-white/10 rounded-full blur-xl"
        animate={{ 
          x: [0, 20, 0],
          rotate: [0, 10, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-[30%] right-[5%] w-32 h-32 bg-white/5 rounded-full blur-2xl"
        animate={{ 
          y: [0, -30, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="max-w-6xl mx-auto relative">
        <h2 className="text-4xl font-bold text-center mb-6 text-white">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            video
          </motion.span>
        </h2>
        
        <motion.p 
          className="text-white/80 text-center mb-16 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          
        </motion.p>

        <div className="relative">
          {/* Desktop View: horizontal video first, then three short-form placeholders */}
          <div className="hidden md:block">
            {/* First horizontal + its 3 shorts */}
            {firstHorizontal && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-full max-w-4xl mx-auto mb-16"
              >
                <div className="relative overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
                  <AspectRatio ratio={16/9} className="bg-black">
                    {firstHorizontal.embedUrl ? (
                      <iframe 
                        src={firstHorizontal.embedUrl}
                        title={firstHorizontal.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white">Horizontal video (próximamente)</div>
                    )}
                  </AspectRatio>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-xl font-bold text-white">{firstHorizontal.title}</h3>
                    <p className="text-white/70 text-sm">{firstHorizontal.description}</p>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {firstShorts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.15 }}
                  className="relative"
                >
                  <div className="relative overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm border border-white/10 min-h-[320px]">
                    <AspectRatio ratio={9/16} className="bg-black">
                      {item.videoSrc ? (
                        <video
                          src={item.videoSrc}
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                      ) : item.embedUrl ? (
                        <iframe 
                          src={item.embedUrl}
                          title={item.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">Short (próximamente)</div>
                      )}
                    </AspectRatio>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-white/70 text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Second horizontal + its 3 shorts (original content) */}
            {secondHorizontal && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="w-full max-w-4xl mx-auto mb-16"
              >
                <div className="relative overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
                  <AspectRatio ratio={16/9} className="bg-black">
                    {secondHorizontal.videoSrc ? (
                      <video
                        src={secondHorizontal.videoSrc}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <iframe 
                        src={secondHorizontal.embedUrl}
                        title={secondHorizontal.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                        loading="lazy"
                      />
                    )}
                  </AspectRatio>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-xl font-bold text-white">{secondHorizontal.title}</h3>
                    <p className="text-white/70 text-sm">{secondHorizontal.description}</p>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {secondShorts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.15 }}
                  className="relative"
                >
                  <div className="relative overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm border border-white/10 min-h-[320px]">
                    <AspectRatio ratio={9/16} className="bg-black">
                      {item.videoSrc ? (
                        <video
                          src={item.videoSrc}
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                      ) : item.embedUrl ? (
                        <iframe 
                          src={item.embedUrl}
                          title={item.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">Short (próximamente)</div>
                      )}
                    </AspectRatio>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-white/70 text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile View: horizontal video first, then short-form placeholders */}
          <div className="md:hidden space-y-8">
            {/* Mobile: only first horizontal and its three shorts */}
            {firstHorizontal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full max-w-xs mx-auto"
              >
                <div className="relative overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm border border-white/10">
                  <AspectRatio ratio={16/9} className="bg-black">
                    {firstHorizontal.embedUrl ? (
                      <iframe 
                        src={firstHorizontal.embedUrl}
                        title={firstHorizontal.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white">Horizontal video (próximamente)</div>
                    )}
                  </AspectRatio>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-xl font-bold text-white">{firstHorizontal.title}</h3>
                    <p className="text-white/70 text-sm">{firstHorizontal.description}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {firstShorts.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full max-w-xs mx-auto"
              >
                <div className="relative overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm border border-white/10 min-h-[280px]">
                  <AspectRatio ratio={9/16} className="bg-black">
                    {item.videoSrc ? (
                      <video
                        src={item.videoSrc}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                    ) : item.embedUrl ? (
                      <iframe 
                        src={item.embedUrl}
                        title={item.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white">Short (próximamente)</div>
                    )}
                  </AspectRatio>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-white/70 text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        
      </div>
    </section>
  );
};
