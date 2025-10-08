import { motion } from 'framer-motion';

const items = [
  { title: 'Fast Setup', desc: 'Vite + React for instant dev experience.' },
  { title: 'Responsive', desc: 'Mobile-first layout with flexible grids.' },
  { title: 'Animated', desc: 'Framer Motion for smooth transitions.' },
  { title: 'Sliders', desc: 'Swiper for hero and testimonials.' },
];

export function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Powerful features
        </motion.h2>
        <div className="grid">
          {items.map((f, i) => (
            <motion.div
              className="card"
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
