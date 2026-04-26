import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Milk, 
  Star, 
  ChevronRight, 
  ArrowLeft,
  Info,
  Package,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ProductViewer3D } from '../components/ProductViewer3D';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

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
      <Link to={`/universe/${title.toLowerCase().replace(' ', '-')}`} className="flex items-center text-primary font-semibold hover:gap-2 transition-all">
        Découvrir <ChevronRight className="w-4 h-4 ml-1" />
      </Link>
    </div>
  </motion.div>
);

const UniversePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [featuredProduct, setFeaturedProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/v1/products/');
        const allProducts = response.data;
        
        // Simuler le filtrage par univers (en attendant que le backend supporte le filtrage réel)
        // Pour "frais", on prend les produits dont le nom contient "Yaourt" ou "Lait"
        // Map the URL slug to the actual product category stored in DB
        const categoryMap: Record<string, string> = {
          'produits-frais': 'Frais',
          'desserts-plaisir': 'Desserts',
          'crèmes-glacées': 'Glaces',
          'lait-uht': 'UHT',
        };
        const cat = (categoryMap[id] || id).toLowerCase();
        let filtered = allProducts.filter((p: any) => p.category && p.category.toLowerCase() === cat);


        setProducts(filtered);
        
        if (filtered.length > 0) {
            setFeaturedProduct(filtered[0]);
            setSelectedProduct(filtered[0]);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des produits", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleProductSelect = (product: any) => {
    setSelectedProduct(product);
    // Scroll smoothly to 3D section on mobile
    if (window.innerWidth < 1024) {
        document.getElementById('product-3d-view')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-dairy-cream">
      
      {/* 1. Hero Banner */}
      <section className="relative h-[60vh] min-h-[500px] bg-primary overflow-hidden flex items-center pt-20">
        <div className="absolute inset-0 opacity-20">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link to="/" className="inline-flex items-center text-white/70 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Retour à l'accueil
            </Link>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-tight mb-6">
               Univers <br/> <span className="text-accent-orange">{id}</span>
            </h1>
            <p className="text-white/80 text-xl max-w-xl font-light leading-relaxed">
              Le meilleur du terroir tunisien réinventé chaque jour pour vous offrir fraîcheur, santé et plaisir.
            </p>
          </motion.div>

          {featuredProduct && (
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="hidden lg:flex justify-end"
            >
               <div className="relative group">
                  <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full scale-150"></div>
                  <img 
                    src={`http://localhost:8000${featuredProduct.image_url}`} 
                    alt={featuredProduct.name}
                    className="h-96 w-auto object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.4)] relative z-10 transform group-hover:rotate-6 transition-transform duration-500"
                  />
               </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* 2. Interactive Products Block */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Column: Product List */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center justify-between border-b border-gray-200 pb-6">
               <h2 className="text-3xl font-black text-primary-dark uppercase">Nos Produits</h2>
               <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-bold">
                 {products.length} Variétés
               </span>
            </div>

            <div className="grid grid-cols-1 gap-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ x: 10 }}
                  onClick={() => handleProductSelect(product)}
                  className={cn(
                    "flex items-center gap-6 p-4 rounded-3xl cursor-pointer transition-all duration-300 border-2",
                    selectedProduct?.id === product.id 
                      ? "bg-white border-primary shadow-xl" 
                      : "bg-white/50 border-transparent hover:bg-white hover:shadow-lg"
                  )}
                >
                  <div className="w-24 h-24 bg-dairy-cream rounded-2xl flex items-center justify-center p-2">
                    <img 
                      src={`http://localhost:8000${product.image_url}`} 
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className={cn(
                        "text-lg font-bold transition-colors",
                        selectedProduct?.id === product.id ? "text-primary" : "text-primary-dark"
                    )}>
                      {product.name}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-1">{product.short_desc}</p>
                    <div className="flex items-center gap-2 mt-2">
                       <span className="text-xs font-black uppercase text-gray-400">{product.weight_volume || 'Format Familial'}</span>
                       {product.is_award_winner === 1 && (
                         <span className="flex items-center text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-bold">
                           <Star className="w-2 h-2 mr-1 fill-current" /> Élu de l'année
                         </span>
                       )}
                    </div>
                  </div>
                  <ChevronRight className={cn(
                    "w-6 h-6 transition-transform",
                    selectedProduct?.id === product.id ? "text-primary translate-x-1" : "text-gray-300"
                  )} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: 3D Preview */}
          <div id="product-3d-view" className="lg:col-span-7">
            <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden sticky top-32">
               <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-primary-dark text-white">
                  <div>
                    {/* <span className="text-accent-orange text-xs font-black uppercase tracking-widest mb-1 block">Aperçu 3D Interactif</span> */}
                    <h3 className="text-2xl font-bold">{selectedProduct?.name || 'Sélectionnez un produit'}</h3>
                  </div>
                  <div className="flex gap-2">
                     <div className="w-3 h-3 rounded-full bg-red-500"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                     <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
               </div>
               
               <div className="relative aspect-square lg:aspect-video bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-dairy-cream to-white">
                  {selectedProduct?.model_url ? (
                    <ProductViewer3D modelUrl={`http://localhost:8000${selectedProduct.model_url}`} />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                       <img 
                         src={selectedProduct?.image_url ? `http://localhost:8000${selectedProduct.image_url}` : "https://via.placeholder.com/800"} 
                         alt={selectedProduct?.name}
                         className="max-h-[80%] w-auto object-contain drop-shadow-2xl animate-float"
                       />
                       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md text-white px-6 py-2 rounded-full text-sm font-medium flex items-center">
                          <Info className="w-4 h-4 mr-2 text-accent-orange" /> Pas de modèle 3D disponible
                       </div>
                    </div>
                  )}
               </div>

               <div className="p-10 grid md:grid-cols-2 gap-8 bg-white">
                  <div className="space-y-4">
                     <h4 className="text-primary-dark font-black uppercase text-sm tracking-widest flex items-center">
                        <Package className="w-4 h-4 mr-2 text-primary" /> Caractéristiques
                     </h4>
                     <ul className="space-y-3">
                        <li className="flex items-center text-gray-600 text-sm">
                           <CheckCircle2 className="w-4 h-4 mr-3 text-green-500" /> Sans conservateurs
                        </li>
                        <li className="flex items-center text-gray-600 text-sm">
                           <CheckCircle2 className="w-4 h-4 mr-3 text-green-500" /> Source de calcium
                        </li>
                        <li className="flex items-center text-gray-600 text-sm">
                           <CheckCircle2 className="w-4 h-4 mr-3 text-green-500" /> Lait 100% Tunisien
                        </li>
                     </ul>
                  </div>
                  <div className="space-y-4">
                     <h4 className="text-primary-dark font-black uppercase text-sm tracking-widest flex items-center">
                        <Star className="w-4 h-4 mr-2 text-primary" /> Engagement YAB
                     </h4>
                     <p className="text-gray-500 text-sm leading-relaxed">
                        Chaque {selectedProduct?.name} est préparé selon les normes ISO 22000 pour garantir une sécurité alimentaire totale.
                     </p>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Nos Univers Section (Reused from Home) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-6xl font-black text-primary-dark mb-6">Explorez nos autres univers</h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
              Découvrez la diversité et la qualité de la gamme GIPA à travers ses marques emblématiques.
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

    </div>
  );
};

export default UniversePage;
