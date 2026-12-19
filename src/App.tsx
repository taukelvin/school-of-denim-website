import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  BRAND_INFO,
  CART_STORAGE_KEY,
  DEFAULT_STORE_CONFIG,
  STORE_CONFIG_STORAGE_KEY,
  type StoreConfig,
} from './config/brand';
import { CATALOGUE_PRODUCTS, type Product } from './data/catalogue';
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  type CartItem,
} from './utils/whatsapp';
import { APP_ROUTES, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CustomPage } from './pages/CustomPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
}

const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  [APP_ROUTES.home]: {
    title: 'School of Denim | Premium Denim Clothing in Zimbabwe',
    description:
      'Discover School of Denim, your destination for quality denim clothing in Zimbabwe. Explore our denim collection, custom denim options and unique styles.',
    canonicalPath: '/',
  },
  [APP_ROUTES.catalogue]: {
    title: 'Denim Clothing Catalogue | School of Denim Zimbabwe',
    description:
      'Explore the School of Denim catalogue featuring quality denim clothing and styles. Discover our collection and find denim that matches your style.',
    canonicalPath: '/catalogue',
  },
  [APP_ROUTES.custom]: {
    title: 'Custom Denim Clothing | Made to Your Style | School of Denim',
    description:
      'Explore custom denim clothing from School of Denim. Discover personalised denim options designed around your preferred style, fit and individuality.',
    canonicalPath: '/custom-denim',
  },
  [APP_ROUTES.story]: {
    title: 'Our Story | School of Denim Zimbabwe',
    description:
      'Discover the story behind School of Denim, our passion for denim and our commitment to bringing distinctive denim clothing and style to Zimbabwe.',
    canonicalPath: '/our-story',
  },
  [APP_ROUTES.contact]: {
    title: 'Contact School of Denim | Zimbabwe',
    description:
      'Get in touch with School of Denim for catalogue enquiries, custom denim requests and customer assistance. Connect with our team in Zimbabwe.',
    canonicalPath: '/contact',
  },
};

const LEGACY_HASH_REDIRECTS: Record<string, string> = {
  '#home': APP_ROUTES.home,
  '#shop': APP_ROUTES.catalogue,
  '#catalogue': APP_ROUTES.catalogue,
  '#custom': APP_ROUTES.custom,
  '#custom-denim': APP_ROUTES.custom,
  '#story': APP_ROUTES.story,
  '#our-story': APP_ROUTES.story,
  '#contact': APP_ROUTES.contact,
};

function loadStoreConfig(): StoreConfig {
  try {
    const raw = localStorage.getItem(STORE_CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_STORE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StoreConfig>;
    return {
      whatsappNumber: BRAND_INFO.officialWhatsAppDigits,
      instagramUrl: typeof parsed.instagramUrl === 'string' ? parsed.instagramUrl : '',
      tiktokUrl: typeof parsed.tiktokUrl === 'string' ? parsed.tiktokUrl : '',
      facebookUrl: typeof parsed.facebookUrl === 'string' ? parsed.facebookUrl : '',
    };
  } catch {
    return DEFAULT_STORE_CONFIG;
  }
}

function loadSavedBag(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; quantity: number }>;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = CATALOGUE_PRODUCTS.find((p) => p.id === entry.id);
        if (!product || product.isEnquiryOnly) return null;
        const qty = Math.max(1, Math.min(20, Number(entry.quantity) || 1));
        return { product, quantity: qty };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '').toLowerCase() || '/';
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => loadStoreConfig());
  const [bagItems, setBagItems] = useState<CartItem[]>(() => loadSavedBag());
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Redirect any legacy hash URLs (#shop, #custom, #story, #contact) to clean paths
  useEffect(() => {
    const legacyTarget = LEGACY_HASH_REDIRECTS[location.hash.toLowerCase()];
    if (legacyTarget) {
      navigate(legacyTarget, { replace: true });
    }
  }, [location.hash, navigate]);

  // Scroll to top when navigating between independent pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Update per-page SEO title, description, canonical URL, Open Graph & Twitter tags
  useEffect(() => {
    const normalized = normalizePathname(location.pathname);
    const seo = ROUTE_SEO[normalized] ?? {
      title: 'Page Not Found – School of Denim',
      description: 'The requested page could not be found on School of Denim.',
      canonicalPath: normalized,
      robots: 'noindex, nofollow',
    };
    const canonicalUrl = `${BRAND_INFO.domain}${seo.canonicalPath}`;

    document.title = seo.title;

    const upsertMeta = (selector: string, attr: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, content);
    };

    upsertMeta('meta[name="description"]', 'content', seo.description);
    upsertMeta('meta[name="robots"]', 'content', seo.robots ?? 'index, follow');
    upsertMeta('meta[property="og:url"]', 'content', canonicalUrl);
    upsertMeta('meta[property="og:title"]', 'content', seo.title);
    upsertMeta('meta[property="og:description"]', 'content', seo.description);
    upsertMeta('meta[name="twitter:url"]', 'content', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'content', seo.title);
    upsertMeta('meta[name="twitter:description"]', 'content', seo.description);
    upsertMeta('link[rel="canonical"]', 'href', canonicalUrl);
  }, [location.pathname]);

  // Persist bag to localStorage
  useEffect(() => {
    try {
      const compact = bagItems.map((item) => ({ id: item.product.id, quantity: item.quantity }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [bagItems]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const handleSaveStoreConfig = useCallback((next: StoreConfig) => {
    setStoreConfig(next);
    try {
      localStorage.setItem(STORE_CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSendWhatsApp = useCallback((message: string) => {
    const url = buildWhatsAppUrl(BRAND_INFO.officialWhatsAppDigits, message);
    if (!url) return;
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }, []);

  const handleAddToBag = useCallback(
    (product: Product, quantity = 1) => {
      if (product.isEnquiryOnly) {
        handleSendWhatsApp(buildProductEnquiryMessage(product, 1));
        return;
      }
      setBagItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
              : item,
          );
        }
        return [...prev, { product, quantity }];
      });
      showToast(`Added ${product.name} to bag`);
    },
    [handleSendWhatsApp, showToast],
  );

  const handleUpdateQuantity = useCallback((productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const handleClearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const handleWhatsAppProduct = useCallback(
    (product: Product, quantity = 1) => {
      handleSendWhatsApp(buildProductEnquiryMessage(product, quantity));
    },
    [handleSendWhatsApp],
  );

  const handleGeneralWhatsApp = useCallback(() => {
    handleSendWhatsApp(BRAND_INFO.defaultWhatsAppMessage);
  }, [handleSendWhatsApp]);

  const floatingWhatsAppHref = `${BRAND_INFO.officialWhatsAppBaseUrl}?text=${encodeURIComponent(
    BRAND_INFO.defaultWhatsAppMessage,
  )}`;

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#090B0D] text-white">
      <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route
            path={APP_ROUTES.home}
            element={
              <HomePage
                onViewProduct={setSelectedProduct}
                onAddToBag={(product) => handleAddToBag(product, 1)}
                onWhatsAppProduct={(product) => handleWhatsAppProduct(product, 1)}
                onGeneralWhatsApp={handleGeneralWhatsApp}
              />
            }
          />
          <Route
            path={APP_ROUTES.catalogue}
            element={
              <ShopPage
                onViewProduct={setSelectedProduct}
                onAddToBag={(product) => handleAddToBag(product, 1)}
                onWhatsAppProduct={(product) => handleWhatsAppProduct(product, 1)}
                onGeneralWhatsApp={handleGeneralWhatsApp}
              />
            }
          />
          <Route
            path={APP_ROUTES.custom}
            element={<CustomPage onSendWhatsApp={handleSendWhatsApp} />}
          />
          <Route
            path={APP_ROUTES.story}
            element={<StoryPage onGeneralWhatsApp={handleGeneralWhatsApp} />}
          />
          <Route
            path={APP_ROUTES.contact}
            element={
              <ContactPage
                storeConfig={storeConfig}
                onSaveStoreConfig={handleSaveStoreConfig}
                onSendWhatsApp={handleSendWhatsApp}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer storeConfig={storeConfig} onGeneralWhatsApp={handleGeneralWhatsApp} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onWhatsApp={handleWhatsAppProduct}
      />

      <CartDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onCheckoutWhatsApp={handleSendWhatsApp}
      />

      {/* Functional Floating WhatsApp Shortcut */}
      <a
        href={floatingWhatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${BRAND_INFO.founder} on WhatsApp at ${BRAND_INFO.officialPhoneDisplay}`}
        title={`WhatsApp ${BRAND_INFO.officialPhoneDisplay}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-[#051A0D] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-22 right-5 z-50 px-5 py-3 bg-[#171A1D] border border-white/[0.15] text-sm text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
