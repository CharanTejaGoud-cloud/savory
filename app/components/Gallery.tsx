'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Gallery image data
const galleryImages = [
  { id: 1, src: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg', alt: 'Delicious Dish 1' },
  { id: 2, src: 'https://images.pexels.com/photos/776538/pexels-photo-776538.jpeg', alt: 'Restaurant Interior' },
  { id: 3, src: 'https://images.pexels.com/photos/2544829/pexels-photo-2544829.jpeg', alt: 'Chef at Work' },
  { id: 4, src: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg', alt: 'Food Plating' },
  { id: 5, src: 'https://images.pexels.com/photos/1449773/pexels-photo-1449773.jpeg', alt: 'Dining Area' },
  { id: 6, src: 'https://images.pexels.com/photos/1414234/pexels-photo-1414234.jpeg', alt: 'Dessert Presentation' },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="gallery" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Gallery</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A glimpse into our beautiful restaurant and culinary creations.
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="relative h-64 rounded-2xl overflow-hidden cursor-pointer group shadow-lg"
            >
              {/* Image */}
              <motion.img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-300"
              >
                <span className="text-white font-semibold text-lg tracking-wide">
                  {image.alt}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
