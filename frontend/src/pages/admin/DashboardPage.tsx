import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  Layers, 
  FileText, 
  Image as ImageIcon, 
  Users, 
  LogOut,
  TrendingUp,
  Box,
  Eye,
  ChevronDown
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const DashboardPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [statsData, setStatsData] = useState({ products: 0, universes: 0, users: 0, views: '0' });
  const [recentActivity, setRecentActivity] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isProductsOpen, setIsProductsOpen] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, activityRes] = await Promise.all([
          axios.get('http://localhost:8000/api/v1/analytics/summary'),
          axios.get('http://localhost:8000/api/v1/analytics/recent-activity')
        ]);
        setStatsData(summaryRes.data);
        setRecentActivity(activityRes.data);
      } catch (error) {
        console.error("Erreur lors du chargement des données dashboard", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('yab_admin_token');
    navigate('/admin/login');
  };

  const stats = [
    { label: 'Produits', value: statsData.products, icon: Package, color: 'text-blue-500' },
    { label: 'Univers', value: statsData.universes, icon: Layers, color: 'text-purple-500' },
    { label: 'Vues (30j)', value: statsData.views, icon: Eye, color: 'text-green-500' },
    { label: 'Utilisateurs', value: statsData.users, icon: Users, color: 'text-orange-500' },
  ];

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
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20"
          >
            <LogOut size={22} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <h2 className="text-xl font-bold text-gray-800">Tableau de Bord</h2>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate('/admin/products/add')}
              className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-yab-primary text-white rounded-xl text-sm font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20"
            >
              <Package size={18} /> Nouveau Produit
            </button>
            <div className="h-8 w-px bg-gray-200" />
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">Admin YAB</p>
                <p className="text-xs text-gray-500">Super Administrateur</p>
              </div>
              <div className="w-10 h-10 bg-yab-primary rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-gray-50 ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <span className="text-green-500 text-xs font-bold bg-green-50 px-2 py-1 rounded-lg flex items-center gap-1">
                    <TrendingUp size={12} /> +12%
                  </span>
                </div>
                <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-black text-gray-900">{isLoading ? '...' : stat.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-800">Modifications Récentes</h3>
                <button className="text-sm text-yab-primary font-bold" onClick={() => navigate('/admin/products')}>Voir tout</button>
              </div>
              <div className="space-y-4">
                {isLoading ? (
                   [1,2,3].map(i => <div key={i} className="h-20 bg-gray-50 animate-pulse rounded-xl" />)
                ) : recentActivity.length > 0 ? (
                  recentActivity.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200">
                          <Box size={20} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500">Modifié le {new Date(item.updated_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Univers: {item.category}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-10">Aucune activité récente.</p>
                )}
              </div>
            </div>

            <div className="bg-[#0F172A] rounded-2xl p-6 text-white overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="font-bold text-lg mb-2">Statut du Serveur</h3>
                <p className="text-white/60 text-sm mb-6">Tous les systèmes sont opérationnels</p>
                <div className="flex items-center gap-2 text-green-400 font-bold mb-8">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  Backend Connecté
                </div>
                <button 
                  onClick={() => window.open('http://localhost:8000/docs', '_blank')}
                  className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl transition-all font-bold text-sm"
                >
                  Voir les logs API
                </button>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yab-primary/30 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
