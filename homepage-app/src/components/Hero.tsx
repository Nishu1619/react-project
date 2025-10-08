import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

const slides = [
  {
    title: 'Beautiful, responsive homepage',
    subtitle: 'Crafted with React, Swiper, and Framer Motion',
    cta: 'Explore Features',
  },
  {
    title: 'Smooth animations',
    subtitle: 'Engage users with delightful motion',
    cta: 'See Animations',
  },
  {
    title: 'Touch-friendly sliders',
    subtitle: 'Optimized for mobile and desktop',
    cta: 'Try the Slider',
  },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          loop
          className="hero-swiper"
        >
          {slides.map((s, idx) => (
            <SwiperSlide key={idx}>
              <div className="hero-slide">
                <motion.h1
                  id="hero-title"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                  {s.title}
                </motion.h1>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
                >
                  {s.subtitle}
                </motion.p>
                <motion.div
                  initial={{ y: 10, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
                >
                  <a href="#features" className="btn-primary">{s.cta}</a>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
