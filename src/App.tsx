import React, { useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { GoogleTranslate } from './components/GoogleTranslate';
import { LiveChat } from './components/LiveChat';
import { 
  Search, 
  User, 
  ShoppingBag, 
  X, 
  Plus, 
  Minus, 
  Truck, 
  ShieldCheck, 
  Headphones, 
  Eye,
  Check,
  Menu,
  Mail,
  ArrowRight,
  Clock,
  Trash2,
  Sun,
  Moon,
  MessageSquare,
  Heart,
  CreditCard,
  Lock,
  PackageCheck,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
  ChevronRight,
  MapPin,
  Tag
} from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  salesCount: string;
  tag?: string;
  image: string;
  description: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'PREMIUM OVERSIZED TEE',
    category: 'Tops',
    price: 45.00,
    rating: 5,
    salesCount: '1.2k+ Sold',
    tag: 'NEW',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    description: 'Heavyweight 280GSM organic cotton shirt with dropped shoulders and relaxed silhouette.'
  },
  {
    id: 2,
    name: 'STRUCTURED LINEN CAP',
    category: 'Accessories',
    price: 35.00,
    rating: 4,
    salesCount: '850 Sold',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
    description: '6-panel unstructured strapback cap constructed from breathable premium French linen.'
  },
  {
    id: 3,
    name: 'UTILITY CARGO SHORT',
    category: 'Outerwear',
    price: 64.00,
    originalPrice: 80.00,
    rating: 5,
    salesCount: '2k+ Sold',
    tag: '-20%',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80',
    description: 'Durable cotton-twill shorts featuring ergonomic side cargo pockets and custom hardware.'
  },
  {
    id: 4,
    name: 'RELAXED OXFORD SHIRT',
    category: 'Tops',
    price: 78.00,
    rating: 5,
    salesCount: '500+ Sold',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    description: 'Classic button-down Oxford shirt garment-dyed for ultra-soft finish and lived-in feel.'
  },
  {
    id: 5,
    name: 'MINIMALIST LEATHER SNEAKER',
    category: 'Footwear',
    price: 120.00,
    rating: 5,
    salesCount: '3.1k+ Sold',
    tag: 'HOT',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    description: 'Italian full-grain calfskin leather low-top sneaker with stitched margom rubber outsole.'
  },
  {
    id: 6,
    name: 'HEAVYWEIGHT HOODIE',
    category: 'Outerwear',
    price: 95.00,
    rating: 5,
    salesCount: '1.8k+ Sold',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    description: 'Double-layered fleece hood with ribbed cuffs and fleece interior for maximum warmth.'
  },
  {
    id: 7,
    name: 'TAILORED CHINO PANT',
    category: 'Tops',
    price: 88.00,
    rating: 4,
    salesCount: '920 Sold',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
    description: 'Tapered fit chinos with comfortable stretch-cotton blend and clean welt pockets.'
  },
  {
    id: 8,
    name: 'CANVAS TRAVEL TOTE',
    category: 'Accessories',
    price: 52.00,
    rating: 5,
    salesCount: '1.5k+ Sold',
    tag: 'BESTSELLER',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    description: 'Heavy duty 18oz water-resistant canvas tote bag with reinforced leather handles.'
  }
];

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80';

const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  e.currentTarget.src = FALLBACK_IMAGE;
};

interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
}

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  image: string;
}

interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'In Transit' | 'Processing' | 'Delivered';
  paymentMethod: string;
  shippingAddress: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    country: string;
  };
}

interface ProductCardProps {
  key?: React.Key;
  product: Product; 
  index?: number;
  isFocused?: boolean;
  isWishlisted?: boolean;
  onAddToCart: (p: Product, size?: string) => void; 
  onQuickView: (p: Product) => void; 
  onToggleWishlist: (p: Product) => void;
  onCardClick?: (p: Product) => void;
}

function ProductCard({ 
  product, 
  index = 0,
  isFocused = false,
  isWishlisted = false,
  onAddToCart, 
  onQuickView,
  onToggleWishlist,
  onCardClick
}: ProductCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (isFocused && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isFocused]);

  return (
    <motion.div 
      ref={cardRef}
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08, ease: [0.215, 0.61, 0.355, 1] }}
      onClick={() => onCardClick?.(product)}
      className={`flex flex-col group bg-white dark:bg-stone-900 p-3 border transition-all duration-300 cursor-pointer relative ${
        isFocused 
          ? 'border-red-600 ring-2 ring-red-600/50 shadow-2xl scale-[1.02] z-10' 
          : 'border-stone-200 dark:border-stone-800 hover:border-stone-900 dark:hover:border-stone-100'
      }`}
    >
      {/* Product Image Box */}
      <div className="h-64 sm:h-72 bg-stone-100 dark:bg-stone-800 mb-4 relative overflow-hidden flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Tag Badge */}
        {product.tag && (
          <div className={`absolute top-2 left-2 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-white z-10 ${
            product.tag.includes('%') ? 'bg-red-600' : 'bg-stone-950 dark:bg-stone-800'
          }`}>
            {product.tag}
          </div>
        )}

        {/* Wishlist Heart Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-300 z-20 ${
            isWishlisted 
              ? 'bg-red-600 text-white shadow-lg' 
              : 'bg-white/80 dark:bg-stone-900/80 text-stone-700 dark:text-stone-200 hover:bg-white hover:text-red-600'
          }`}
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart size={14} className={isWishlisted ? 'fill-current' : ''} />
        </button>

        {/* Keyboard Focus Tag */}
        {isFocused && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 z-20 shadow-md animate-pulse">
            [Selected - Press Enter]
          </div>
        )}

        {/* Quick View Button Overlay */}
        <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white dark:bg-stone-900 text-stone-950 dark:text-white p-2.5 hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 transition-colors shadow-md flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider"
            title="Quick View"
          >
            <Eye size={14} />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Meta */}
      <div className="flex flex-col flex-1 justify-between">
        <div>
          <span className="text-[9px] font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500 block mb-1">
            {product.category}
          </span>
          <h3 className="font-black text-xs mb-1.5 uppercase tracking-tight text-stone-950 dark:text-stone-100 line-clamp-1">
            {product.name}
          </h3>

          {/* Star Rating & Sales */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex text-yellow-500 text-[10px]">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < product.rating ? 'text-yellow-500' : 'text-stone-300 dark:text-stone-700'}>★</span>
              ))}
            </div>
            <span className="text-[9px] text-stone-400 dark:text-stone-500 font-bold uppercase tracking-widest">
              ({product.salesCount})
            </span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex justify-between items-center pt-2 border-t border-stone-100 dark:border-stone-800">
          <div className="flex items-baseline gap-2">
            <span className={`font-black text-base ${product.originalPrice ? 'text-red-600' : 'text-stone-950 dark:text-stone-100'}`}>
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-stone-400 dark:text-stone-500 line-through font-bold">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="text-[10px] font-black uppercase tracking-widest border-b-2 border-stone-950 dark:border-stone-100 text-stone-950 dark:text-stone-100 hover:text-red-600 dark:hover:text-red-400 pb-0.5 transition-colors"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  
  // Persistent Local Storage States
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('essence_cart');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<number[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('essence_wishlist');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return [1, 5];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('essence_orders');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return [
      {
        id: '#ESS-8921',
        date: '2026-08-10',
        items: [
          {
            id: 1,
            name: 'PREMIUM OVERSIZED TEE',
            price: 45.00,
            quantity: 2,
            size: 'L',
            image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
          }
        ],
        subtotal: 90.00,
        discount: 0,
        total: 90.00,
        status: 'In Transit',
        paymentMethod: 'USDT TRC20',
        shippingAddress: {
          fullName: 'Alex Vance',
          email: 'kycprovider1@gmail.com',
          address: '742 Evergreen Terrace',
          city: 'San Francisco',
          country: 'United States'
        }
      }
    ];
  });

  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() => [
    PRODUCTS[0],
    PRODUCTS[4]
  ]);

  // UI Drawer & Modal States
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isLiveChatOpen, setIsLiveChatOpen] = useState<boolean>(false);
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [orderSuccess, setOrderSuccess] = useState<Order | null>(null);
  
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [quickViewQty, setQuickViewQty] = useState<number>(1);

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [focusedProductIndex, setFocusedProductIndex] = useState<number | null>(null);

  // Checkout Form State
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: 'Alex Vance',
    email: 'kycprovider1@gmail.com',
    address: '742 Evergreen Terrace',
    city: 'San Francisco',
    zipCode: '94107',
    country: 'United States',
    paymentMethod: 'USDT TRC20',
    promoCode: '',
  });
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);

  // Dark Mode preference initialization and persistence
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  React.useEffect(() => {
    localStorage.setItem('essence_cart', JSON.stringify(cart));
  }, [cart]);

  React.useEffect(() => {
    localStorage.setItem('essence_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  React.useEffect(() => {
    localStorage.setItem('essence_orders', JSON.stringify(orders));
  }, [orders]);

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Lock Body Scroll when drawers or modals are active
  React.useEffect(() => {
    const isAnyModalActive = isCartOpen || isCheckoutOpen || isAccountOpen || isWishlistOpen || quickViewProduct !== null || orderSuccess !== null;
    if (isAnyModalActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isCheckoutOpen, isAccountOpen, isWishlistOpen, quickViewProduct, orderSuccess]);

  const addToRecentlyViewed = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from Wishlist`);
        return prev.filter(id => id !== product.id);
      } else {
        showToast(`Added "${product.name}" to Wishlist`);
        return [...prev, product.id];
      }
    });
  };

  const handleQuickView = (product: Product) => {
    addToRecentlyViewed(product);
    setSelectedSize('M');
    setQuickViewQty(1);
    setQuickViewProduct(product);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    showToast('Thank you for subscribing to ESSENCE newsletter!');
    setNewsletterEmail('');
  };

  const categories = ['All', 'Tops', 'Outerwear', 'Footwear', 'Accessories'];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      product.name.toLowerCase().includes(query) || 
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      (product.tag && product.tag.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'sales') {
      const getNum = (str: string) => parseFloat(str.replace(/[^0-9.]/g, '')) * (str.includes('k') ? 1000 : 1);
      return getNum(b.salesCount) - getNum(a.salesCount);
    }
    return 0;
  });

  // Helper function to detect current responsive column count
  const getGridCols = () => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth >= 1024) return 4;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  // Keyboard Shortcuts Listener for Accessibility
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeElement = document.activeElement;
      const isTyping = activeElement && (
        activeElement.tagName === 'INPUT' || 
        activeElement.tagName === 'TEXTAREA' || 
        activeElement.tagName === 'SELECT' ||
        (activeElement as HTMLElement).isContentEditable
      );

      if (isTyping) {
        if (e.key === 'Escape') {
          (activeElement as HTMLElement).blur();
        }
        return;
      }

      // 'C' or 'c' -> Toggle Cart Drawer
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        setIsCartOpen(prev => !prev);
        return;
      }

      // 'S' or 's' -> Focus Search Input
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      // Arrow Key Navigation for Products & Modal Controls
      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(e.key)) {
        if (e.key === 'Escape') {
          setFocusedProductIndex(null);
          setIsCartOpen(false);
          setIsAccountOpen(false);
          setIsWishlistOpen(false);
          setIsCheckoutOpen(false);
          setQuickViewProduct(null);
          setOrderSuccess(null);
          return;
        }

        if (filteredProducts.length === 0) return;

        const cols = getGridCols();

        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setFocusedProductIndex(prev => (prev === null ? 0 : (prev + 1) % filteredProducts.length));
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setFocusedProductIndex(prev => (prev === null || prev === 0 ? filteredProducts.length - 1 : prev - 1));
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setFocusedProductIndex(prev => (prev === null ? 0 : Math.min(filteredProducts.length - 1, prev + cols)));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setFocusedProductIndex(prev => (prev === null ? 0 : Math.max(0, prev - cols)));
        } else if (e.key === 'Enter') {
          if (focusedProductIndex !== null && filteredProducts[focusedProductIndex]) {
            e.preventDefault();
            handleQuickView(filteredProducts[focusedProductIndex]);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredProducts, focusedProductIndex]);

  React.useEffect(() => {
    setFocusedProductIndex(null);
  }, [selectedCategory, searchQuery, sortBy]);

  const addToCart = (product: Product, size = 'M', quantity = 1) => {
    addToRecentlyViewed(product);
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id && item.size === size);
      if (existing) {
        return prevCart.map(item =>
          item.product.id === product.id && item.size === size 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prevCart, { product, quantity, size }];
    });
    showToast(`Added ${quantity}x "${product.name}" (${size}) to cart`);
  };

  const updateQuantity = (productId: number, size: string | undefined, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId && item.size === size) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const applyPromoCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutForm.promoCode.toUpperCase() === 'ESSENCE15') {
      setAppliedDiscount(0.15);
      showToast('15% Discount Code ESSENCE15 Applied!');
    } else {
      showToast('Invalid Promo Code. Try "ESSENCE15"');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const discountAmount = cartSubtotal * appliedDiscount;
    const totalAmount = cartSubtotal - discountAmount;
    const newOrderId = `#ESS-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: newOrderId,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        size: item.size || 'M',
        image: item.product.image
      })),
      subtotal: cartSubtotal,
      discount: discountAmount,
      total: totalAmount,
      status: 'Processing',
      paymentMethod: checkoutForm.paymentMethod,
      shippingAddress: {
        fullName: checkoutForm.fullName,
        email: checkoutForm.email,
        address: checkoutForm.address,
        city: checkoutForm.city,
        country: checkoutForm.country
      }
    };

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setOrderSuccess(newOrder);
    showToast(`Order ${newOrderId} placed successfully!`);
  };

  const wishlistProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans selection:bg-stone-900 selection:text-white transition-colors duration-300">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 bg-stone-950 dark:bg-stone-900 text-white px-6 py-3 font-bold text-xs uppercase tracking-widest shadow-2xl flex items-center gap-3 border-l-4 border-red-600 animate-bounce">
          <Check size={16} className="text-red-500" />
          <span>{notification}</span>
        </div>
      )}

      {/* Top Announcement Bar with Google Translator */}
      <div className="bg-stone-950 dark:bg-black text-stone-200 text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 border-b border-stone-800 dark:border-stone-900">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-stone-300 truncate">
            <span className="bg-red-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded">ESPAÑOL</span>
            <span className="truncate">⚡ IDIOMA PRINCIPAL: ESPAÑOL | ENVÍO GRATIS EN PEDIDOS +$100</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline-block text-[9px] text-stone-400 font-semibold">IDIOMA:</span>
            <GoogleTranslate />
          </div>
        </div>
      </div>

      {/* Header & Navigation */}
      <header className="sticky top-0 z-40 bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 transition-colors duration-300">
        {/* Slim Scroll Progress Bar */}
        <motion.div 
          className="h-1 bg-red-600 origin-left w-full absolute top-0 left-0 right-0 z-50 pointer-events-none"
          style={{ scaleX: scrollYProgress }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-8 lg:gap-12">
            <a href="#" className="text-2xl font-black tracking-tighter text-stone-950 dark:text-white hover:opacity-80 transition-opacity">
              ESSENCE.
            </a>
            
            {/* Desktop Navigation Menu */}
            <nav className="hidden md:flex items-center gap-6 text-[11px] font-bold uppercase tracking-widest text-stone-400 dark:text-stone-400">
              <a href="#" className="text-stone-950 dark:text-white border-b-2 border-stone-950 dark:border-white pb-0.5">Home</a>
              <a href="#products" onClick={() => setSelectedCategory('All')} className="hover:text-stone-950 dark:hover:text-white transition-colors">New Arrivals</a>
              <a href="#products" onClick={() => setSelectedCategory('Tops')} className="hover:text-stone-950 dark:hover:text-white transition-colors">Best Sellers</a>
              <a href="#products" onClick={() => setSelectedCategory('All')} className="hover:text-stone-950 dark:hover:text-white transition-colors">Categories</a>
              <a href="#products" onClick={() => setSelectedCategory('Outerwear')} className="text-red-600 font-black hover:text-red-700 transition-colors">Sale</a>
              <button onClick={() => setIsLiveChatOpen(true)} className="hover:text-stone-950 dark:hover:text-white transition-colors cursor-pointer uppercase font-bold text-[11px] tracking-widest text-stone-400">Support</button>
            </nav>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Input */}
            <div className="relative hidden sm:flex items-center">
              <Search size={14} className="absolute left-3 text-stone-400 dark:text-stone-500" />
              <input 
                ref={searchInputRef}
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH COLLECTION..." 
                className="pl-9 pr-8 py-2 bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-[10px] uppercase font-bold tracking-wider outline-none focus:ring-1 focus:ring-stone-900 dark:focus:ring-stone-100 w-36 lg:w-48 transition-all"
              />
              {!searchQuery ? (
                <span className="absolute right-2.5 text-[9px] font-mono font-bold bg-stone-200 dark:bg-stone-700 text-stone-500 dark:text-stone-300 px-1 py-0.2 rounded pointer-events-none">S</span>
              ) : (
                <button onClick={() => setSearchQuery('')} className="absolute right-2 text-stone-400 hover:text-stone-950 dark:hover:text-white">
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(prev => !prev)}
              className="p-2 rounded-full text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-700 transition-all flex items-center justify-center shrink-0"
              title={isDarkMode ? "Cambiar a Modo Claro (Light Mode)" : "Cambiar a Modo Oscuro (Dark Mode)"}
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? (
                <Sun size={18} className="text-yellow-400 transition-transform duration-300 rotate-0 hover:rotate-90" />
              ) : (
                <Moon size={18} className="text-stone-800 dark:text-stone-100 transition-transform duration-300 -rotate-12 hover:rotate-0" />
              )}
            </button>

            {/* Wishlist Trigger */}
            <button 
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 text-stone-900 dark:text-stone-100 hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center" 
              title="Wishlist"
            >
              <Heart size={20} className={wishlist.length > 0 ? 'text-red-600 fill-current' : ''} />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* User Profile / Account Modal Trigger */}
            <button 
              onClick={() => setIsAccountOpen(true)}
              className="text-stone-900 dark:text-stone-100 hover:text-stone-600 dark:hover:text-stone-300 transition-colors p-2 relative" 
              title="Account & Orders"
            >
              <User size={20} />
              {orders.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500"></span>
              )}
            </button>

            {/* Shopping Cart Trigger */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-stone-900 dark:text-stone-100 hover:text-stone-600 dark:hover:text-stone-300 transition-colors flex items-center gap-1"
              title="Cart (Press C)"
            >
              <ShoppingBag size={20} />
              <span className="hidden sm:inline-block text-[8px] font-mono font-bold bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 px-1 py-0.2 rounded text-stone-600 dark:text-stone-300">C</span>
              {totalCartItems > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-stone-900 dark:text-stone-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 px-6 py-4 flex flex-col gap-4 text-xs font-bold uppercase tracking-widest text-stone-600 dark:text-stone-300">
            <div className="relative flex items-center mb-2">
              <Search size={14} className="absolute left-3 text-stone-400 dark:text-stone-500" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH COLLECTION..." 
                className="w-full pl-9 pr-4 py-2 bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-[10px] uppercase font-bold tracking-wider outline-none"
              />
            </div>

            {/* Mobile Dark Mode Toggle */}
            <button 
              onClick={() => setIsDarkMode(prev => !prev)}
              className="flex items-center justify-between py-2 px-3 bg-stone-100 dark:bg-stone-800 rounded text-stone-900 dark:text-stone-100 text-xs font-bold uppercase tracking-wider"
            >
              <div className="flex items-center gap-2">
                {isDarkMode ? <Sun size={16} className="text-yellow-400" /> : <Moon size={16} className="text-stone-800 dark:text-stone-300" />}
                <span>{isDarkMode ? 'Modo Claro' : 'Modo Oscuro'}</span>
              </div>
              <span className="text-[10px] text-stone-400">{isDarkMode ? 'ACTIVADO' : 'DESACTIVADO'}</span>
            </button>

            <a href="#" className="text-stone-950 dark:text-white" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#products" onClick={() => { setSelectedCategory('All'); setMobileMenuOpen(false); }}>New Arrivals</a>
            <a href="#products" onClick={() => { setSelectedCategory('Tops'); setMobileMenuOpen(false); }}>Best Sellers</a>
            <a href="#products" onClick={() => { setSelectedCategory('All'); setMobileMenuOpen(false); }}>Categories</a>
            <a href="#products" className="text-red-600 font-black" onClick={() => { setSelectedCategory('Outerwear'); setMobileMenuOpen(false); }}>Sale</a>
            <button onClick={() => { setIsAccountOpen(true); setMobileMenuOpen(false); }} className="text-left text-stone-950 dark:text-white font-bold uppercase">My Account & Orders</button>
            <button onClick={() => { setIsWishlistOpen(true); setMobileMenuOpen(false); }} className="text-left text-stone-950 dark:text-white font-bold uppercase">Wishlist ({wishlist.length})</button>
            <a href="#footer" onClick={() => setMobileMenuOpen(false)}>Support</a>
          </div>
        )}
      </header>

      {/* Hero / Cover Section */}
      <section className="relative bg-stone-200 dark:bg-stone-900 min-h-[220px] lg:min-h-[260px] flex items-center overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 z-0">
          <div className="absolute right-0 top-0 w-full lg:w-3/5 h-full bg-stone-300 dark:bg-stone-800 transform -skew-x-6 translate-x-12 lg:translate-x-24 opacity-60 lg:opacity-100"></div>
          <div className="absolute right-12 lg:right-24 bottom-10 w-36 h-36 border border-stone-400/50 dark:border-stone-700/50 rounded-full opacity-40 scale-125 hidden sm:block"></div>
          <div className="absolute right-40 top-10 w-[225px] h-[250px] bg-stone-400/20 dark:bg-stone-600/10 rounded-full blur-[100px]"></div>
          <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full opacity-20 lg:opacity-35 mix-blend-multiply dark:mix-blend-overlay bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80')` }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 w-full py-8">
          <span className="inline-block text-[9px] sm:text-[10px] font-black tracking-[0.3em] uppercase text-stone-600 dark:text-stone-300 mb-2 bg-stone-300/60 dark:bg-stone-800/80 backdrop-blur-xs px-2 py-0.5">
            Summer Collection 2026
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-[0.95] tracking-tighter mb-3 text-stone-950 dark:text-white uppercase">
            ELEVATE YOUR<br/>EVERYDAY<br/>ESSENTIALS
          </h1>
          <p className="text-[10px] sm:text-xs text-stone-700 dark:text-stone-300 mb-4 max-w-xs leading-relaxed font-medium uppercase tracking-tight">
            Carefully crafted premium basics for the modern discerning individual. Quality over quantity.
          </p>
          <a 
            href="#products"
            onClick={() => setSelectedCategory('All')}
            className="inline-block bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-4 sm:px-5 py-2 font-black text-[10px] tracking-[0.15em] uppercase hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors shadow-xl active:scale-95"
          >
            Shop New Arrivals
          </a>
        </div>

        <div className="absolute right-8 bottom-4 hidden sm:flex flex-col items-end z-10 pointer-events-none">
          <span className="text-3xl font-black opacity-15 text-stone-950 dark:text-white leading-none">01.</span>
          <span className="text-[8px] font-black uppercase tracking-widest text-stone-600 dark:text-stone-400">Curated Edit</span>
        </div>
      </section>

      {/* Main Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* Keyboard Accessibility Hint Bar */}
        <div className="mb-6 px-4 py-2 bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-stone-900 dark:text-white font-black">ACCESSIBILITY SHORTCUTS:</span>
            <span><kbd className="px-1.5 py-0.5 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 font-mono text-stone-900 dark:text-stone-100">C</kbd> Toggle Cart</span>
            <span><kbd className="px-1.5 py-0.5 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 font-mono text-stone-900 dark:text-stone-100">S</kbd> Search</span>
            <span><kbd className="px-1.5 py-0.5 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 font-mono text-stone-900 dark:text-stone-100">← → ↑ ↓</kbd> Navigate Grid</span>
            <span><kbd className="px-1.5 py-0.5 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 font-mono text-stone-900 dark:text-stone-100">Enter</kbd> Quick View</span>
          </div>
          <span className="text-[9px] text-stone-400 dark:text-stone-500">Press ESC to close drawers/modals</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <h2 className="text-2xl font-black tracking-tighter uppercase text-stone-950 dark:text-white">Trending Now</h2>
            <div className="h-1 w-12 bg-red-600 mt-1"></div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-stone-200 dark:border-stone-800 pb-2 md:pb-0 md:border-none">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider transition-colors ${
                    selectedCategory === cat 
                      ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950' 
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal size={14} className="text-stone-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 outline-none border border-stone-200 dark:border-stone-700 rounded cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="sales">Best Selling</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
            <p className="font-bold text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">No products match your criteria.</p>
            <button 
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setSortBy('featured'); }}
              className="mt-4 text-xs font-black uppercase tracking-widest border-b-2 border-stone-950 dark:border-white text-stone-950 dark:text-white pb-0.5 hover:text-stone-600 dark:hover:text-stone-300"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product, idx) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                index={idx}
                isFocused={focusedProductIndex === idx}
                isWishlisted={wishlist.includes(product.id)}
                onAddToCart={(p) => addToCart(p, 'M', 1)} 
                onQuickView={handleQuickView} 
                onToggleWishlist={toggleWishlist}
                onCardClick={(p) => {
                  setFocusedProductIndex(idx);
                  addToRecentlyViewed(p);
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 dark:bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 max-w-2xl w-full p-6 sm:p-8 relative border-2 border-stone-950 dark:border-stone-700 shadow-2xl overflow-hidden">
            <button 
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-950 dark:hover:text-white p-1"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="h-64 sm:h-80 bg-stone-100 dark:bg-stone-800 relative">
                <img 
                  src={quickViewProduct.image} 
                  alt={quickViewProduct.name} 
                  onError={handleImageError}
                  className="w-full h-full object-cover" 
                />
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500">{quickViewProduct.category}</span>
                    <button
                      onClick={() => toggleWishlist(quickViewProduct)}
                      className="text-stone-400 hover:text-red-600 transition-colors"
                      title="Toggle Wishlist"
                    >
                      <Heart size={16} className={wishlist.includes(quickViewProduct.id) ? 'fill-current text-red-600' : ''} />
                    </button>
                  </div>

                  <h3 className="text-xl font-black uppercase tracking-tight text-stone-950 dark:text-white mb-2">{quickViewProduct.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-500 text-xs">★★★★★</div>
                    <span className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase">{quickViewProduct.salesCount}</span>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-300 uppercase tracking-tight mb-4 leading-relaxed font-medium">
                    {quickViewProduct.description}
                  </p>

                  {/* Size Selection */}
                  <div className="mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-stone-900 dark:text-stone-100 block mb-2">Select Size:</span>
                    <div className="flex gap-2">
                      {['S', 'M', 'L', 'XL'].map(sz => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`w-9 h-9 font-black text-xs uppercase border transition-all ${
                            selectedSize === sz 
                              ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 border-stone-950 dark:border-white' 
                              : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Selector */}
                  <div className="mb-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-stone-900 dark:text-stone-100 block mb-2">Quantity:</span>
                    <div className="flex items-center w-28 border border-stone-300 dark:border-stone-600">
                      <button 
                        onClick={() => setQuickViewQty(prev => Math.max(1, prev - 1))}
                        className="p-2 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-900 dark:text-white"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="flex-1 text-center font-bold text-xs">{quickViewQty}</span>
                      <button 
                        onClick={() => setQuickViewQty(prev => prev + 1)}
                        className="p-2 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-900 dark:text-white"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-2xl font-black text-stone-950 dark:text-white mb-4">${(quickViewProduct.price * quickViewQty).toFixed(2)}</div>
                  <button 
                    onClick={() => { 
                      addToCart(quickViewProduct, selectedSize, quickViewQty); 
                      setQuickViewProduct(null); 
                    }}
                    className="w-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 py-3.5 font-black text-xs uppercase tracking-widest hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors"
                  >
                    Add To Cart Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-stone-950/60 dark:bg-black/70 backdrop-blur-xs transition-opacity" onClick={() => setIsCartOpen(false)} />
          
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white dark:bg-stone-900 border-l border-stone-200 dark:border-stone-800 p-6 flex flex-col justify-between shadow-2xl text-stone-900 dark:text-stone-100">
              <div>
                <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-4 mb-6">
                  <h2 className="text-lg font-black uppercase tracking-tighter text-stone-950 dark:text-white">Your Shopping Cart ({totalCartItems})</h2>
                  <button onClick={() => setIsCartOpen(false)} className="text-stone-400 hover:text-stone-950 dark:hover:text-white">
                    <X size={20} />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="py-16 text-center text-stone-400 dark:text-stone-500">
                    <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
                    <p className="text-xs font-bold uppercase tracking-widest">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-2 custom-scrollbar">
                    {cart.map((item, idx) => (
                      <div key={`${item.product.id}-${item.size}-${idx}`} className="flex gap-4 p-3 bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700">
                        <img src={item.product.image} alt={item.product.name} onError={handleImageError} className="w-16 h-20 object-cover shrink-0" />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="font-bold text-[11px] uppercase tracking-tight line-clamp-1 text-stone-950 dark:text-stone-100">{item.product.name}</h4>
                              <button 
                                onClick={() => updateQuantity(item.product.id, item.size, -item.quantity)}
                                className="text-stone-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                            <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest block">Size: {item.size || 'M'}</span>
                            <span className="text-xs font-black text-stone-950 dark:text-white">${item.product.price.toFixed(2)}</span>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center border border-stone-300 dark:border-stone-600">
                              <button onClick={() => updateQuantity(item.product.id, item.size, -1)} className="p-1 hover:bg-stone-200 dark:hover:bg-stone-700">
                                <Minus size={12} />
                              </button>
                              <span className="px-3 text-xs font-bold">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.product.id, item.size, 1)} className="p-1 hover:bg-stone-200 dark:hover:bg-stone-700">
                                <Plus size={12} />
                              </button>
                            </div>
                            <span className="text-xs font-black text-stone-950 dark:text-white">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-stone-200 dark:border-stone-800 pt-6 mt-6">
                  <div className="flex justify-between text-sm font-black uppercase tracking-tight mb-2 text-stone-950 dark:text-white">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-stone-400 dark:text-stone-500 font-bold uppercase tracking-widest mb-6">
                    Shipping & taxes calculated at checkout. Free shipping over $100.
                  </p>
                  <button 
                    onClick={() => { setIsCheckoutOpen(true); setIsCartOpen(false); }}
                    className="w-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 py-4 font-black text-xs uppercase tracking-[0.2em] hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors shadow-lg flex items-center justify-center gap-2"
                  >
                    <CreditCard size={16} />
                    <span>Proceed To Checkout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Multi-Step Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 dark:bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 max-w-2xl w-full p-6 sm:p-8 relative border-2 border-stone-950 dark:border-stone-700 shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
            <button 
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-950 dark:hover:text-white p-1"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-stone-200 dark:border-stone-800">
              <Lock size={18} className="text-emerald-500" />
              <h2 className="text-xl font-black uppercase tracking-tight text-stone-950 dark:text-white">
                SSL SECURE CHECKOUT
              </h2>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-6">
              {/* Shipping Details */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-stone-900 dark:text-stone-100 mb-3 flex items-center gap-2">
                  <MapPin size={14} className="text-red-500" />
                  <span>1. Shipping Information</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-stone-400 block mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={checkoutForm.fullName} 
                      onChange={e => setCheckoutForm({...checkoutForm, fullName: e.target.value})}
                      className="w-full bg-stone-100 dark:bg-stone-800 p-2.5 text-xs font-bold outline-none border border-stone-200 dark:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-stone-400 block mb-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={checkoutForm.email} 
                      onChange={e => setCheckoutForm({...checkoutForm, email: e.target.value})}
                      className="w-full bg-stone-100 dark:bg-stone-800 p-2.5 text-xs font-bold outline-none border border-stone-200 dark:border-stone-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-stone-400 block mb-1">Delivery Address</label>
                    <input 
                      type="text" 
                      required
                      value={checkoutForm.address} 
                      onChange={e => setCheckoutForm({...checkoutForm, address: e.target.value})}
                      className="w-full bg-stone-100 dark:bg-stone-800 p-2.5 text-xs font-bold outline-none border border-stone-200 dark:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-stone-400 block mb-1">City</label>
                    <input 
                      type="text" 
                      required
                      value={checkoutForm.city} 
                      onChange={e => setCheckoutForm({...checkoutForm, city: e.target.value})}
                      className="w-full bg-stone-100 dark:bg-stone-800 p-2.5 text-xs font-bold outline-none border border-stone-200 dark:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-stone-400 block mb-1">Country</label>
                    <input 
                      type="text" 
                      required
                      value={checkoutForm.country} 
                      onChange={e => setCheckoutForm({...checkoutForm, country: e.target.value})}
                      className="w-full bg-stone-100 dark:bg-stone-800 p-2.5 text-xs font-bold outline-none border border-stone-200 dark:border-stone-700"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-stone-900 dark:text-stone-100 mb-3 flex items-center gap-2">
                  <CreditCard size={14} className="text-red-500" />
                  <span>2. Payment Gateway</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'Credit Card', label: 'Credit Card', tag: 'VISA/MC' },
                    { id: 'USDT TRC20', label: 'USDT TRC20', tag: 'STABLECOIN' },
                    { id: 'Bitcoin (BTC)', label: 'Bitcoin (BTC)', tag: 'CRYPTO' },
                    { id: 'Ethereum (ETH)', label: 'Ethereum (ETH)', tag: 'CRYPTO' },
                    { id: 'Solana (SOL)', label: 'Solana (SOL)', tag: 'CRYPTO' },
                    { id: 'USDC', label: 'USD Coin', tag: 'STABLECOIN' },
                    { id: 'Binance Pay', label: 'Binance Pay', tag: 'INSTANT' },
                    { id: 'Bybit Pay', label: 'Bybit Pay', tag: 'INSTANT' }
                  ].map(pm => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setCheckoutForm({...checkoutForm, paymentMethod: pm.id})}
                      className={`p-3 text-left border transition-all flex flex-col justify-between ${
                        checkoutForm.paymentMethod === pm.id 
                          ? 'border-red-600 bg-red-600/10 text-red-600 font-black' 
                          : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      <span className="text-[10px] font-black uppercase tracking-tight block">{pm.label}</span>
                      <span className="text-[8px] font-mono text-stone-400 block mt-1">{pm.tag}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Promo Code box */}
              <div className="p-3 bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center gap-2">
                <Tag size={14} className="text-stone-400" />
                <input 
                  type="text" 
                  placeholder="PROMO CODE (e.g. ESSENCE15)"
                  value={checkoutForm.promoCode}
                  onChange={e => setCheckoutForm({...checkoutForm, promoCode: e.target.value})}
                  className="flex-1 bg-transparent text-xs font-bold uppercase outline-none"
                />
                <button 
                  type="button"
                  onClick={applyPromoCode}
                  className="px-3 py-1.5 bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-[10px] font-black uppercase tracking-wider"
                >
                  Apply
                </button>
              </div>

              {/* Summary */}
              <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-1.5 text-xs font-bold uppercase">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal:</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-500 font-black">
                    <span>Discount (15%):</span>
                    <span>-${(cartSubtotal * appliedDiscount).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-500">
                  <span>Shipping:</span>
                  <span className="text-emerald-500 font-black">FREE</span>
                </div>
                <div className="flex justify-between text-base font-black text-stone-950 dark:text-white pt-2 border-t border-stone-200 dark:border-stone-800">
                  <span>Total Amount:</span>
                  <span>${(cartSubtotal * (1 - appliedDiscount)).toFixed(2)}</span>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 py-4 font-black text-xs uppercase tracking-[0.2em] hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors shadow-2xl"
              >
                Confirm & Pay Now
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Success Confirmation Modal */}
      {orderSuccess && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 max-w-md w-full p-8 text-center border-2 border-emerald-500 shadow-2xl relative">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/40">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-stone-950 dark:text-white mb-1">
              ORDER CONFIRMED!
            </h3>
            <span className="inline-block bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 px-3 py-1 font-mono font-black text-xs uppercase tracking-widest mb-4">
              {orderSuccess.id}
            </span>

            <p className="text-xs text-stone-600 dark:text-stone-300 uppercase tracking-tight mb-6 leading-relaxed">
              Thank you for shopping with ESSENCE. Your order has been registered and is being processed for expedited dispatch.
            </p>

            <div className="bg-stone-50 dark:bg-stone-800/60 p-4 border border-stone-200 dark:border-stone-700 text-left text-[10px] uppercase font-bold space-y-1 mb-6">
              <div className="flex justify-between"><span className="text-stone-400">Total Paid:</span><span>${orderSuccess.total.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-stone-400">Payment Method:</span><span>{orderSuccess.paymentMethod}</span></div>
              <div className="flex justify-between"><span className="text-stone-400">Recipient:</span><span>{orderSuccess.shippingAddress.fullName}</span></div>
            </div>

            <button 
              onClick={() => { setOrderSuccess(null); setIsAccountOpen(true); }}
              className="w-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 py-3.5 font-black text-xs uppercase tracking-widest hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors"
            >
              View Order History
            </button>
          </div>
        </div>
      )}

      {/* Account & Orders Modal */}
      {isAccountOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 dark:bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 max-w-2xl w-full p-6 sm:p-8 relative border-2 border-stone-950 dark:border-stone-700 shadow-2xl max-h-[85vh] overflow-y-auto custom-scrollbar">
            <button 
              onClick={() => setIsAccountOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-950 dark:hover:text-white p-1"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-200 dark:border-stone-800">
              <div className="w-10 h-10 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black flex items-center justify-center">
                <User size={20} />
              </div>
              <div>
                <h3 className="font-black text-base uppercase tracking-tight text-stone-950 dark:text-white">Alex Vance</h3>
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest block">kycprovider1@gmail.com</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-stone-900 dark:text-stone-100 mb-3 flex items-center gap-2">
                  <PackageCheck size={16} className="text-red-500" />
                  <span>Order History ({orders.length})</span>
                </h4>

                {orders.length === 0 ? (
                  <p className="text-xs text-stone-400 font-bold uppercase tracking-widest py-6 text-center">No past orders found.</p>
                ) : (
                  <div className="space-y-4">
                    {orders.map(ord => (
                      <div key={ord.id} className="p-4 bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700">
                        <div className="flex flex-wrap items-center justify-between border-b border-stone-200 dark:border-stone-700 pb-2 mb-3 gap-2">
                          <div>
                            <span className="font-mono font-black text-xs text-stone-950 dark:text-white mr-2">{ord.id}</span>
                            <span className="text-[9px] text-stone-400 font-bold uppercase">{ord.date}</span>
                          </div>
                          <span className="bg-emerald-500/20 text-emerald-500 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest border border-emerald-500/30">
                            {ord.status}
                          </span>
                        </div>

                        <div className="space-y-2 mb-3">
                          {ord.items.map((item, i) => (
                            <div key={i} className="flex items-center justify-between text-xs font-bold uppercase">
                              <div className="flex items-center gap-2">
                                <img src={item.image} alt={item.name} onError={handleImageError} className="w-8 h-10 object-cover" />
                                <span>{item.quantity}x {item.name} ({item.size})</span>
                              </div>
                              <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-stone-200 dark:border-stone-700 text-xs font-black uppercase">
                          <span className="text-stone-400">Paid via {ord.paymentMethod}</span>
                          <span>Total: ${ord.total.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 dark:bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 max-w-2xl w-full p-6 sm:p-8 relative border-2 border-stone-950 dark:border-stone-700 shadow-2xl max-h-[85vh] overflow-y-auto custom-scrollbar">
            <button 
              onClick={() => setIsWishlistOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-950 dark:hover:text-white p-1"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-stone-200 dark:border-stone-800">
              <Heart size={20} className="text-red-600 fill-current" />
              <h2 className="text-xl font-black uppercase tracking-tight text-stone-950 dark:text-white">
                YOUR WISHLIST ({wishlistProducts.length})
              </h2>
            </div>

            {wishlistProducts.length === 0 ? (
              <div className="py-12 text-center text-stone-400">
                <Heart size={40} className="mx-auto mb-3 opacity-30" />
                <p className="text-xs font-bold uppercase tracking-widest">No items in your wishlist</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wishlistProducts.map(product => (
                  <div key={product.id} className="flex gap-3 p-3 bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700">
                    <img src={product.image} alt={product.name} onError={handleImageError} className="w-16 h-20 object-cover shrink-0" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-[11px] uppercase tracking-tight line-clamp-1 text-stone-950 dark:text-stone-100">{product.name}</h4>
                        <span className="text-xs font-black text-stone-950 dark:text-white">${product.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <button
                          onClick={() => { addToCart(product); toggleWishlist(product); }}
                          className="text-[9px] font-black uppercase tracking-widest bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-2 py-1"
                        >
                          + Add To Cart
                        </button>
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="text-[9px] font-bold uppercase text-stone-400 hover:text-red-600"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recently Viewed Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 border-t border-stone-200 dark:border-stone-800">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-stone-950 dark:bg-stone-800 text-white">
              <Clock size={16} />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tighter uppercase text-stone-950 dark:text-white">Recently Viewed</h2>
              <span className="text-[10px] text-stone-400 dark:text-stone-500 font-bold uppercase tracking-widest block">
                Items clicked during your current session ({recentlyViewed.length})
              </span>
            </div>
          </div>

          {recentlyViewed.length > 0 && (
            <button 
              onClick={() => setRecentlyViewed([])}
              className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-stone-400 dark:text-stone-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              title="Clear Recently Viewed History"
            >
              <Trash2 size={12} />
              <span>Clear History</span>
            </button>
          )}
        </div>

        {recentlyViewed.length === 0 ? (
          <div className="bg-white dark:bg-stone-900 p-8 text-center border border-dashed border-stone-300 dark:border-stone-800">
            <Clock size={28} className="mx-auto text-stone-300 dark:text-stone-700 mb-2" />
            <p className="text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-stone-400">No recently viewed items in this session.</p>
            <p className="text-[10px] text-stone-400 dark:text-stone-500 uppercase tracking-wider mt-1">Explore products in the grid above to view them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {recentlyViewed.map((product) => (
              <div 
                key={product.id} 
                className="group bg-white dark:bg-stone-900 p-2.5 border border-stone-200 dark:border-stone-800 hover:border-stone-900 dark:hover:border-stone-100 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 sm:h-40 bg-stone-100 dark:bg-stone-800 mb-2 relative overflow-hidden flex items-center justify-center">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      onError={handleImageError}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button 
                      onClick={() => handleQuickView(product)}
                      className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                      title="Quick View"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500 block mb-0.5">{product.category}</span>
                  <h4 className="font-black text-[11px] uppercase tracking-tight text-stone-950 dark:text-white line-clamp-1 mb-1">{product.name}</h4>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-stone-100 dark:border-stone-800 mt-2">
                  <span className="font-black text-xs text-stone-950 dark:text-white">${product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="text-[9px] font-black uppercase tracking-widest text-stone-950 dark:text-white hover:text-red-600 dark:hover:text-red-400 border-b border-stone-950 dark:border-white pb-0.5"
                  >
                    + Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Trust Badges & Verified Payment Providers */}
      <section className="bg-stone-100 dark:bg-stone-900 border-y border-stone-200 dark:border-stone-800 py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Primary Guarantees Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-12 pb-8 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <Truck size={28} className="text-stone-900 dark:text-stone-100 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-950 dark:text-white">Global Shipping</span>
                <span className="text-[9px] text-stone-500 dark:text-stone-400 font-bold uppercase tracking-widest">Free on orders $100+</span>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-start">
              <ShieldCheck size={28} className="text-stone-900 dark:text-stone-100 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-950 dark:text-white">Secure Payments</span>
                <span className="text-[9px] text-stone-500 dark:text-stone-400 font-bold uppercase tracking-widest">SSL Encrypted checkout</span>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-start">
              <Headphones size={28} className="text-stone-900 dark:text-stone-100 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-950 dark:text-white">24/7 Support</span>
                <span className="text-[9px] text-stone-500 dark:text-stone-400 font-bold uppercase tracking-widest">Expert assistance daily</span>
              </div>
            </div>
          </div>

          {/* Official Payment Providers Logos Row */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-stone-900 dark:text-stone-100">
                  Official Payment Partners & Crypto Gateways
                </span>
              </div>
              <span className="text-[9px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">
                Instant Settlement • Verified Gateways
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {/* 1. Bitcoin */}
              <div className="group bg-white dark:bg-stone-950 p-3 border border-stone-200 dark:border-stone-800 hover:border-[#F7931A] transition-all duration-300 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md">
                <div className="h-7 flex items-center justify-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-[#F7931A] text-white font-black text-[11px] flex items-center justify-center shadow-xs">₿</div>
                  <span className="font-black text-xs tracking-tight text-[#F7931A]">BITCOIN</span>
                </div>
                <div className="mt-1 pt-1.5 border-t border-stone-100 dark:border-stone-900 w-full flex items-center justify-between text-[8px] font-mono font-bold uppercase text-stone-400">
                  <span>BTC</span>
                  <span className="text-emerald-500 font-black">✓</span>
                </div>
              </div>

              {/* 2. Ethereum */}
              <div className="group bg-white dark:bg-stone-950 p-3 border border-stone-200 dark:border-stone-800 hover:border-[#627EEA] transition-all duration-300 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md">
                <div className="h-7 flex items-center justify-center gap-1.5">
                  <svg className="w-4 h-4 fill-[#627EEA]" viewBox="0 0 24 24">
                    <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z"/>
                  </svg>
                  <span className="font-black text-xs tracking-tight text-[#627EEA]">ETHEREUM</span>
                </div>
                <div className="mt-1 pt-1.5 border-t border-stone-100 dark:border-stone-900 w-full flex items-center justify-between text-[8px] font-mono font-bold uppercase text-stone-400">
                  <span>ETH</span>
                  <span className="text-emerald-500 font-black">✓</span>
                </div>
              </div>

              {/* 3. Tether USDT */}
              <div className="group bg-white dark:bg-stone-950 p-3 border border-stone-200 dark:border-stone-800 hover:border-[#26A17B] transition-all duration-300 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md">
                <div className="h-7 flex items-center justify-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-[#26A17B] text-white font-black text-[10px] flex items-center justify-center shadow-xs">₮</div>
                  <span className="font-black text-xs tracking-tight text-[#26A17B]">USDT</span>
                </div>
                <div className="mt-1 pt-1.5 border-t border-stone-100 dark:border-stone-900 w-full flex items-center justify-between text-[8px] font-mono font-bold uppercase text-stone-400">
                  <span>TRC20/ERC20</span>
                  <span className="text-emerald-500 font-black">✓</span>
                </div>
              </div>

              {/* 4. Solana */}
              <div className="group bg-white dark:bg-stone-950 p-3 border border-stone-200 dark:border-stone-800 hover:border-[#14F195] transition-all duration-300 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md">
                <div className="h-7 flex items-center justify-center gap-1.5">
                  <div className="w-4 h-4 rounded bg-gradient-to-tr from-[#9945FF] via-[#14F195] to-[#00C2FF] flex items-center justify-center text-stone-950 font-black text-[9px]">S</div>
                  <span className="font-black text-xs tracking-tight text-stone-900 dark:text-stone-100">SOLANA</span>
                </div>
                <div className="mt-1 pt-1.5 border-t border-stone-100 dark:border-stone-900 w-full flex items-center justify-between text-[8px] font-mono font-bold uppercase text-stone-400">
                  <span>SOL</span>
                  <span className="text-emerald-500 font-black">✓</span>
                </div>
              </div>

              {/* 5. USD Coin */}
              <div className="group bg-white dark:bg-stone-950 p-3 border border-stone-200 dark:border-stone-800 hover:border-[#2775CA] transition-all duration-300 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md">
                <div className="h-7 flex items-center justify-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-[#2775CA] text-white font-black text-[10px] flex items-center justify-center shadow-xs">$</div>
                  <span className="font-black text-xs tracking-tight text-[#2775CA]">USDC</span>
                </div>
                <div className="mt-1 pt-1.5 border-t border-stone-100 dark:border-stone-900 w-full flex items-center justify-between text-[8px] font-mono font-bold uppercase text-stone-400">
                  <span>STABLECOIN</span>
                  <span className="text-emerald-500 font-black">✓</span>
                </div>
              </div>

              {/* 6. Binance */}
              <div className="group bg-white dark:bg-stone-950 p-3 border border-stone-200 dark:border-stone-800 hover:border-[#F0B90B] transition-all duration-300 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md">
                <div className="h-7 flex items-center justify-center gap-1.5">
                  <svg className="w-4 h-4 fill-[#F0B90B]" viewBox="0 0 24 24">
                    <path d="M12 0l4.33 4.33-2.17 2.17L12 4.33 9.84 6.5 7.67 4.33 12 0zm-7.67 7.67l2.17 2.17L4.33 12l-2.17-2.17 2.17-2.16zM12 8.67l3.33 3.33L12 15.33 8.67 12 12 8.67zm7.67-.99l2.16 2.16-2.16 2.17-2.17-2.17 2.17-2.16zM12 16.33l2.17 2.17L12 20.67l-4.33-4.33 2.17-2.17L12 16.33z"/>
                  </svg>
                  <span className="font-black text-xs tracking-tight text-[#F0B90B]">BINANCE</span>
                </div>
                <div className="mt-1 pt-1.5 border-t border-stone-100 dark:border-stone-900 w-full flex items-center justify-between text-[8px] font-mono font-bold uppercase text-stone-400">
                  <span>PAY</span>
                  <span className="text-emerald-500 font-black">✓</span>
                </div>
              </div>

              {/* 7. Bybit */}
              <div className="group bg-white dark:bg-stone-950 p-3 border border-stone-200 dark:border-stone-800 hover:border-[#F7A600] transition-all duration-300 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md">
                <div className="h-7 flex items-center justify-center gap-1">
                  <div className="w-3.5 h-3.5 bg-stone-900 dark:bg-stone-100 flex items-center justify-center rounded-xs">
                    <div className="w-1.5 h-1.5 bg-[#F7A600] rotate-45"></div>
                  </div>
                  <span className="font-black text-xs tracking-tight text-stone-950 dark:text-white">BYB<span className="text-[#F7A600]">I</span>T</span>
                </div>
                <div className="mt-1 pt-1.5 border-t border-stone-100 dark:border-stone-900 w-full flex items-center justify-between text-[8px] font-mono font-bold uppercase text-stone-400">
                  <span>PAY</span>
                  <span className="text-emerald-500 font-black">✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-stone-900 dark:bg-black text-white py-16 px-6 border-b border-stone-800 dark:border-stone-900">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-stone-800 text-stone-300 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
            <Mail size={12} className="text-red-500" />
            <span>VIP Insider Access</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
            JOIN THE ESSENCE CLUB
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 max-w-lg mb-8 font-medium uppercase tracking-tight leading-relaxed">
            Subscribe for 15% off your first order (use code <span className="text-white font-mono font-bold">ESSENCE15</span>), plus early access to limited drops and editorial guides.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input 
                type="email" 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="ENTER YOUR EMAIL ADDRESS..." 
                required
                className="w-full bg-stone-950 border-2 border-stone-700 focus:border-white text-white px-4 py-4 text-xs font-bold uppercase tracking-wider outline-none transition-colors placeholder:text-stone-600"
              />
            </div>
            <button 
              type="submit"
              className="bg-white text-stone-950 hover:bg-stone-200 px-8 py-4 font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shrink-0 active:scale-95 shadow-xl"
            >
              <span>Subscribe</span>
              <ArrowRight size={14} />
            </button>
          </form>
          <span className="text-[9px] text-stone-500 font-bold uppercase tracking-widest mt-4">
            No spam. Unsubscribe at any time with one click.
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="bg-stone-950 dark:bg-black text-white py-12 px-6 border-t border-stone-800 dark:border-stone-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-stone-800 dark:border-stone-900">
            <div className="flex flex-col gap-2 text-center md:text-left">
              <span className="text-2xl font-black tracking-tighter text-white">ESSENCE.</span>
              <span className="text-[9px] text-stone-500 uppercase tracking-widest font-bold">
                Elevate Your Everyday Essentials. Premium Minimalism.
              </span>
            </div>

            {/* Live Support & Telegram Channel */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-stone-400">
                Official Support
              </span>
              <div className="flex items-center gap-2.5">
                {/* Telegram */}
                <a 
                  href="https://t.me/essence_support" 
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram Support"
                  title="Telegram Official Channel (@essence_support)"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#229ED9]/20 hover:bg-[#229ED9] text-[#229ED9] hover:text-white border border-[#229ED9]/40 hover:border-[#229ED9] transition-all duration-300 font-bold text-[10px] uppercase tracking-wider group hover:scale-105 active:scale-95 shadow-xs"
                >
                  <svg className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                  <span>Telegram</span>
                </a>

                {/* Live Chat Button */}
                <button
                  onClick={() => setIsLiveChatOpen(true)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/40 hover:border-emerald-500 transition-all duration-300 font-bold text-[10px] uppercase tracking-wider group hover:scale-105 active:scale-95 shadow-xs"
                  title="Open 24/7 Live Support Chat"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:bg-white animate-pulse"></span>
                  <MessageSquare size={14} />
                  <span>Live Chat</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] text-stone-400 font-bold uppercase tracking-[0.2em]">
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
              <button onClick={() => showToast('Privacy Policy: All customer data encrypted.')} className="hover:text-white transition-colors">Privacy Policy</button>
              <button onClick={() => showToast('Terms: Standard e-commerce terms apply.')} className="hover:text-white transition-colors">Terms & Conditions</button>
              <button onClick={() => showToast('Shipping: Free express shipping on orders over $100.')} className="hover:text-white transition-colors">Shipping & Returns</button>
            </div>
            <span className="text-stone-500">© 2026 ESSENCE</span>
          </div>
        </div>
      </footer>

      {/* 24/7 Live Support Chat Component */}
      <LiveChat isOpen={isLiveChatOpen} onToggle={() => setIsLiveChatOpen(prev => !prev)} />

    </div>
  );
}
