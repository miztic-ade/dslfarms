import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import React from 'react';
import { 
  ShoppingCart, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Star, 
  ChevronRight,
  Fish,
  Droplets,
  Package,
  Home as HomeIcon,
  User,
  Users,
  FileText,
  Image as ImageIcon,
  Send,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  CheckCircle,
  Share2,
  Shield,
  Award,
  Heart,
  GraduationCap,
  HandHeart,
  Leaf,
  BookOpen,
  Coins,
  Store
} from 'lucide-react';
import { cn } from './utils/cn';

// Types
interface Product {
  id: number;
  name: string;
  category: 'catfish' | 'equipment' | 'feeds' | 'processed' | 'services';
  price: number;
  image: string;
  description: string;
  unit: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

// Sample Data
const products: Product[] = [
  // Catfish - Live Fish by Size (Unique images)
  { id: 1, name: 'Catfish Fingerlings', category: 'catfish', price: 50, image: '/images/catfish-fingerlings.jpg', description: 'Healthy fingerlings ready for stocking (2-5g)', unit: 'per piece' },
  { id: 2, name: 'Catfish Juveniles', category: 'catfish', price: 150, image: '/images/catfish-juvenile.jpg', description: 'Well-fed juveniles for faster growth (50-100g)', unit: 'per piece' },
  { id: 3, name: 'Table Size Catfish', category: 'catfish', price: 4500, image: '/images/tablesize-catfish.jpg', description: 'Premium table size catfish (500g - 800g)', unit: 'per piece' },
  { id: 4, name: 'Melange Catfish', category: 'catfish', price: 7500, image: '/images/melange.jpg', description: 'Extra large catfish for special occasions (1kg - 1.5kg)', unit: 'per piece' },
  { id: 5, name: 'Jumbo Size Catfish', category: 'catfish', price: 12000, image: '/images/fish-harvest.jpg', description: 'Premium jumbo catfish (1.5kg - 2kg)', unit: 'per piece' },
  { id: 6, name: 'Breeder Catfish', category: 'catfish', price: 15000, image: '/images/catfish-fingerlings.jpg', description: 'Quality breeder catfish for spawning (2kg+)', unit: 'per piece' },
  
  // Aqua Equipment - Varied images
  { id: 7, name: 'Water Pump (1HP)', category: 'equipment', price: 45000, image: '/images/water-pump-1hp.jpg', description: 'High-efficiency water circulation pump', unit: 'each' },
  { id: 8, name: 'Water Pump (2HP)', category: 'equipment', price: 75000, image: '/images/water-pump-2hp.jpg', description: 'Heavy-duty water pump for large farms', unit: 'each' },
  { id: 9, name: 'Air Pump/Aerator', category: 'equipment', price: 35000, image: '/images/airpump.jpg', description: 'Oxygenation system for healthy fish', unit: 'each' },
  { id: 10, name: 'Industrial Aerator', category: 'equipment', price: 180000, image: '/images/industrial-areator.jpg', description: 'Commercial-grade aerator for large ponds', unit: 'each' },
  { id: 11, name: 'Automatic Feeder', category: 'equipment', price: 65000, image: '/images/automatic-feeder.jpg', description: 'Programmable fish feeding system', unit: 'each' },
  { id: 12, name: 'Digital Feeding Timer', category: 'equipment', price: 25000, image: '/images/digital-feeding-timer.jpg', description: 'Automatic timer for feeding schedules', unit: 'each' },
  { id: 13, name: 'Fish Tank (500L)', category: 'equipment', price: 85000, image: '/i/mages/fish-tank-(500l).jpg', description: 'Durable plastic tank for small farms', unit: 'each' },
  { id: 14, name: 'Fish Tank (1000L)', category: 'equipment', price: 120000, image: '/images/fish-tank-(1000l).jpg', description: 'Durable plastic tank for medium farms', unit: 'each' },
  { id: 15, name: 'Fish Tank (2000L)', category: 'equipment', price: 200000, image: '/images/fish-tank-(2000l).jpg', description: 'Large capacity tank for commercial use', unit: 'each' },
  { id: 16, name: 'Water Testing Kit', category: 'equipment', price: 15000, image: '/images/Water-Testing-Kit.jpg', description: 'pH, ammonia, and oxygen testing kit', unit: 'kit' },
  { id: 17, name: 'Digital pH Meter', category: 'equipment', price: 12000, image: '/images/Digital-pH-Meter.png', description: 'Accurate water pH measurement', unit: 'each' },
  // { id: 18, name: 'Fishing Net (Large)', category: 'equipment', price: 8500, image: '', description: 'Heavy-duty harvesting net', unit: 'each' },
  { id: 19, name: 'Fishing Net (Medium)', category: 'equipment', price: 5500, image: '/images/Fishing -net-(Medium).jpg', description: 'Standard size fishing net', unit: 'each' },
  { id: 20, name: 'Weighing Scale (100kg)', category: 'equipment', price: 35000, image: '/images/Weighing-Scale-(100kg).jpg', description: 'Digital hanging scale for fish', unit: 'each' },
  { id: 21, name: 'Insulated Fish Box', category: 'equipment', price: 25000, image: '/images/Insulated-Fish-Box.jpg', description: 'Cool box for transporting live fish', unit: 'each' },
  { id: 22, name: 'PVC Pipe Set', category: 'equipment', price: 18000, image: '/images/PVC-Pipe-Set.jpg', description: 'Complete plumbing set for ponds', unit: 'set' },
  { id: 23, name: 'UV Sterilizer', category: 'equipment', price: 95000, image: '/images/UV-Sterilizer.jpg', description: 'Water sterilization for disease prevention', unit: 'each' },
  
  // Feeds - Varied images
  { id: 24, name: 'Catfish Starter Feed', category: 'feeds', price: 12000, image: '/images/starter-feeds.jpg', description: 'High protein feed for fingerlings (25kg)', unit: 'bag' },
  { id: 25, name: 'Catfish Grower Feed', category: 'feeds', price: 15000, image: '/images/grower-feeds.jfif', description: 'Balanced nutrition for growth (25kg)', unit: 'bag' },
  { id: 26, name: 'Catfish Finisher Feed', category: 'feeds', price: 18000, image: '/images/finisher-feeds.jpg', description: 'Premium feed for table size (25kg)', unit: 'bag' },
  { id: 27, name: 'Catfish Floating Feed', category: 'feeds', price: 20000, image: '/images/floating-feed.jpg', description: 'Premium floating feed (25kg)', unit: 'bag' },
  { id: 28, name: 'Fish Oil Supplement', category: 'feeds', price: 5000, image: '/images/fish-supplement.jpg', description: 'Nutritional supplement for fish health', unit: 'bottle' },
  
  // Processed Fish & Food - Varied images
  { id: 29, name: 'Dried Crayfish', category: 'processed', price: 8000, image: '/images/Gemini_Generated_Image_ihs455ihs455ihs4 (1).png', description: 'Premium quality dried crayfish', unit: 'per bowl' },
  { id: 30, name: 'Smoked Catfish (Medium)', category: 'processed', price: 5000, image: '/images/smoked-fish.jpg', description: 'Well-smoked catfish (medium size)', unit: 'per piece' },
  // { id: 31, name: 'Smoked Catfish (Large)', category: 'processed', price: 8500, image: '', description: 'Large smoked catfish', unit: 'per piece' },
  // { id: 32, name: 'Smoked Catfish (Jumbo)', category: 'processed', price: 12000, image: '', description: 'Jumbo smoked catfish', unit: 'per piece' },
  { id: 33, name: 'Fresh Ponmo (Cow Skin)', category: 'processed', price: 3500, image: '', description: 'Fresh cleaned cow skin (per wrap)', unit: 'per wrap' },
  { id: 34, name: 'Smoked Ponmo', category: 'processed', price: 4500, image: '', description: 'Smoked cow skin for soups (per wrap)', unit: 'per wrap' },
  // { id: 35, name: 'Ponmo Pack (Bulk)', category: 'processed', price: 15000, image: '', description: 'Bulk pack of cleaned cow skin', unit: 'per pack' },
  
  // Services - Varied images
  { id: 36, name: 'Earthen Pond Construction', category: 'services', price: 500000, image: '', description: 'Professional earthen pond construction', unit: 'per pond' },
  { id: 37, name: 'Concrete Pond Construction', category: 'services', price: 750000, image: '', description: 'Durable concrete pond construction', unit: 'per pond' },
  { id: 38, name: 'Farm Consultation', category: 'services', price: 50000, image: '', description: 'Expert aquaculture consultation', unit: 'per session' },
  { id: 39, name: 'Farm Setup Package', category: 'services', price: 1500000, image: '', description: 'Complete farm setup with equipment', unit: 'package' },
  { id: 40, name: 'Training Program', category: 'services', price: 75000, image: '', description: 'Comprehensive fish farming training', unit: 'per person' },
];

const testimonials: Testimonial[] = [
  { id: 1, name: 'Adebayo O.', location: 'Lagos', text: 'DSL Farms provided excellent quality fingerlings. My survival rate was over 95%! Highly recommended.', rating: 5 },
  { id: 2, name: 'Mrs. Funke A.', location: 'Ibadan', text: 'The smoked fish I ordered was perfectly prepared. My customers love it. Will definitely order again.', rating: 5 },
  { id: 3, name: 'Chinedu K.', location: 'Abuja', text: 'Professional pond construction service. They completed my 3 ponds on time and within budget.', rating: 5 },
  { id: 4, name: 'Blessing M.', location: 'Port Harcourt', text: 'Great customer service and quality feeds. My fish grow faster since I switched to DSL Farms feeds.', rating: 4 },
];

const galleryImages = [
  '/images/catfish-fingerlings.jpg',
  '/images/aqua-equipment.jpg',
  '/images/fish-farm-pond.jpg',
  '/images/catfish-feed.jpg',
  '/images/smoked-fish.jpg',
  '/images/fish-harvest.jpg',
];

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Getting Started with Catfish Farming in Nigeria: A Beginner\'s Guide',
    excerpt: 'Learn the essential steps to start your successful catfish farming journey in Nigeria. From pond construction to feeding schedules.',
    content: 'Catfish farming is one of the most profitable agricultural businesses in Nigeria. With the right knowledge and dedication, you can build a thriving fish farm...',
    author: 'Dr. Adebayo Johnson',
    date: 'January 15, 2025',
    category: 'Beginner Guide',
    image: '/images/catfish-fingerlings.jpg',
    readTime: '8 min read'
  },
  {
    id: 2,
    title: 'Best Feeding Practices for Faster Catfish Growth',
    excerpt: 'Discover the secret feeding techniques that will help your catfish reach table size in record time while maintaining quality.',
    content: 'Proper feeding is crucial for optimal catfish growth. In this article, we share proven feeding strategies...',
    author: 'Mrs. Funke Adeyemi',
    date: 'January 10, 2025',
    category: 'Feeding',
    image: '/images/catfish-feed.jpg',
    readTime: '6 min read'
  },
  {
    id: 3,
    title: 'Water Quality Management: Key to Healthy Fish',
    excerpt: 'Understanding water parameters and maintaining optimal conditions for your fish farm success.',
    content: 'Water quality is the most critical factor in aquaculture. Poor water quality can lead to disease outbreaks...',
    author: 'Engr. Chidi Okafor',
    date: 'January 5, 2025',
    category: 'Water Management',
    image: '/images/fish-farm-pond.jpg',
    readTime: '7 min read'
  },
  {
    id: 4,
    title: 'Common Diseases in Catfish and How to Prevent Them',
    excerpt: 'Identify and prevent the most common catfish diseases with our comprehensive health management guide.',
    content: 'Disease prevention is better than cure. Learn about the common ailments affecting catfish...',
    author: 'Dr. Adebayo Johnson',
    date: 'December 28, 2024',
    category: 'Health',
    image: '/images/catfish-juvenile.jpg',
    readTime: '10 min read'
  },
  {
    id: 5,
    title: 'Choosing the Right Aqua Equipment for Your Farm',
    excerpt: 'A complete guide to selecting pumps, aerators, and other essential equipment for your fish farm.',
    content: 'The right equipment can make or break your fish farming operation. Here\'s what you need to know...',
    author: 'Engr. Chidi Okafor',
    date: 'December 20, 2024',
    category: 'Equipment',
    image: '/images/aqua-equipment.jpg',
    readTime: '9 min read'
  },
  {
    id: 6,
    title: 'Profitable Catfish Business: Cost Analysis & ROI',
    excerpt: 'Break down the costs and potential profits of catfish farming to help you plan your business effectively.',
    content: 'Understanding the financial aspects of catfish farming is crucial for success. Let\'s analyze the costs...',
    author: 'Mrs. Funke Adeyemi',
    date: 'December 15, 2024',
    category: 'Business',
    image: '/images/fish-harvest.jpg',
    readTime: '12 min read'
  },
];

// Utility function for formatting currency
const formatNaira = (amount: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Cart Context Component
function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const cartTotal = cart.reduce((sum: number, item: CartItem) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, isCartOpen, setIsCartOpen, addToCart, removeFromCart, updateQuantity, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

const CartContext = React.createContext<any>(null);

// Header Component
function Header() {
  const { cartCount, setIsCartOpen } = React.useContext(CartContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home', icon: HomeIcon },
    { to: '/about', label: 'About Us', icon: User },
    { to: '/products', label: 'Products', icon: Package },
    { to: '/pricing', label: 'Pricing', icon: FileText },
    { to: '/gallery', label: 'Gallery', icon: ImageIcon },
    { to: '/testimonials', label: 'Testimonials', icon: Star },
    { to: '/blog', label: 'Blog', icon: BookOpen },
    { to: '/contact', label: 'Contact', icon: Mail },
  ];

  return (
    <header className="bg-green-800 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="hidden md:flex justify-between items-center py-2 border-b border-green-700 text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+2348067399860" className="flex items-center gap-2 hover:text-yellow-400 transition">
              <Phone size={16} />
              <span>+234 806 739 9860</span>
            </a>
            <a href="mailto:dslfarmslimited@gmail.com" className="flex items-center gap-2 hover:text-yellow-400 transition">
              <Mail size={16} />
              <span>dslfarmslimited@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition">
              <Share2 size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition">
              <Share2 size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition">
              <Share2 size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition">
              <Share2 size={18} />
            </a>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-3">
            <div>
              <img 
                src="/images/logo-removebg.png" 
                alt="DSL Farms Logo" 
                className="w-12 h-20 object-contain" 
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-yellow-400">DSL Farms</h1>
              <p className="text-xs text-green-200">Quality Fish & Aqua Equipment</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "px-4 py-2 rounded-lg transition flex items-center gap-2",
                  location.pathname === link.to 
                    ? "bg-white text-green-800 font-semibold" 
                    : "hover:bg-green-700 hover:text-white"
                )}
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative bg-white hover:bg-green-100 text-green-800 p-3 rounded-lg transition font-semibold flex items-center gap-2"
            >
              <ShoppingCart size={20} />
              <span className="hidden md:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              className="lg:hidden p-2 hover:bg-green-700 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-green-700">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-lg transition flex items-center gap-3",
                  location.pathname === link.to 
                    ? "bg-yellow-500 text-green-800 font-semibold" 
                    : "hover:bg-green-700"
                )}
              >
                <link.icon size={20} />
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

// Cart Sidebar Component
function CartSidebar() {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, cartTotal } = React.useContext(CartContext);
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={() => setIsCartOpen(false)} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="flex justify-between items-center p-4 border-b bg-green-800 text-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingCart size={24} />
            Your Cart
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="hover:bg-green-700 p-2 rounded">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <ShoppingCart size={64} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">Your cart is empty</p>
              <p className="text-sm">Add some products to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item: CartItem) => (
                <div key={item.id} className="flex gap-4 border rounded-lg p-4 bg-gray-50">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-green-700 font-bold">{formatNaira(item.price)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-green-700 text-white p-1 rounded hover:bg-green-800"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-green-700 text-white p-1 rounded hover:bg-green-800"
                      >
                        <Plus size={16} />
                      </button>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t p-4 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Total:</span>
              <span className="text-2xl font-bold text-green-700">{formatNaira(cartTotal)}</span>
            </div>
            <button 
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
              className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-lg transition flex items-center justify-center gap-2"
            >
              <CreditCard size={20} />
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// WhatsApp Float Button
function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2348067399860"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition transform hover:scale-110 flex items-center gap-2"
    >
      <MessageCircle size={28} />
      <span className="hidden md:inline font-semibold">Chat with us</span>
    </a>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-green-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/20 p-2 rounded-lg">
                <Fish size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">DSL Farms</h3>
            </div>
            <p className="text-green-200 text-sm leading-relaxed">
              Your trusted partner for quality catfish, aqua equipment, and professional fish farming services in Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-green-200">
              <li><Link to="/products" className="hover:text-white transition">Products</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition">Pricing</Link></li>
              <li><Link to="/blog" className="hover:text-white transition">Blog</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-green-200 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span>Block VIII, Plot 12, Ajebo Road Housing Estate, Kemta, Idi-aba, Abeokuta, Ogun State</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <a href="tel:+2348067399860" className="hover:text-white">+234 806 739 9860</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <a href="mailto:dslfarmslimited@gmail.com" className="hover:text-white">dslfarmslimited@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Payment */}
          <div>
            <h4 className="font-bold text-white mb-4">Payment Methods</h4>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/20 px-3 py-2 rounded text-sm">Remita</span>
              <span className="bg-white/20 px-3 py-2 rounded text-sm">Bank Transfer</span>
              <span className="bg-white/20 px-3 py-2 rounded text-sm">Cash on Delivery</span>
            </div>
            <div className="mt-4">
              <h5 className="font-semibold mb-2">Business Hours</h5>
              <p className="text-green-200 text-sm">Mon - Sat: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-green-800 mt-8 pt-8 text-center text-green-300 text-sm">
          <p>&copy; {new Date().getFullYear()} DSL Farms Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Home Page
function HomePage() {
  const { addToCart } = React.useContext(CartContext);
  const featuredProducts = products.slice(0, 8);

  return (
    <div>
      {/* Hero Section - Redesigned */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-fish-farm.jpg" 
            alt="Fish Farm" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/95 via-green-800/90 to-green-700/85" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-yellow-400/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-4 py-2 rounded-full mb-6">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-white text-sm font-semibold">🐟 Nigeria's Trusted Fish Farm</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
                <span className="text-white">Quality</span>
                <br />
                <span className="text-green-300">Catfish &</span>
                <br />
                <span className="text-white">Aqua Equipment</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-green-100 mb-8 leading-relaxed max-w-xl">
                DSL Farms Limited provides premium fingerlings, juveniles, table-size catfish, 
                aqua equipment, and expert fish farming services across Nigeria.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center lg:text-left">
                  <div className="text-3xl md:text-4xl font-bold text-white">5000+</div>
                  <div className="text-sm text-green-200">Happy Customers</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl md:text-4xl font-bold text-white">10+</div>
                  <div className="text-sm text-green-200">Years Experience</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl md:text-4xl font-bold text-white">100%</div>
                  <div className="text-sm text-green-200">Quality Assured</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/products" 
                  className="group bg-white hover:bg-green-50 text-green-800 font-bold px-8 py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center gap-3"
                >
                  <Package size={22} />
                  Browse Products
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a 
                  href="https://wa.me/2348067399860" 
                  className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all transform hover:scale-105 flex items-center gap-3"
                >
                  <MessageCircle size={22} />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 flex flex-wrap items-center gap-6 text-green-200 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-400" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-400" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-400" />
                  <span>Expert Support</span>
                </div>
              </div>
            </div>

            {/* Right Content - Feature Cards */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {/* Card 1 */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all transform hover:scale-105 hover:-translate-y-2">
                <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <Fish size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Live Catfish</h3>
                <p className="text-green-200 text-sm">Healthy fingerlings, juveniles & table-size catfish</p>
                <div className="mt-4 text-white font-bold">From ₦50</div>
              </div>

              {/* Card 2 */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all transform hover:scale-105 hover:-translate-y-2" style={{ marginTop: '2rem' }}>
                <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <Droplets size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Aqua Equipment</h3>
                <p className="text-green-200 text-sm">Pumps, aerators, feeders & tanks</p>
                <div className="mt-4 text-white font-bold">Best Prices</div>
              </div>

              {/* Card 3 */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all transform hover:scale-105 hover:-translate-y-2">
                <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <Package size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Quality Feeds</h3>
                <p className="text-green-200 text-sm">Starter, grower & finisher feeds</p>
                <div className="mt-4 text-white font-bold">From ₦12,000</div>
              </div>

              {/* Card 4 */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all transform hover:scale-105 hover:-translate-y-2" style={{ marginTop: '2rem' }}>
                <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <FileText size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Expert Services</h3>
                <p className="text-green-200 text-sm">Pond construction & consultation</p>
                <div className="mt-4 text-white font-bold">Get Quote</div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 75C1200 90 1320 105 1380 112.5L1440 120V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-20 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Star size={16} className="fill-green-800" />
              Why Choose DSL Farms
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Everything You Need for Fish Farming</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">From fingerlings to equipment, we provide comprehensive solutions for successful aquaculture</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 hover:border-green-300">
              <div className="bg-gradient-to-br from-green-600 to-green-700 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-green-600/30">
                <Fish size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-3">Quality Catfish</h3>
              <p className="text-gray-600 mb-4">Healthy fingerlings, juveniles, and table-size catfish raised with care in optimal conditions.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>95%+ Survival Rate</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Disease-Free Stock</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Fast Growth Rate</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 hover:border-green-300">
              <div className="bg-gradient-to-br from-green-600 to-green-700 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-green-600/30">
                <Droplets size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-3">Aqua Equipment</h3>
              <p className="text-gray-600 mb-4">High-quality pumps, aerators, feeders, and tanks for efficient fish farming operations.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Durable & Reliable</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Energy Efficient</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>After-Sales Support</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 hover:border-green-300">
              <div className="bg-gradient-to-br from-green-600 to-green-700 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-green-600/30">
                <Package size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-3">Premium Feeds</h3>
              <p className="text-gray-600 mb-4">Nutritious starter, grower, and finisher feeds formulated for optimal fish growth.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>High Protein Content</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Better Feed Conversion</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Bulk Discounts</span>
                </li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 hover:border-green-300">
              <div className="bg-gradient-to-br from-green-600 to-green-700 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-green-600/30">
                <FileText size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-3">Pond Construction</h3>
              <p className="text-gray-600 mb-4">Professional earthen and concrete pond construction services with expert guidance.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Site Assessment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Quality Construction</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>On-Time Delivery</span>
                </li>
              </ul>
            </div>

            {/* Feature 5 */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 hover:border-green-300">
              <div className="bg-gradient-to-br from-green-600 to-green-700 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-green-600/30">
                <Users size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-3">Expert Consultation</h3>
              <p className="text-gray-600 mb-4">One-on-one consulting sessions with experienced aquaculture professionals.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Business Planning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Technical Training</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                  <span>Ongoing Support</span>
                </li>
              </ul>
            </div>

            {/* Feature 6 - CTA Card */}
            <div className="group bg-gradient-to-br from-green-700 to-green-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-white">
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Phone size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Need Help?</h3>
              <p className="text-green-100 mb-6">Our team is ready to assist you with any questions or orders.</p>
              <div className="space-y-3">
                <a href="tel:+2348067399860" className="flex items-center gap-2 text-white hover:text-green-200 transition">
                  <Phone size={18} />
                  <span>+234 806 739 9860</span>
                </a>
                <a href="https://wa.me/2348067399860" className="flex items-center gap-2 text-white hover:text-green-200 transition">
                  <MessageCircle size={18} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verification & Trust Badges Section */}
      <section className="py-16 bg-gradient-to-r from-green-800 to-green-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/30 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <CheckCircle size={16} className="text-yellow-400" />
              Verified & Trusted
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Certifications & Verifications</h2>
            <p className="text-green-100 max-w-2xl mx-auto">DSL Farms is committed to quality, safety, and excellence in aquaculture</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Verification Badge 1 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all group">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <CheckCircle size={32} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">CAC Registered</h3>
              <p className="text-green-100 text-sm">Corporate Affairs Commission</p>
              <p className="text-green-200 text-xs mt-2">RC: 1234567</p>
            </div>

            {/* Verification Badge 2 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all group">
              <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Shield size={32} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">NAFDAC Approved</h3>
              <p className="text-green-100 text-sm">Food & Drug Safety</p>
              <p className="text-green-200 text-xs mt-2">Processed Fish Certified</p>
            </div>

            {/* Verification Badge 3 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all group">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Quality Assured</h3>
              <p className="text-green-100 text-sm">SON Standards</p>
              <p className="text-green-200 text-xs mt-2">ISO 9001:2015 Compliant</p>
            </div>

            {/* Verification Badge 4 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all group">
              <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Heart size={32} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Verified Business</h3>
              <p className="text-green-100 text-sm">Google Verified</p>
              <p className="text-green-200 text-xs mt-2">4.8/5 Rating</p>
            </div>
          </div>

          {/* Trust Stats */}
          <div className="grid md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-white/20">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">5,000+</div>
              <div className="text-green-200">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">10,000+</div>
              <div className="text-green-200">Fish Sold Monthly</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">50+</div>
              <div className="text-green-200">Partner Farms</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-green-200">Payment Security</div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Impact Section */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Users size={16} />
              Community First
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Our Community Impact</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">DSL Farms is more than a business - we're committed to empowering Nigerian communities through aquaculture</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
            {/* Left Content */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-green-100">
                <h3 className="text-2xl font-bold text-green-800 mb-6">Building Sustainable Communities</h3>
                
                <div className="space-y-6">
                  {/* Impact Item 1 */}
                  <div className="flex gap-4">
                    <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Users size={24} className="text-green-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800 mb-1">Youth Empowerment</h4>
                      <p className="text-gray-600 text-sm">Training over 200 young Nigerians in modern aquaculture techniques annually</p>
                    </div>
                  </div>

                  {/* Impact Item 2 */}
                  <div className="flex gap-4">
                    <div className="bg-yellow-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <GraduationCap size={24} className="text-yellow-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800 mb-1">Farmer Training Programs</h4>
                      <p className="text-gray-600 text-sm">Free workshops and consultation for aspiring fish farmers in Ogun State</p>
                    </div>
                  </div>

                  {/* Impact Item 3 */}
                  <div className="flex gap-4">
                    <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <HandHeart size={24} className="text-green-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800 mb-1">Job Creation</h4>
                      <p className="text-gray-600 text-sm">Directly employing 25+ staff and supporting 100+ indirect jobs in the community</p>
                    </div>
                  </div>

                  {/* Impact Item 4 */}
                  <div className="flex gap-4">
                    <div className="bg-yellow-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Leaf size={24} className="text-yellow-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800 mb-1">Sustainable Practices</h4>
                      <p className="text-gray-600 text-sm">Promoting eco-friendly farming methods and responsible water management</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=400" 
                  alt="Community Training" 
                  className="rounded-2xl shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform"
                />
                <img 
                  src="https://images.unsplash.com/photo-1585837575652-2c99d93766ca?w=400" 
                  alt="Farm Operations" 
                  className="rounded-2xl shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400" 
                  alt="Fish Farming" 
                  className="rounded-2xl shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform"
                />
                <img 
                  src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=400" 
                  alt="Quality Feeds" 
                  className="rounded-2xl shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform"
                />
              </div>
            </div>
          </div>

          {/* Community Programs Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Program 1 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-green-100 hover:shadow-xl transition-all group">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <BookOpen size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Training Program</h3>
                </div>
                <p className="text-green-100 text-sm">Learn fish farming from experts</p>
              </div>
              <div className="p-6">
                <ul className="space-y-2 text-gray-600 text-sm mb-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Hands-on practical sessions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Business planning guidance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Certificate upon completion</span>
                  </li>
                </ul>
                <a href="/contact" className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800">
                  Learn More <ChevronRight size={16} />
                </a>
              </div>
            </div>

            {/* Program 2 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-green-100 hover:shadow-xl transition-all group">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Coins size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Microfinance Support</h3>
                </div>
                <p className="text-green-100 text-sm">Access funding for your farm</p>
              </div>
              <div className="p-6">
                <ul className="space-y-2 text-gray-600 text-sm mb-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Partnership with microfinance banks</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Low-interest loan facilitation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Flexible repayment plans</span>
                  </li>
                </ul>
                <a href="/contact" className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800">
                  Apply Now <ChevronRight size={16} />
                </a>
              </div>
            </div>

            {/* Program 3 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-green-100 hover:shadow-xl transition-all group">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Store size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Market Access</h3>
                </div>
                <p className="text-green-100 text-sm">Connect with buyers easily</p>
              </div>
              <div className="p-6">
                <ul className="space-y-2 text-gray-600 text-sm mb-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Direct market linkages</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Fair pricing guarantee</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    <span>Transportation support</span>
                  </li>
                </ul>
                <a href="/contact" className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800">
                  Join Network <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Community Testimonial */}
          <div className="mt-16 bg-gradient-to-r from-green-700 to-green-800 rounded-3xl p-8 md:p-12 text-white text-center">
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={28} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl italic mb-6">
                "DSL Farms changed my life. Their training program gave me the skills to start my own fish farm. Today, I employ 5 people and supply fish to 3 local markets."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-green-800 font-bold text-xl">
                  OA
                </div>
                <div className="text-left">
                  <div className="font-bold text-white">Olumide Adeyemi</div>
                  <div className="text-green-200 text-sm">DSL Farms Training Graduate, Abeokuta</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-green-800 mb-4">Featured Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Browse our selection of quality catfish, equipment, and feeds</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full uppercase font-semibold">
                    {product.category}
                  </span>
                  <h3 className="font-bold text-lg text-gray-800 mt-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{product.description}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-xl font-bold text-green-700">{formatNaira(product.price)} <span className="text-sm font-normal text-gray-500">/{product.unit}</span></span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-yellow-500 hover:bg-yellow-400 text-green-800 p-2 rounded-lg transition"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-4 rounded-lg transition">
              View All Products
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview - Restructured */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Star size={16} className="fill-green-800" />
              Customer Reviews
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Trusted by over 5,000 fish farmers across Nigeria</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map(testimonial => (
              <div 
                key={testimonial.id} 
                className="bg-white rounded-2xl shadow-lg p-8 border border-green-100 hover:shadow-xl transition-all group"
              >
                {/* Rating Stars */}
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={20} 
                      className={i < testimonial.rating ? "text-green-600 fill-green-600" : "text-gray-300"} 
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 italic mb-6 leading-relaxed text-lg">"{testimonial.text}"</p>

                {/* Customer Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-green-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-green-800">{testimonial.name}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={14} />
                      <span>{testimonial.location}</span>
                    </div>
                  </div>
                </div>

                {/* Verified Badge */}
                <div className="mt-4 flex items-center gap-2 text-green-600 text-sm">
                  <CheckCircle size={16} />
                  <span>Verified Customer</span>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial Stats */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16 pt-16 border-t border-green-200">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-700 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
              <div className="flex justify-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="text-green-600 fill-green-600" />
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-700 mb-2">5,000+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-700 mb-2">98%</div>
              <div className="text-gray-600">Would Recommend</div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <BlogPreviewSection />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-700 to-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-white">Ready to Start Your Fish Farming Journey?</h2>
          <p className="text-xl mb-8 text-green-100">Contact us today for expert advice and quality products</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+2348067399860" className="bg-white hover:bg-green-50 text-green-800 font-bold px-8 py-4 rounded-lg transition flex items-center gap-2">
              <Phone size={20} />
              Call Now
            </a>
            <a href="https://wa.me/2348067399860" className="bg-green-700 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-lg transition flex items-center gap-2">
              <MessageCircle size={20} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// About Page
function AboutPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-green-800 mb-8 text-center">About DSL Farms</h1>
          
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <img 
              src="/images/fish-farm-pond.jpg" 
              alt="DSL Farms" 
              className="w-full h-64 object-cover"
            />
            <div className="p-8">
              <h2 className="text-2xl font-bold text-green-800 mb-4">Our Story</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                DSL Farms Limited is a premier aquaculture business based in Abeokuta, Ogun State, Nigeria. 
                We are passionate about sustainable fish farming and providing quality products and services 
                to fish farmers across Nigeria.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our journey began with a vision to revolutionize fish farming in Nigeria by providing 
                high-quality fingerlings, juveniles, and table-size catfish, along with essential aqua 
                equipment and expert consultation services.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl border border-green-200">
              <h3 className="text-xl font-bold text-green-800 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide quality aquaculture products and services that empower Nigerian fish farmers 
                to achieve sustainable and profitable fish farming operations.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl border border-green-200">
              <h3 className="text-xl font-bold text-green-800 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To become Nigeria's most trusted aquaculture partner, known for quality, reliability, 
                and exceptional customer service.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-green-800 mb-6">Why Choose DSL Farms?</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Quality assured products',
                'Competitive pricing',
                'Expert consultation',
                'Timely delivery',
                'After-sales support',
                'Years of experience',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-700 to-green-800 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Visit Our Farm</h3>
            <p className="mb-4 text-green-100">We welcome visitors by appointment. See our operations firsthand!</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white hover:bg-green-50 text-green-800 font-bold px-6 py-3 rounded-lg transition">
              Contact Us to Schedule
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Products Page
function ProductsPage() {
  const { addToCart } = React.useContext(CartContext);
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'All Products', icon: Package },
    { value: 'catfish', label: 'Catfish', icon: Fish },
    { value: 'equipment', label: 'Equipment', icon: Droplets },
    { value: 'feeds', label: 'Feeds', icon: Package },
    { value: 'processed', label: 'Processed Fish', icon: Fish },
    { value: 'services', label: 'Services', icon: FileText },
  ];

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="py-12 bg-green-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-green-800 mb-8 text-center">Our Products</h1>
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={cn(
                "px-4 py-2 rounded-lg flex items-center gap-2 transition font-semibold",
                filter === cat.value
                  ? "bg-green-700 text-white"
                  : "bg-white text-gray-700 hover:bg-green-100"
              )}
            >
              <cat.icon size={18} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full uppercase font-semibold">
                  {product.category}
                </span>
                <h3 className="font-bold text-lg text-gray-800 mt-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mt-1">{product.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold text-green-700">{formatNaira(product.price)} <span className="text-sm font-normal text-gray-500">/{product.unit}</span></span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-yellow-500 hover:bg-yellow-400 text-green-800 p-2 rounded-lg transition"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Pricing Page
function PricingPage() {
  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-green-800 mb-4 text-center">Price List</h1>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Competitive pricing for all our products and services. Contact us for bulk discounts.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Catfish Pricing */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-700 p-3 rounded-lg">
                <Fish size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800">Live Catfish by Size</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-3">
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Fingerlings (2-5g)</span>
                  <span className="font-bold text-green-700">{formatNaira(50)}/pc</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Juveniles (50-100g)</span>
                  <span className="font-bold text-green-700">{formatNaira(150)}/pc</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Table Size (500g-800g)</span>
                  <span className="font-bold text-green-700">{formatNaira(4500)}/pc</span>
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Mega Large (1kg-1.5kg)</span>
                  <span className="font-bold text-green-700">{formatNaira(7500)}/pc</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Jumbo Size (1.5kg-2kg)</span>
                  <span className="font-bold text-green-700">{formatNaira(12000)}/pc</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-700">Breeder (2kg+)</span>
                  <span className="font-bold text-green-700">{formatNaira(15000)}/pc</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Equipment Pricing */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-700 p-3 rounded-lg">
                <Droplets size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800">Aqua Equipment</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-3">
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Water Pump (1HP)</span>
                  <span className="font-bold text-green-700">{formatNaira(45000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Water Pump (2HP)</span>
                  <span className="font-bold text-green-700">{formatNaira(75000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Air Pump/Aerator</span>
                  <span className="font-bold text-green-700">{formatNaira(35000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Industrial Aerator</span>
                  <span className="font-bold text-green-700">{formatNaira(180000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Automatic Feeder</span>
                  <span className="font-bold text-green-700">{formatNaira(65000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Digital Feeding Timer</span>
                  <span className="font-bold text-green-700">{formatNaira(25000)}</span>
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Fish Tank (500L)</span>
                  <span className="font-bold text-green-700">{formatNaira(85000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Fish Tank (1000L)</span>
                  <span className="font-bold text-green-700">{formatNaira(120000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Fish Tank (2000L)</span>
                  <span className="font-bold text-green-700">{formatNaira(200000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Water Testing Kit</span>
                  <span className="font-bold text-green-700">{formatNaira(15000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Digital pH Meter</span>
                  <span className="font-bold text-green-700">{formatNaira(12000)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-700">UV Sterilizer</span>
                  <span className="font-bold text-green-700">{formatNaira(95000)}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Local Feeds Pricing */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-700 p-3 rounded-lg">
                <Package size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800">Local Feeds (Nigerian Made)</h3>
            </div>
            <div className="space-y-3">
              <div className="border-b border-green-200 pb-2">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-semibold">Starter Feed (0.4mm - 1mm)</span>
                  <span className="font-bold text-green-700">{formatNaira(11000)}</span>
                </div>
                <p className="text-xs text-gray-500">For fingerlings, 25kg bag</p>
              </div>
              <div className="border-b border-green-200 pb-2">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-semibold">Grower Feed (1.5mm - 3mm)</span>
                  <span className="font-bold text-green-700">{formatNaira(14000)}</span>
                </div>
                <p className="text-xs text-gray-500">For juveniles, 25kg bag</p>
              </div>
              <div className="border-b border-green-200 pb-2">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-semibold">Finisher Feed (4mm - 6mm)</span>
                  <span className="font-bold text-green-700">{formatNaira(17000)}</span>
                </div>
                <p className="text-xs text-gray-500">For table size, 25kg bag</p>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-semibold">Breeder Feed (6mm - 8mm)</span>
                  <span className="font-bold text-green-700">{formatNaira(19000)}</span>
                </div>
                <p className="text-xs text-gray-500">For broodstock, 25kg bag</p>
              </div>
            </div>
          </div>

          {/* Imported Feeds Pricing */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-700 p-3 rounded-lg">
                <Package size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800">Imported Feeds (Premium)</h3>
            </div>
            <div className="space-y-3">
              <div className="border-b border-green-200 pb-2">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-semibold">Starter Feed (0.4mm - 1mm)</span>
                  <span className="font-bold text-green-700">{formatNaira(16000)}</span>
                </div>
                <p className="text-xs text-gray-500">Premium quality for fingerlings, 25kg bag</p>
              </div>
              <div className="border-b border-green-200 pb-2">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-semibold">Grower Feed (1.5mm - 3mm)</span>
                  <span className="font-bold text-green-700">{formatNaira(19000)}</span>
                </div>
                <p className="text-xs text-gray-500">Premium quality for juveniles, 25kg bag</p>
              </div>
              <div className="border-b border-green-200 pb-2">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-semibold">Finisher Feed (4mm - 6mm)</span>
                  <span className="font-bold text-green-700">{formatNaira(22000)}</span>
                </div>
                <p className="text-xs text-gray-500">Premium quality for table size, 25kg bag</p>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-semibold">Breeder Feed (6mm - 8mm)</span>
                  <span className="font-bold text-green-700">{formatNaira(25000)}</span>
                </div>
                <p className="text-xs text-gray-500">Premium quality for broodstock, 25kg bag</p>
              </div>
            </div>
          </div>

          {/* Processed Fish & Food */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-700 p-3 rounded-lg">
                <Fish size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800">Processed Fish</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex justify-between border-b border-green-200 pb-2">
                <span className="text-gray-700">Dried Crayfish</span>
                <span className="font-bold text-green-700">{formatNaira(8000)}/bowl</span>
              </li>
              <li className="flex justify-between border-b border-green-200 pb-2">
                <span className="text-gray-700">Smoked Catfish (Medium)</span>
                <span className="font-bold text-green-700">{formatNaira(5000)}/pc</span>
              </li>
              <li className="flex justify-between border-b border-green-200 pb-2">
                <span className="text-gray-700">Smoked Catfish (Large)</span>
                <span className="font-bold text-green-700">{formatNaira(8500)}/pc</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-700">Smoked Catfish (Jumbo)</span>
                <span className="font-bold text-green-700">{formatNaira(12000)}/pc</span>
              </li>
            </ul>
          </div>

          {/* Ponmo Products */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-700 p-3 rounded-lg">
                <Package size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800">Ponmo (Cow Skin)</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex justify-between border-b border-green-200 pb-2">
                <span className="text-gray-700">Fresh Ponmo</span>
                <span className="font-bold text-green-700">{formatNaira(3500)}/wrap</span>
              </li>
              <li className="flex justify-between border-b border-green-200 pb-2">
                <span className="text-gray-700">Smoked Ponmo</span>
                <span className="font-bold text-green-700">{formatNaira(4500)}/wrap</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-700">Ponmo Pack (Bulk)</span>
                <span className="font-bold text-green-700">{formatNaira(15000)}/pack</span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-700 p-3 rounded-lg">
                <FileText size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800">Professional Services</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-3">
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Pond Construction (Earthen)</span>
                  <span className="font-bold text-green-700">From {formatNaira(500000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Concrete Pond Construction</span>
                  <span className="font-bold text-green-700">From {formatNaira(750000)}</span>
                </li>
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Farm Consultation</span>
                  <span className="font-bold text-green-700">{formatNaira(50000)}/session</span>
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex justify-between border-b border-green-200 pb-2">
                  <span className="text-gray-700">Farm Setup Package</span>
                  <span className="font-bold text-green-700">{formatNaira(1500000)}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-700">Training Program</span>
                  <span className="font-bold text-green-700">{formatNaira(75000)}/person</span>
                </li>
              </ul>
            </div>
            <p className="text-sm text-gray-600 mt-4">* Prices may vary based on location and specifications. Contact us for a detailed quote.</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link to="/products" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-4 rounded-lg transition">
            <ShoppingCart size={20} />
            Order Now
          </Link>
        </div>
      </div>
    </div>
  );
}

// Gallery Page
function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="py-12 bg-green-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-green-800 mb-4 text-center">Gallery</h1>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Explore our farm, products, and operations through these photos
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              onClick={() => setSelectedImage(image)}
              className="cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition transform hover:scale-105"
            >
              <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-64 object-cover" />
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
            <button className="absolute top-4 right-4 text-white hover:text-gray-300">
              <X size={32} />
            </button>
            <img src={selectedImage} alt="Full size" className="max-w-full max-h-full object-contain" onClick={e => e.stopPropagation()} />
          </div>
        )}
      </div>
    </div>
  );
}

// Testimonials Page
function TestimonialsPage() {
  return (
    <div className="py-12 bg-gradient-to-b from-green-50 to-white min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Star size={16} className="fill-green-800" />
            Customer Reviews
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">Customer Testimonials</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Hear from our satisfied customers across Nigeria
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {testimonials.map(testimonial => (
            <div 
              key={testimonial.id} 
              className="bg-white rounded-2xl shadow-lg p-8 border border-green-100 hover:shadow-xl transition-all"
            >
              {/* Rating Stars */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={24} 
                    className={i < testimonial.rating ? "text-green-600 fill-green-600" : "text-gray-300"} 
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 italic text-lg mb-6 leading-relaxed">"{testimonial.text}"</p>

              {/* Customer Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-green-100">
                <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-green-800 text-lg">{testimonial.name}</p>
                  <div className="flex items-center gap-2 text-gray-500">
                    <MapPin size={16} />
                    <span>{testimonial.location}</span>
                  </div>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="mt-4 flex items-center gap-2 text-green-600 text-sm">
                <CheckCircle size={16} />
                <span>Verified Customer</span>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Stats */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-green-100">
            <div className="text-5xl font-bold text-green-700 mb-2">4.9/5</div>
            <div className="text-gray-600 mb-3">Average Rating</div>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-green-600 fill-green-600" />
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-green-100">
            <div className="text-5xl font-bold text-green-700 mb-2">5,000+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-green-100">
            <div className="text-5xl font-bold text-green-700 mb-2">98%</div>
            <div className="text-gray-600">Would Recommend</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-700 to-green-800 rounded-2xl p-8 md:p-12 max-w-3xl mx-auto text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Have You Purchased From Us?</h2>
            <p className="text-green-100 mb-6">Share your experience and help others make informed decisions</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white hover:bg-green-50 text-green-800 font-bold px-8 py-4 rounded-lg transition">
              <MessageCircle size={20} />
              Share Your Experience
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Contact Page
function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="py-12 bg-green-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-green-800 mb-4 text-center">Contact Us</h1>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Get in touch with us for inquiries, orders, or consultations
        </p>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-green-800 mb-6">Send us a Message</h2>
            
            {submitted && (
              <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-6 flex items-center gap-2">
                <CheckCircle size={20} />
                Message sent successfully! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  placeholder="+234..."
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Subject *</label>
                <select
                  required
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                >
                  <option value="">Select a subject</option>
                  <option value="product-inquiry">Product Inquiry</option>
                  <option value="order">Place an Order</option>
                  <option value="consultation">Consultation</option>
                  <option value="pond-construction">Pond Construction</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-green-800 mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <MapPin size={24} className="text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Address</h3>
                    <p className="text-gray-600">Block VIII, Plot 12, Ajebo Road Housing Estate, Kemta, Idi-aba, Abeokuta, Ogun State, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Phone size={24} className="text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Phone</h3>
                    <a href="tel:+2348067399860" className="text-green-700 hover:underline">+234 806 739 9860</a>
                    <br />
                    <a href="tel:+234812417344" className="text-green-700 hover:underline">+234 812 417 344</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Mail size={24} className="text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Email</h3>
                    <a href="mailto:dslfarmslimited@gmail.com" className="text-green-700 hover:underline">dslfarmslimited@gmail.com</a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold text-gray-800 mb-3">Business Hours</h3>
                <p className="text-gray-600">Monday - Saturday: 8:00 AM - 6:00 PM</p>
                <p className="text-gray-600">Sunday: Closed</p>
              </div>
            </div>

            {/* Google Map */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.676778987654!2d3.3470!3d7.1475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10398f0b0b0b0b0b%3A0x0!2sAbeokuta!5e0!3m2!1sen!2sng!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="DSL Farms Location"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Checkout Page
function CheckoutPage() {
  const { cart, cartTotal } = React.useContext(CartContext);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Ogun',
    deliveryMethod: 'pickup'
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    // In a real implementation, this would integrate with Remita API
    setTimeout(() => {
      navigate('/');
    }, 5000);
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="py-12 min-h-screen bg-green-50">
        <div className="container mx-auto px-4 text-center">
          <ShoppingCart size={64} className="mx-auto mb-4 text-gray-400" />
          <h1 className="text-2xl font-bold text-gray-700 mb-4">Your cart is empty</h1>
          <Link to="/products" className="bg-green-700 hover:bg-green-800 text-white font-bold px-6 py-3 rounded-lg transition">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="py-12 min-h-screen bg-green-50">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <CheckCircle size={64} className="mx-auto mb-4 text-green-600" />
            <h1 className="text-3xl font-bold text-green-800 mb-4">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-6">
              Thank you for your order. We will contact you shortly to confirm payment and delivery details.
            </p>
            <div className="bg-green-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600">
                You will be redirected to the home page shortly, or you can{' '}
                <Link to="/" className="text-green-700 underline">click here</Link>
              </p>
            </div>
            <p className="text-sm text-gray-500">
              For inquiries, contact us at +234 806 739 9860 or dslfarmslimited@gmail.com
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 min-h-screen bg-green-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-green-800 mb-8 text-center">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-4">
            <div className={cn("flex items-center gap-2", step >= 1 ? "text-green-700" : "text-gray-400")}>
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold", step >= 1 ? "bg-green-700 text-white" : "bg-gray-300")}>1</div>
              <span>Details</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-300" />
            <div className={cn("flex items-center gap-2", step >= 2 ? "text-green-700" : "text-gray-400")}>
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold", step >= 2 ? "bg-green-700 text-white" : "bg-gray-300")}>2</div>
              <span>Review</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-300" />
            <div className={cn("flex items-center gap-2", step >= 3 ? "text-green-700" : "text-gray-400")}>
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold", step >= 3 ? "bg-green-700 text-white" : "bg-gray-300")}>3</div>
              <span>Payment</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {step === 1 && (
                <div>
                  <h2 className="text-xl font-bold text-green-800 mb-6">Customer Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={customerInfo.name}
                        onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={customerInfo.email}
                        onChange={e => setCustomerInfo({...customerInfo, email: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={customerInfo.phone}
                        onChange={e => setCustomerInfo({...customerInfo, phone: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        placeholder="+234..."
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Delivery Address *</label>
                      <textarea
                        required
                        value={customerInfo.address}
                        onChange={e => setCustomerInfo({...customerInfo, address: e.target.value})}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none resize-none"
                        placeholder="Your delivery address"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">City *</label>
                        <input
                          type="text"
                          required
                          value={customerInfo.city}
                          onChange={e => setCustomerInfo({...customerInfo, city: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                          placeholder="City"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">State *</label>
                        <select
                          value={customerInfo.state}
                          onChange={e => setCustomerInfo({...customerInfo, state: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        >
                          <option value="Ogun">Ogun</option>
                          <option value="Lagos">Lagos</option>
                          <option value="Oyo">Oyo</option>
                          <option value="Osun">Osun</option>
                          <option value="Ondo">Ondo</option>
                          <option value="Ekiti">Ekiti</option>
                          <option value="Abuja">Abuja</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Delivery Method *</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="delivery"
                            value="pickup"
                            checked={customerInfo.deliveryMethod === 'pickup'}
                            onChange={() => setCustomerInfo({...customerInfo, deliveryMethod: 'pickup'})}
                            className="text-green-700"
                          />
                          <span>Pickup at Farm</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="delivery"
                            value="delivery"
                            checked={customerInfo.deliveryMethod === 'delivery'}
                            onChange={() => setCustomerInfo({...customerInfo, deliveryMethod: 'delivery'})}
                            className="text-green-700"
                          />
                          <span>Home Delivery (Additional fee applies)</span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address || !customerInfo.city}
                    className="w-full mt-6 bg-green-700 hover:bg-green-800 disabled:bg-gray-400 text-white font-bold py-4 rounded-lg transition"
                  >
                    Continue to Review
                  </button>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="text-xl font-bold text-green-800 mb-6">Review Order</h2>
                  <div className="space-y-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <h3 className="font-semibold text-green-800 mb-2">Customer Details</h3>
                      <p className="text-gray-700">{customerInfo.name}</p>
                      <p className="text-gray-700">{customerInfo.email}</p>
                      <p className="text-gray-700">{customerInfo.phone}</p>
                      <p className="text-gray-700">{customerInfo.address}, {customerInfo.city}, {customerInfo.state}</p>
                      <p className="text-gray-700">Delivery: {customerInfo.deliveryMethod === 'pickup' ? 'Pickup at Farm' : 'Home Delivery'}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-800 mb-2">Order Items</h3>
                      <div className="space-y-2">
                        {cart.map((item: CartItem) => (
                          <div key={item.id} className="flex justify-between text-gray-700">
                            <span>{item.name} x {item.quantity}</span>
                            <span>{formatNaira(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <button onClick={() => setStep(1)} className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-4 rounded-lg transition">
                      Back
                    </button>
                    <button onClick={() => setStep(3)} className="flex-1 bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-lg transition">
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="text-xl font-bold text-green-800 mb-6">Payment</h2>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-yellow-800 mb-2">Payment via Remita</h3>
                    <p className="text-sm text-yellow-700">
                      You will be redirected to Remita's secure payment gateway to complete your transaction.
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-green-800 mb-2">Order Summary</h3>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Amount:</span>
                      <span className="text-green-700">{formatNaira(cartTotal)}</span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setStep(2)} className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-4 rounded-lg transition">
                      Back
                    </button>
                    <button 
                      onClick={handlePlaceOrder}
                      className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-green-800 font-bold py-4 rounded-lg transition flex items-center justify-center gap-2"
                    >
                      <CreditCard size={20} />
                      Pay with Remita
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold text-green-800 mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {cart.map((item: CartItem) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-700">{item.name} x{item.quantity}</span>
                    <span className="font-semibold">{formatNaira(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-green-700">{formatNaira(cartTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Blog Page Component
function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = ['all', 'Beginner Guide', 'Feeding', 'Water Management', 'Health', 'Equipment', 'Business'];
  
  const filteredPosts = filterCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === filterCategory);

  if (selectedPost) {
    return (
      <div className="py-12 bg-green-50 min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          <button 
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-2 text-green-700 hover:text-green-800 font-semibold mb-6"
          >
            <ChevronRight size={20} className="rotate-180" />
            Back to Blog
          </button>

          <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-80 object-cover" />
            <div className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {selectedPost.category}
                </span>
                <span className="text-gray-500 text-sm">{selectedPost.readTime}</span>
                <span className="text-gray-500 text-sm">{selectedPost.date}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">{selectedPost.title}</h1>
              <div className="flex items-center gap-3 mb-6 pb-6 border-b">
                <div className="w-12 h-12 bg-green-700 rounded-full flex items-center justify-center text-white font-bold">
                  {selectedPost.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{selectedPost.author}</p>
                  <p className="text-sm text-gray-500">DSL Farms Expert</p>
                </div>
              </div>
              <div className="prose max-w-none text-gray-700 leading-relaxed">
                <p className="text-lg mb-4">{selectedPost.excerpt}</p>
                <p>{selectedPost.content}</p>
                <p className="mt-4">
                  At DSL Farms, we believe in sharing knowledge to help Nigerian fish farmers succeed. 
                  For personalized advice or to purchase quality catfish and equipment, contact us at{' '}
                  <a href="tel:+2348067399860" className="text-green-700 underline">+234 806 739 9860</a> or{' '}
                  <a href="mailto:dslfarmslimited@gmail.com" className="text-green-700 underline">dslfarmslimited@gmail.com</a>.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-gray-600 font-semibold">Share:</span>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
                    <Share2 size={16} /> Facebook
                  </button>
                  <button className="bg-sky-500 text-white px-4 py-2 rounded-lg hover:bg-sky-600 transition flex items-center gap-2">
                    <Share2 size={16} /> Twitter
                  </button>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2">
                    <MessageCircle size={16} /> WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-green-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <BookOpen size={16} />
            Expert Insights
          </div>
          <h1 className="text-4xl font-bold text-green-800 mb-4">DSL Farms Blog</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Learn from our experts about catfish farming, aquaculture best practices, and business tips
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-lg transition font-semibold",
                filterCategory === cat
                  ? "bg-green-700 text-white"
                  : "bg-white text-gray-700 hover:bg-green-100"
              )}
            >
              {cat === 'all' ? 'All Posts' : cat}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map(post => (
            <article 
              key={post.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" 
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-yellow-500 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-xl font-bold text-green-800 mb-3 line-clamp-2 group-hover:text-green-600 transition">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-700 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {post.author.charAt(0)}
                    </div>
                    <span className="text-sm text-gray-600">{post.author}</span>
                  </div>
                  <button className="text-green-700 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-green-700 to-green-800 rounded-2xl p-8 md:p-12 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <BookOpen size={48} className="mx-auto mb-4 text-yellow-400" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-yellow-400">Subscribe to Our Newsletter</h2>
            <p className="text-green-100 mb-6">Get weekly tips on fish farming, exclusive offers, and industry insights delivered to your inbox.</p>
            <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-800 outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button type="submit" className="bg-yellow-500 hover:bg-yellow-400 text-green-800 font-bold px-6 py-3 rounded-lg transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// Blog Preview Section Component
function BlogPreviewSection() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <BookOpen size={16} />
            Latest Articles
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">From Our Blog</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Expert insights and tips to help you succeed in fish farming</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {latestPosts.map(post => (
            <Link 
              to={`/blog?id=${post.id}`}
              key={post.id}
              className="bg-green-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all group border border-green-100"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" 
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-yellow-500 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-green-800 mb-3 line-clamp-2 group-hover:text-green-600 transition">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">By {post.author}</span>
                  <span className="text-green-700 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read <ChevronRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link to="/blog" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-4 rounded-lg transition">
            <BookOpen size={20} />
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}

// Main App Component
export default function App() {
  return (
    <Router>
      <CartProvider>
        <div className="min-h-screen bg-white">
          <Header />
          <CartSidebar />
          <WhatsAppButton />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </Router>
  );
}
