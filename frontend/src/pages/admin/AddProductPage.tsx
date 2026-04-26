import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  Upload, 
  Box, 
  Image as ImageIcon, 
  ChevronLeft, 
  Save, 
  CheckCircle2,
  LayoutDashboard,
  Layers,
  FileText,
  Users,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const AddProductPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [glbFile, setGlbFile] = useState<File | null>(null);
  const [isProductsOpen, setIsProductsOpen] = useState(true);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    is_featured: false,
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGlbChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setGlbFile(file);
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { 
      name: 'Produits', 
      icon: Package, 
      path: '/admin/products',
      children: [
        { name: 'Liste des produits', path: '/admin/products' },
        { name: 'Ajouter un produit', path: '/admin/products/add' },
      ]
    },
    { name: 'Univers', icon: Layers, path: '#' },
    { name: 'Pages CMS', icon: FileText, path: '#' },
    { name: 'Médiathèque', icon: ImageIcon, path: '#' },
    { name: 'Paramètres', icon: Users, path: '#' },
  ];

  const categories = [
    { id: 'frais', name: 'Produits Frais' },
    { id: 'desserts', name: 'Desserts Plaisir' },
    { id: 'glaces', name: 'Crèmes Glacées' },
    { id: 'uht', name: 'Lait UHT' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const slug = formData.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    // Utilisation de FormData pour le Multipart
    const data = new FormData();
    data.append('name', formData.name);
    data.append('slug', slug);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('is_featured', String(formData.is_featured));
    
    if (imageFile) {
      data.append('image', imageFile);
    }
    
    if (glbFile) {
      data.append('model_3d', glbFile);
    }

    try {
      await axios.post('http://localhost:8000/api/v1/products/', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setIsSuccess(true);
      setTimeout(() => navigate('/admin/products'), 2000);
    } catch (error) {
      console.error("Erreur lors de la création du produit", error);
      alert("Une erreur est survenue lors de la création du produit.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('yab_admin_token');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Sidebar */}
      <aside className="w-72 bg-[#0F172A] text-white hidden lg:flex flex-col shadow-2xl sticky top-0 h-screen overflow-y-auto scrollbar-hide">
        <div className="p-8 border-b border-white/5">
          <h1 className="text-2xl font-display font-black tracking-tighter flex items-center gap-2">
            YAB<span className="text-yab-primary">.</span> <span className="text-gray-400 font-light text-sm uppercase tracking-[0.3em] ml-2">Admin</span>
          </h1>
        </div>
        
        <nav className="flex-grow p-6 space-y-2">
          {menuItems.map((item) => {
            const hasChildren = item.children && item.children.length > 0;
            const isAnyChildActive = hasChildren && item.children.some(child => location.pathname === child.path);
            const isActive = location.pathname === item.path || isAnyChildActive;

            return (
              <div key={item.name} className="space-y-1">
                <button
                  onClick={() => {
                    if (hasChildren) {
                      setIsProductsOpen(!isProductsOpen);
                    } else if (item.path !== '#') {
                      navigate(item.path);
                    }
                  }}
                  className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 group ${
                    isActive && !hasChildren
                      ? 'bg-yab-primary text-white shadow-lg shadow-blue-600/20' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon size={22} className={`${isActive ? 'text-yab-primary' : 'text-gray-500 group-hover:text-yab-primary'} transition-colors`} />
                  <span className="flex-grow text-left">{item.name}</span>
                  {hasChildren && (
                    <motion.div
                      animate={{ rotate: isProductsOpen ? 180 : 0 }}
                      className="text-gray-600"
                    >
                      <ChevronDown size={16} />
                    </motion.div>
                  )}
                </button>

                {/* Submenu */}
                <AnimatePresence>
                  {hasChildren && isProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-11 space-y-1"
                    >
                      {item.children.map((child) => {
                        const isChildActive = location.pathname === child.path;
                        return (
                          <button
                            key={child.name}
                            onClick={() => navigate(child.path)}
                            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                              isChildActive ? 'text-white bg-white/10' : 'text-gray-500 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            {child.name}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button onClick={handleLogout} className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all">
            <LogOut size={22} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-gray-800">Nouveau Produit</h2>
          </div>
          <div className="flex gap-3">
            <button 
              type="button"
              onClick={() => navigate('/admin/products')}
              className="px-6 py-2.5 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-100 transition-all"
            >
              Annuler
            </button>
            <button 
              form="add-product-form"
              disabled={isSubmitting}
              className="px-8 py-2.5 rounded-xl bg-[#0066FF] text-white text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Publication...' : <><Save size={18} className="text-white" /> Publier</>}
            </button>
          </div>
        </header>

        <div className="p-8 max-w-5xl">
          {isSuccess ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6"><CheckCircle2 size={40} /></div>
              <h3 className="text-2xl font-black text-gray-900 mb-2">Produit ajouté avec succès !</h3>
              <p className="text-gray-500">Redirection vers la liste des produits...</p>
            </motion.div>
          ) : (
            <form id="add-product-form" onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Main Info */}
              <div className="lg:col-span-2 space-y-8">
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2 border-b border-gray-50 pb-4">
                    <Package className="text-yab-primary" size={20} /> Contenu du produit
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Nom de l'article</label>
                      <input 
                        type="text" required placeholder="ex: Yaourt Nature 125g"
                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yab-primary transition-all text-gray-800 font-medium"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Description</label>
                      <textarea 
                        rows={6} placeholder="Détails du produit..."
                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yab-primary transition-all text-gray-800 font-medium resize-none"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column - Category & Uploads */}
              <div className="space-y-8">
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                  <h3 className="font-bold text-gray-800 border-b border-gray-50 pb-4">Classification</h3>
                  <div className="space-y-4">
                    <select 
                      required className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yab-primary transition-all text-gray-800 font-bold"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      <option value="">Choisir un univers</option>
                      {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </select>

                    <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-all border-2 border-transparent has-[:checked]:border-yab-primary/20 has-[:checked]:bg-yab-primary/5">
                      <input 
                        type="checkbox"
                        className="w-5 h-5 rounded-md border-gray-300 text-yab-primary focus:ring-yab-primary transition-all cursor-pointer"
                        checked={formData.is_featured}
                        onChange={(e) => setFormData({...formData, is_featured: e.target.checked})}
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-700">Mettre en avant</span>
                        <span className="text-[10px] text-gray-400 font-medium">Afficher comme produit phare (Home)</span>
                      </div>
                    </label>
                  </div>
                </section>

                <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                  <h3 className="font-bold text-gray-800 border-b border-gray-50 pb-4">Médias & 3D</h3>
                  <div className="space-y-4">
                    {/* Image Upload */}
                    <div className="relative group overflow-hidden">
                      <input 
                        type="file" 
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        onChange={handleImageChange}
                      />
                      <div className="border-2 border-dashed border-gray-100 group-hover:border-yab-primary rounded-2xl p-6 transition-all bg-gray-50/50 flex items-center gap-4">
                        <div className="p-3 bg-white rounded-xl text-gray-400 group-hover:text-yab-primary transition-colors shadow-sm overflow-hidden w-12 h-12 flex items-center justify-center">
                          {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon size={24} />
                          )}
                        </div>
                        <div className="flex-grow min-w-0">
                          <p className="text-sm font-bold text-gray-700 truncate">{imagePreview ? 'Image prête' : 'Miniature 2D'}</p>
                          <p className="text-xs text-gray-400 truncate">{imagePreview ? 'Prêt pour upload' : 'Choisir un fichier image'}</p>
                        </div>
                      </div>
                    </div>

                    {/* GLB Upload */}
                    <div className="relative group overflow-hidden">
                      <input 
                        type="file" 
                        accept=".glb"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        onChange={handleGlbChange}
                      />
                      <div className="border-2 border-dashed border-gray-100 group-hover:border-purple-500 rounded-2xl p-6 transition-all bg-gray-50/50 flex items-center gap-4">
                        <div className="p-3 bg-white rounded-xl text-gray-400 group-hover:text-purple-500 transition-colors shadow-sm">
                          <Box size={24} className={glbFile ? 'text-purple-500' : ''} />
                        </div>
                        <div className="flex-grow min-w-0">
                          <p className="text-sm font-bold text-gray-700 truncate">{glbFile ? glbFile.name : 'Fichier 3D'}</p>
                          <p className="text-xs text-gray-400 truncate">{glbFile ? 'Modèle prêt' : 'Choisir un fichier .GLB'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};

export default AddProductPage;
