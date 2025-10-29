import { useRef } from 'react'
import { motion, useScroll, useTransform } from "framer-motion";
import { CARD_HEIGHT, GAP } from '../../constants';
import { cards } from './card-data';

function Card() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const stepCount = cards.length;
  const step = 1 / stepCount;

  return (
    <section ref={sectionRef} className="relative w-full min-h-[300vh] bg-gray-50">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="relative w-full max-w-[75rem] h-[60vh] sm:h-[65vh] lg:h-[75vh]">
          {cards.map((card, index) => {
            const stops = Array.from({ length: stepCount + 1 }, (_, k) => k * step);
            const outputs = stops.map((_, k) => {
              const movedSteps = Math.max(0, Math.min(k - index, stepCount - 1));
              return -movedSteps * (CARD_HEIGHT + GAP);
            });

            const y = useTransform(scrollYProgress, stops, outputs);
            let scale;
            if (index === 0) {
              scale = useTransform(scrollYProgress, [0, 1], [1, 1]);
            } else {
              const scaleStart = (index - 1) * step;
              const scaleEnd = index * step;
              scale = useTransform(
                scrollYProgress,
                [scaleStart, scaleEnd],
                [0.95, 1],
                { clamp: true }
              );
            }

            return (
              <motion.div
                key={index}
                style={{ y, scale, zIndex: stepCount - index }}
                transition={{ type: "tween", ease: [0.2, 0.8, 0.2, 1], duration: 0.35 }}
                className="absolute bg-white inset-0 shadow-md rounded-xl sm:rounded-2xl lg:rounded-[2.5rem] flex flex-col lg:flex-row justify-center lg:justify-around items-center p-5 pr-10"
              >
                <div className='rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 flex flex-col justify-center md:justify-between h-full w-full lg:w-[45%]'>
                  <h3 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[2.5rem] font-myfont text-[#12205a] font-bold mb-2 sm:mb-4 leading-tight lg:p-3'>{card.title}</h3>
                  <p className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-[1.25rem] opacity-50 text-[#12205a] tracking-tighter font-bold leading-relaxed lg:pb-5'>{card.subtitle}</p>
                </div>
                <div className='border rounded-xl sm:rounded-2xl lg:rounded-3xl bg-[#f4f4f4] h-[80%] sm:h-[70%] lg:h-[90%] w-full lg:w-[45%] flex justify-center items-center py-5 mt-4 lg:mt-7'>
                  <div className='border h-[92%] w-[92%] rounded-xl sm:rounded-2xl bg-white overflow-hidden py-5'>
                    <img
                      src={card.image}
                      alt={`Step ${index + 1}`}
                      className="w-full h-full object-contain md:object-cover object-center"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

export default Card
