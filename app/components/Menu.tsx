'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const menuItems = [
  {
    name: 'Truffle Pasta',
    description: 'Handmade pasta with black truffle, parmesan, and cream',
    price: '$32',
    category: 'Main Course',
    src: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Wagyu Steak',
    description: 'Premium A5 wagyu beef with seasonal vegetables',
    price: '$85',
    category: 'Main Course',
    src: 'https://images.pexels.com/photos/19998456/pexels-photo-19998456/free-photo-of-hands-holding-plate-of-meat-onion-and-broccoli.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    name: 'Lobster Thermidor',
    description: 'Fresh lobster in rich thermidor sauce',
    price: '$45',
    category: 'Main Course',
    src: 'https://images.pexels.com/photos/8352788/pexels-photo-8352788.jpeg',
  },
  {
    name: 'Seared Scallops',
    description: 'Fresh scallops with pea puree and pancetta',
    price: '$28',
    category: 'Appetizer',
    src: 'https://images.pexels.com/photos/5638522/pexels-photo-5638522.jpeg',
  },
  {
    name: 'Foie Gras',
    description: 'Pan-seared foie gras with fig compote',
    price: '$38',
    category: 'Appetizer',
    src: 'https://images.pexels.com/photos/6880221/pexels-photo-6880221.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee and mascarpone',
    price: '$14',
    category: 'Dessert',
    src: 'https://images.pexels.com/photos/33522496/pexels-photo-33522496.jpeg',
  },
];

export default function Menu() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="menu"
      ref={ref}
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Menu</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our carefully crafted dishes, each prepared with passion
            and the finest ingredients.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
            >
              <div
                className="h-48 rounded-xl mb-4 overflow-hidden relative"
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                <span className="text-orange-600 font-bold text-xl">
                  {item.price}
                </span>
              </div>
              <p className="text-gray-600 mb-3 text-sm">{item.description}</p>
              <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-medium">
                {item.category}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-orange-600 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-orange-700 transition-colors"
          >
            View Full Menu
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
