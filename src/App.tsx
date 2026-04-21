/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, ShoppingCart, User, LogOut, Package, Search, Menu, X, Star, Smartphone, ArrowLeft, RefreshCw } from 'lucide-react';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

interface CompatibilityItem {
  id: string;
  name: string;
  models: string[];
}

interface UserData {
  username: string;
  password?: string;
}

type ViewContext = 'products' | 'compatibility';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<ViewContext>('products');
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [compatibilityData, setCompatibilityData] = useState<CompatibilityItem[]>([]);
  const [filteredCompatibility, setFilteredCompatibility] = useState<CompatibilityItem[]>([]);
  const [compSearch, setCompSearch] = useState('');
  const [allData, setAllData] = useState<{ users: UserData[]; products: Product[]; compatibility: CompatibilityItem[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [loginError, setLoginError] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Fetch data from local data.json
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data.json');
        const data = await response.json();
        setAllData(data);
        setProducts(data.products);
        setCompatibilityData(data.compatibility);
        setFilteredCompatibility(data.compatibility);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter compatibility search
  useEffect(() => {
    if (!compSearch.trim()) {
      setFilteredCompatibility(compatibilityData);
      return;
    }
    const filtered = compatibilityData.filter(item => 
      item.models.some(m => m.toLowerCase().includes(compSearch.toLowerCase())) ||
      item.name.toLowerCase().includes(compSearch.toLowerCase()) ||
      item.id.toLowerCase().includes(compSearch.toLowerCase())
    );
    setFilteredCompatibility(filtered);
  }, [compSearch, compatibilityData]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!allData) return;

    const user = allData.users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      setIsLoggedIn(true);
      setCurrentUser({ username: user.username });
      setUsername('');
      setPassword('');
    } else {
      setLoginError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-slate-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans">
      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center p-4 bg-white"
          >
            <div className="auth-card">
              <h1 className="bold-title text-7xl mb-12">تسجيل<br />الدخول</h1>

              <form onSubmit={handleLogin} className="space-y-8">
                <div>
                  <label className="input-label-bold">اسم المستخدم</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input-field-bold text-left"
                    placeholder="admin"
                    required
                  />
                </div>

                <div>
                  <label className="input-label-bold">كلمة المرور</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field-bold text-left"
                    placeholder="••••"
                    required
                  />
                </div>

                {loginError && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 text-sm font-bold"
                  >
                    {loginError}
                  </motion.p>
                )}

                <button type="submit" className="primary-btn w-full mt-4">
                  دخول النظام
                </button>
              </form>

              <div className="mt-12 text-xs font-bold uppercase tracking-widest text-gray-300">
                <p>بيانات التجربة المسبقة: admin / password123</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="store"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col min-h-screen bg-[#F8F9FA]"
          >
            {/* Header */}
            <header className="h-20 bg-white border-b border-gray-200 sticky top-0 z-50">
              <div className="max-w-7xl mx-auto px-12 h-full flex items-center justify-between">
                <div className="flex items-center gap-12">
                  <span className="text-2xl bold-title tracking-tighter">MODERN.</span>
                  <nav className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
                    <button 
                      onClick={() => setCurrentView('products')}
                      className={`transition-colors ${currentView === 'products' ? 'text-black border-b border-black' : 'text-gray-400 hover:text-black'}`}
                    >
                      المتجر
                    </button>
                    <button 
                      onClick={() => setCurrentView('compatibility')}
                      className={`transition-colors ${currentView === 'compatibility' ? 'text-black border-b border-black' : 'text-gray-400 hover:text-black'}`}
                    >
                      التوفيقات
                    </button>
                    <a href="#" className="text-gray-400 hover:text-black transition-colors">العروض</a>
                  </nav>
                </div>

                <div className="flex items-center gap-8">
                  <div className="relative cursor-pointer group">
                    <ShoppingCart className="w-6 h-6 text-black" strokeWidth={2.5} />
                    <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      0
                    </span>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-gray-100 px-3 py-1">
                    {currentUser?.username}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-xs font-bold uppercase tracking-widest hover:underline"
                  >
                    خروج
                  </button>
                </div>
              </div>
            </header>

            {/* Main Content Area */}
            <AnimatePresence mode="wait">
              {currentView === 'products' ? (
                <motion.main
                  key="products-view"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex-1 p-12 max-w-7xl mx-auto w-full"
                >
                  <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <h2 className="text-6xl md:text-8xl bold-title">قائمة<br />المنتجات</h2>
                    <p className="text-gray-400 max-w-[200px] text-[10px] font-bold uppercase leading-relaxed tracking-widest">
                      استكشف أحدث مجموعتنا المختارة بعناية لتناسب ذوقك الرفيع وحماية هاتفك.
                    </p>
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="product-card flex flex-col h-full"
                      >
                        <div className="w-full aspect-[4/5] bg-gray-100 mb-6 overflow-hidden relative">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                            {product.category}
                          </div>
                        </div>
                        
                        <div className="flex-grow">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <p className="text-[10px] font-bold uppercase text-gray-400 mb-1 tracking-widest">{product.category}</p>
                              <h3 className="font-bold text-lg leading-tight mb-2">{product.title}</h3>
                            </div>
                            <span className="font-bold text-lg whitespace-nowrap">{product.price} ج.م</span>
                          </div>
                          <p className="text-gray-400 text-xs mb-6 line-clamp-2 uppercase tracking-wide font-medium leading-relaxed">
                            {product.description}
                          </p>
                        </div>

                        <button className="secondary-btn w-full mt-auto">
                          إضافة للسلة
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.main>
              ) : (
                <motion.main
                  key="compatibility-view"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex-1 p-12 max-w-7xl mx-auto w-full"
                >
                  <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <h2 className="text-6xl md:text-8xl bold-title">سستم<br />التوفيقات</h2>
                    <div className="flex flex-col gap-4">
                      <p className="text-gray-400 max-w-[240px] text-[10px] font-bold uppercase leading-relaxed tracking-widest">
                        ابحث عن موديل هاتفك لمعرفة السكرينات المتوافقة معه بسهولة واحترافية.
                      </p>
                      <button 
                        onClick={() => setCompSearch('')}
                        className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black hover:underline"
                      >
                        <RefreshCw className="w-3 h-3" /> إعادة ضبط البحث
                      </button>
                    </div>
                  </div>

                  {/* Search Bar */}
                  <div className="mb-12 relative">
                    <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                    <input
                      type="text"
                      placeholder="ابحث عن موديل الهاتـف (مثال: IP 11 PRO)..."
                      value={compSearch}
                      onChange={(e) => setCompSearch(e.target.value)}
                      className="w-full bg-white border-2 border-black p-6 pl-16 pr-16 text-xl font-bold uppercase focus:outline-none focus:ring-4 focus:ring-gray-100 transition-all"
                    />
                  </div>

                  {/* Compatibility Results */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <AnimatePresence>
                      {filteredCompatibility.length > 0 ? (
                        filteredCompatibility.map((item) => (
                          <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white border-2 border-black p-8 relative overflow-hidden group hover:bg-black hover:text-white transition-all duration-500"
                          >
                            <div className="flex justify-between items-start relative z-10">
                              <div>
                                <div className="flex items-center gap-3 mb-4">
                                  <span className="bg-black text-white group-hover:bg-white group-hover:text-black transition-colors px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
                                    ID: {item.id}
                                  </span>
                                  <Smartphone className="w-5 h-5" />
                                </div>
                                <h3 className="text-4xl bold-title mb-6">{item.name}</h3>
                                <div className="flex flex-wrap gap-2">
                                  {item.models.map(model => (
                                    <span 
                                      key={model} 
                                      className="border border-current px-3 py-1 text-[10px] font-bold uppercase tracking-widest opacity-70"
                                    >
                                      {model}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="opacity-10 group-hover:opacity-20 absolute -left-10 -bottom-10 transition-opacity">
                                <Smartphone className="w-48 h-48 rotate-12" />
                              </div>
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <div className="col-span-full py-20 text-center">
                          <p className="text-2xl font-bold text-gray-300 uppercase tracking-widest">لا توجد نتائج مطابقة لبحثـك</p>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.main>
              )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="bg-white py-16 px-12 border-t border-gray-200">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
                <div className="col-span-1">
                  <div className="flex items-center gap-3 mb-8">
                    <span className="text-xl bold-title tracking-tighter">MODERN.</span>
                  </div>
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest leading-relaxed mb-8">
                    نحن متخصصون في توفير أفضل حلول الحماية لهواتفك الذكية بأسعار تنافسية وجودة عالمية.
                  </p>
                </div>
                <div>
                  <h5 className="font-bold text-xs uppercase tracking-widest mb-8">روابط سريعة</h5>
                  <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    <li><a href="#" className="hover:text-black transition-colors">سياسة الشحن</a></li>
                    <li><a href="#" className="hover:text-black transition-colors">الاسترجاع والإبدال</a></li>
                    <li><a href="#" className="hover:text-black transition-colors">الأسئلة الشائعة</a></li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-bold text-xs uppercase tracking-widest mb-8">تواصل معنا</h5>
                  <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    <li>info@icaseco.com</li>
                    <li>+20 123 456 7890</li>
                    <li>القاهرة، مصر</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-bold text-xs uppercase tracking-widest mb-8">النشرة البريدية</h5>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6">اشترك ليصلك أحدث العروض والمنتجات</p>
                  <div className="flex flex-col gap-4">
                    <input type="email" placeholder="بريدك الإلكتروني" className="w-full border-b border-black py-2 focus:outline-none text-xs bg-transparent" />
                    <button className="primary-btn w-full mt-2 text-[10px]">اشتراك</button>
                  </div>
                </div>
              </div>
              <div className="max-w-7xl mx-auto mt-16 pt-12 border-t border-gray-100 text-center text-gray-300 text-[10px] font-bold uppercase tracking-widest">
                &copy; {new Date().getFullYear()} MODERN. STORE. جميع الحقوق محفوظة.
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
