import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Milk, 
  ChevronRight, 
  Menu, 
  X, 
  Award, 
  ShieldCheck, 
  Users, 
  ArrowRight,
  Droplets,
  Star,
  Globe
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ProductViewer3D } from '../components/ProductViewer3D';
import InteractiveSelector from '../components/InteractiveSelector';
import { 
  ContainerStagger, 
  ContainerAnimated, 
  GalleryGrid, 
  GalleryGridCell 
} from '../components/GalleryStagger';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a 
    href={href} 
    className="text-white/90 hover:text-white text-sm font-medium transition-colors relative group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-orange transition-all group-hover:w-full" />
  </a>
);

const UniverseCard = ({ title, description, icon: Icon, color, image }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col h-full"
  >
    <div className="h-48 relative overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
      <div className={cn("absolute inset-0 opacity-20", color)} />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl">
        <Icon className="w-6 h-6 text-primary" />
      </div>
    </div>
    <div className="p-8 flex flex-col flex-grow">
      <h3 className="font-display text-2xl font-bold text-primary-dark mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 flex-grow">{description}</p>
      <button className="flex items-center text-primary font-semibold hover:gap-2 transition-all">
        Découvrir <ChevronRight className="w-4 h-4 ml-1" />
      </button>
    </div>
  </motion.div>
);

const HomePage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [featuredProduct, setFeaturedProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Récupérer le produit mis en avant
    const fetchFeatured = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/v1/products/');
        const products = response.data;
        // On prend le dernier produit qui a is_featured = true
        const featured = products.filter((p: any) => p.is_featured).reverse()[0];
        setFeaturedProduct(featured);
      } catch (error) {
        console.error("Erreur lors du chargement du produit phare", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeatured();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-dairy-cream overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-primary-dark via-primary to-primary-light flex items-center pt-20 overflow-hidden">
        {/* Background Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute top-[15%] left-[10%] w-32 h-32 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute bottom-[20%] right-[15%] w-64 h-64 bg-white/5 rounded-full blur-3xl"
          />
          
          <motion.div animate={{ y: [0, -40, 0], x: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute top-[25%] left-[15%] opacity-40"><Droplets className="text-white w-8 h-8" /></motion.div>
          <motion.div animate={{ y: [0, 30, 0], x: [0, -15, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute bottom-[30%] right-[25%] opacity-30"><Droplets className="text-white w-12 h-12" /></motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse lg:grid lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 pt-8 lg:pt-0 w-full"
          >
            <h1 className="font-display text-4xl md:text-5xl lg:text-[4.5rem] font-black text-white leading-[1.1] mb-6 tracking-tight uppercase">
              {featuredProduct ? featuredProduct.name : "L'EXCELLENCE LAITIÈRE."}
            </h1>
            
            <p className="text-white/80 text-base md:text-xl font-light mb-8 max-w-md leading-relaxed">
              {featuredProduct ? featuredProduct.description : "YAB — L'inspiration au quotidien. Découvrez la force d'un leader tunisien ancré depuis 1980."}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12 lg:mb-0">
              <button className="bg-accent-orange text-white px-8 py-4 rounded-full text-base font-bold hover:bg-orange-600 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center">
                Découvrir
              </button>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 relative flex justify-center lg:justify-end w-full"
          >
            <div className="relative w-full max-w-2xl flex justify-center items-center">
              <AnimatePresence mode='wait'>
                <motion.div 
                  key={featuredProduct?.id || 'default'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full flex justify-center"
                >
                  {featuredProduct?.model_url ? (
                    <ProductViewer3D modelUrl={`http://localhost:8000${featuredProduct.model_url}`} />
                  ) : (
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative"
                    >
                        <img 
                        src={featuredProduct?.image_url ? `http://localhost:8000${featuredProduct.image_url}` : "https://images.unsplash.com/photo-1550583724-125581976703?w=800&h=800&fit=crop"} 
                        alt={featuredProduct?.name || "Produit YAB"} 
                        className={cn(
                            "max-h-[50vh] lg:max-h-[75vh] w-auto object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.4)]",
                            !featuredProduct && "rounded-full mix-blend-luminosity scale-110 lg:scale-125"
                        )}
                        style={!featuredProduct ? { maskImage: 'radial-gradient(circle, black 50%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 60%, transparent 100%)' } : {}}
                        />
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Figures */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { label: "Collabrateurs", value: "745", icon: Users },
            { label: "Création", value: "1980", icon: Globe },
            { label: "Part Marché Glaces", value: "60%", icon: Star },
            { label: "Certifications", value: "ISO 22000", icon: ShieldCheck },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-xl md:rounded-2xl flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
              </div>
              <div className="text-2xl md:text-4xl font-black text-primary-dark mb-1">{stat.value}</div>
              <div className="text-gray-400 font-bold uppercase text-[10px] md:text-xs tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEW Section: Staggered Gallery (White BG) */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <ContainerStagger>
            <div className="max-w-lg">
              <ContainerAnimated>
                <h2 className="text-4xl md:text-6xl font-black text-primary-dark mb-8 uppercase leading-tight tracking-tighter">
                  Une expertise <br/> <span className="text-yab-primary">sans compromis.</span>
                </h2>
              </ContainerAnimated>
              <ContainerAnimated transition={{ delay: 0.4 }}>
                <p className="text-gray-600 text-lg md:text-xl font-light mb-10 leading-relaxed">
                  Depuis plus de 40 ans, YAB s'engage à offrir le meilleur de la nature. Chaque produit est le fruit d'une sélection rigoureuse et d'un contrôle qualité permanent.
                </p>
              </ContainerAnimated>
              <ContainerAnimated transition={{ delay: 0.6 }}>
                <div className="flex flex-col gap-6">
                   <div className="flex items-start gap-4">
                      <div className="p-3 bg-yab-primary/10 rounded-2xl"><ShieldCheck className="text-yab-primary w-6 h-6" /></div>
                      <div>
                         <h4 className="font-bold text-primary-dark text-lg">Sécurité Alimentaire</h4>
                         <p className="text-gray-500">Traçabilité complète du champ à votre table.</p>
                      </div>
                   </div>
                   <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent-orange/10 rounded-2xl"><Globe className="text-accent-orange w-6 h-6" /></div>
                      <div>
                         <h4 className="font-bold text-primary-dark text-lg">Impact Local</h4>
                         <p className="text-gray-500">Soutien aux agriculteurs et à l'économie tunisienne.</p>
                      </div>
                   </div>
                </div>
              </ContainerAnimated>
            </div>
          </ContainerStagger>

          <GalleryGrid>
             <GalleryGridCell index={0}>
                <img src="/assets/bloc1/641574926_1367123835448791_1924018113121910815_n.jpg" className="w-full h-full object-cover" alt="Qualité YAB" />
             </GalleryGridCell>
             <GalleryGridCell index={1}>
                <img src="/assets/bloc1/652238602_1383674530460388_5126109970028323786_n.jpg" className="w-full h-full object-cover" alt="Savoir-faire" />
             </GalleryGridCell>
             <GalleryGridCell index={2}>
                <img src="/assets/bloc1/654416552_1385351163626058_4818888754804160316_n.jpg" className="w-full h-full object-cover" alt="Tradition" />
             </GalleryGridCell>
             <GalleryGridCell index={3}>
                <img src="/assets/bloc1/659752952_1393722059455635_6155934307350454229_n.jpg" className="w-full h-full object-cover" alt="Innovation" />
             </GalleryGridCell>
          </GalleryGrid>
        </div>
      </section>

      <section id="univers" className="py-24 bg-dairy-cream relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-6xl font-black text-primary-dark mb-6">Nos Univers Produits</h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
              Une gamme variée pour tous les moments de la journée.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <UniverseCard 
              title="Produits Frais" 
              description="Yaourts, laits fermentés et fromages frais élaborés avec le meilleur du lait tunisien." 
              icon={Milk} 
              color="bg-yab-primary" 
              image="/assets/yaourt-aromatise.webp" 
            />
            <UniverseCard 
              title="Desserts Plaisir" 
              description="Crèmes desserts et mousses onctueuses pour finir vos repas sur une note de douceur." 
              icon={Star} 
              color="bg-accent-orange" 
              image="/assets/yab_dessert.jpg" 
            />
            <UniverseCard 
              title="Crèmes Glacées" 
              description="Gourmandises glacées et sorbets rafraîchissants, leaders sur le marché tunisien." 
              icon={Star} 
              color="bg-yellow-500" 
              image="/assets/yab_creme_glacee.jpg" 
            />
            <UniverseCard 
              title="Lait UHT" 
              description="Le lait YAB longue conservation, source essentielle de calcium pour toute la famille." 
              icon={Milk} 
              color="bg-blue-600" 
              image="/assets/lait_hut.jpg" 
            />
          </div>
        </div>
      </section>

      {/* NEW: Interactive Selector Section */}
      <InteractiveSelector />
    </div>
  );
};

export default HomePage;
