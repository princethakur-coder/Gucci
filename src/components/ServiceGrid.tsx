import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HeadphonesIcon, 
  Sparkles, 
  Calendar, 
  Store,
  ArrowRight 
} from 'lucide-react';

const ServiceGrid = () => {
  const services = [
    {
      icon: HeadphonesIcon,
      title: 'Client Services',
      description: 'Dedicated support for all your needs, from styling advice to order assistance.',
      href: '/services',
      color: 'bg-oxblood',
    },
    {
      icon: Sparkles,
      title: 'Personalization',
      description: 'Make it yours with monogram embossing on select leather pieces.',
      href: '/personalization',
      color: 'bg-merlot',
    },
    {
      icon: Calendar,
      title: 'Book an Appointment',
      description: 'Enjoy priority access at your chosen boutique with personal styling.',
      href: '/appointments',
      color: 'bg-charcoal',
    },
    {
      icon: Store,
      title: 'Collect In Store',
      description: 'Order online and collect from your preferred boutique at your convenience.',
      href: '/stores',
      color: 'bg-warm-gray',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group"
          >
            <Link to={service.href}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-warm-gray/10"
              >
                <div className={`${service.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
                
                <h3 className="font-heading text-2xl font-medium text-charcoal mb-4 group-hover:text-oxblood transition-colors">
                  {service.title}
                </h3>
                
                <p className="font-body text-warm-gray mb-8 leading-relaxed text-lg">
                  {service.description}
                </p>
                
                <motion.div
                  className="flex items-center text-charcoal group-hover:text-oxblood transition-colors"
                  whileHover={{ x: 8 }}
                >
                  <span className="font-body font-medium mr-3 text-lg">Learn More</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ServiceGrid;