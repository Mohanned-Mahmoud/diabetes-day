'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

const slides = [
  { file: '01.jpg', alt: 'عيد النظر بالسمنة — تواصل مع طبيبك وارجع لحياتك من جديد' },
  { file: '02.jpg', alt: 'السمنة مرض مزمن متعدد الأسباب، ومنها الغذاء والنشاط البدني والوراثة وبعض الحالات والأدوية' },
  { file: '03.jpg', alt: 'التقييم الطبي للسمنة باستخدام مؤشر كتلة الجسم ومحيط الخصر' },
  { file: '04.jpg', alt: 'الحمية والرياضة هما الأساس، وإجراء الفحوصات مبكراً لدى طبيب مختص' },
];

function StorySlide({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (value) => {
    const end = (index + 1) / slides.length;
    if (index === slides.length - 1) return 1;
    return Math.max(0, Math.min(1, (end - value) / 0.06));
  });

  return (
    <motion.img
      src={`/images/awareness/${slides[index].file}`}
      alt={slides[index].alt}
      width={1320}
      height={1334}
      draggable={false}
      style={{ opacity, zIndex: slides.length - index }}
      className="absolute inset-0 h-full w-full object-contain"
    />
  );
}

export default function AwarenessStory() {
  const section = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      ref={section}
      aria-label="التوعية بالسمنة"
      className={`relative mt-12 sm:mt-16 ${reducedMotion ? 'px-4' : 'h-[400svh]'}`}
    >
      {reducedMotion ? (
        <div className="mx-auto grid max-w-2xl gap-6">
          {slides.map((slide) => (
            <img key={slide.file} src={`/images/awareness/${slide.file}`} alt={slide.alt} width={1320} height={1334} className="h-auto w-full rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="sticky top-0 flex h-[100svh] items-center justify-center px-4 pb-6 pt-28 sm:pb-8 sm:pt-32">
          <div className="relative h-full w-full max-w-3xl">
            {slides.map((slide, index) => (
              <StorySlide key={slide.file} index={index} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
