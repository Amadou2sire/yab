import React, { useState, useEffect } from 'react';
import { Milk, Star, Award, ShieldCheck, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const InteractiveSelector = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);
  
  const options = [
    {
      title: "Produits Frais",
      description: "Le meilleur du lait tunisien",
      image: "/assets/670884375_1408294581331716_6602206868146259629_n.jpg",
      icon: <Milk size={24} className="text-white" />
    },
    {
      title: "Excellence",
      description: "Qualité certifiée ISO 22000",
      image: "/assets/668571468_1402563778571463_4149968434692048311_n.jpg",
      icon: <Award size={24} className="text-white" />
    },
    {
      title: "Héritage",
      description: "Depuis 1980 en Tunisie",
      image: "/assets/678618438_1415860340575140_4081850263570618316_n.jpg",
      icon: <Globe size={24} className="text-white" />
    },
    {
      title: "Innovation",
      description: "Technologie de pointe",
      image: "/assets/671720222_1410870411074133_8821327617171996631_n.jpg",
      icon: <Star size={24} className="text-white" />
    },
    {
      title: "Sécurité",
      description: "Contrôles rigoureux",
      image: "/assets/659047247_1393727419455099_2412078921959502_n.jpg",
      icon: <ShieldCheck size={24} className="text-white" />
    }
  ];

  const handleOptionClick = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    const timers: any[] = [];
    
    options.forEach((_, i) => {
      const timer = setTimeout(() => {
        setAnimatedOptions(prev => [...prev, i]);
      }, 180 * i);
      timers.push(timer);
    });
    
    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  return (
    <section className="py-24 bg-primary-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight"
          >
            L'Univers YAB
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Explorez notre savoir-faire à travers une expérience interactive unique.
          </motion.p>
        </div>

        {/* Options Container */}
        <div className="flex w-full h-[600px] items-stretch overflow-hidden relative rounded-[2rem] shadow-2xl border border-white/10">
          {options.map((option, index) => (
            <div
              key={index}
              className={`
                relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-in-out
                ${activeIndex === index ? 'flex-[7_1_0%]' : 'flex-[1_1_0%]'}
              `}
              style={{
                backgroundImage: `url('${option.image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: animatedOptions.includes(index) ? 1 : 0,
                transform: animatedOptions.includes(index) ? 'translateX(0)' : 'translateX(-60px)',
                cursor: 'pointer',
                zIndex: activeIndex === index ? 10 : 1,
              }}
              onClick={() => handleOptionClick(index)}
            >
              {/* Shadow effect */}
              <div 
                className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-700 ${activeIndex === index ? 'opacity-100' : 'opacity-40'}`}
              ></div>
              
              {/* Label with icon and info */}
              <div className="absolute left-0 right-0 bottom-8 flex items-center justify-start h-16 pointer-events-none px-6 gap-4 w-full z-20">
                <div className="min-w-[56px] h-[56px] flex items-center justify-center rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg transition-transform duration-300">
                  {option.icon}
                </div>
                <div className="text-white overflow-hidden">
                  <div 
                    className="font-black text-xl md:text-2xl uppercase tracking-tighter transition-all duration-700 ease-in-out"
                    style={{
                      opacity: activeIndex === index ? 1 : 0,
                      transform: activeIndex === index ? 'translateX(0)' : 'translateX(50px)'
                    }}
                  >
                    {option.title}
                  </div>
                  <div 
                    className="text-white/70 text-sm md:text-base font-medium transition-all duration-700 ease-in-out truncate"
                    style={{
                      opacity: activeIndex === index ? 1 : 0,
                      transform: activeIndex === index ? 'translateX(0)' : 'translateX(50px)'
                    }}
                  >
                    {option.description}
                  </div>
                </div>
              </div>

              {/* Active Border Overlay */}
              {activeIndex === index && (
                <div className="absolute inset-0 border-4 border-white/20 rounded-[2rem] pointer-events-none"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveSelector;
