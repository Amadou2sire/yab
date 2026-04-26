import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Plus,
  LayoutDashboard,
  Layers,
  FileText,
  ImageIcon,
  Users,
  LogOut,
  ChevronRight,
  Eye,
  ChevronDown
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const ProductsListPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isProductsOpen, setIsProductsOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get('http://localhost:8000/api/v1/products/');
      setProducts(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des produits", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      try {
        await axios.delete(`http://localhost:8000/api/v1/products/${id}`);
        fetchProducts(); // Refresh list
      } catch (error) {
        alert("Erreur lors de la suppression");
      }
    }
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
    { id: 'all', name: 'Tous les produits' },
    { id: 'frais', name: 'Produits Frais' },
    { id: 'desserts', name: 'Desserts Plaisir' },
    { id: 'glaces', name: 'Crèmes Glacées' },
    { id: 'uht', name: 'Lait UHT' },
  ];

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLogout = () => {
    localStorage.removeItem('yab_admin_token');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-gray-800">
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
          <h2 className="text-xl font-bold text-gray-800">Gestion des Produits</h2>
          <button 
            onClick={() => navigate('/admin/products/add')}
            className="px-6 py-2.5 rounded-xl bg-[#0066FF] text-white text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 flex items-center gap-2"
          >
            <Plus size={18} /> Nouveau Produit
          </button>
        </header>

        <div className="p-8">
          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Rechercher un produit..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-yab-primary transition-all font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat.id ? 'bg-yab-primary/10 text-yab-primary border-2 border-yab-primary/20' : 'bg-gray-50 text-gray-500 border-2 border-transparent hover:bg-gray-100'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products Table */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Produit</th>
                  <th className="px-6 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Catégorie</th>
                  <th className="px-6 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Statut</th>
                  <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {isLoading ? (
                    <tr><td colSpan={4} className="p-20 text-center text-gray-400 font-bold">Chargement...</td></tr>
                  ) : filteredProducts.map((product) => (
                    <motion.tr 
                      key={product.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="group border-b border-gray-50 hover:bg-gray-50/50 transition-all"
                    >
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-100">
                            {product.image_url ? (
                              <img src={`http://localhost:8000${product.image_url}`} className="w-full h-full object-cover" alt="" />
                            ) : (
                              <Package size={20} className="text-gray-300" />
                            )}
                          </div>
                          <span className="font-bold text-gray-800">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-bold uppercase">
                          {categories.find(c => c.id === product.category)?.name || product.category || 'Général'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${product.is_active ? 'bg-green-500' : 'bg-orange-500'}`} />
                          <span className="text-sm font-medium text-gray-600">
                            {product.is_active ? 'Publié' : 'Brouillon'}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-all" 
                            title="Modifier"
                          >
                            <Edit3 size={18} />
                          </button>
                          <button 
                            onClick={() => navigate(`/universe/${product.category || 'all'}`)}
                            className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-all" 
                            title="Voir sur le site"
                          >
                            <Eye size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(product.id)}
                            className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-all" 
                            title="Supprimer"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
            
            {!isLoading && filteredProducts.length === 0 && (
              <div className="p-20 text-center flex flex-col items-center">
                <div className="p-6 bg-gray-50 rounded-full mb-4">
                  <Search size={40} className="text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Aucun produit trouvé</h3>
                <p className="text-gray-500">La base de données est vide ou aucun produit ne correspond à votre recherche.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductsListPage;
