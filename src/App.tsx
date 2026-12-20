import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  BRAND_INFO,
  CART_STORAGE_KEY,
} from './config/brand';
import { CATALOGUE_PRODUCTS, getVariantById, type Product, type ProductVariant } from './data/catalogue';
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  getCartItemKey,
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


function loadSavedBag(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; variantId?: string; quantity: number }>;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry): CartItem | null => {
        const product = CATALOGUE_PRODUCTS.find((p) => p.id === entry.id);
        if (!product || product.isEnquiryOnly) return null;
        const variant = getVariantById(product, entry.variantId);
        const qty = Math.max(1, Math.min(20, Number(entry.quantity) || 1));
        return { product, variant, quantity: qty };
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

  const [bagItems, setBagItems] = useState<CartItem[]>(() => loadSavedBag());
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedModal, setSelectedModal] = useState<{ product: Product; variant?: ProductVariant } | null>(null);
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
      const compact = bagItems.map((item) => ({
        id: item.product.id,
        variantId: item.variant?.id,
        quantity: item.quantity,
      }));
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
    (product: Product, quantity = 1, variant?: ProductVariant) => {
      const resolvedVariant = variant ?? getVariantById(product);
      const itemKey = getCartItemKey(product.id, resolvedVariant?.id);
      setBagItems((prev) => {
        const existing = prev.find(
          (item) => getCartItemKey(item.product.id, item.variant?.id) === itemKey,
        );
        if (existing) {
          return prev.map((item) =>
            getCartItemKey(item.product.id, item.variant?.id) === itemKey
              ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
              : item,
          );
        }
        return [...prev, { product, variant: resolvedVariant, quantity }];
      });
      const label = resolvedVariant ? `${product.name} (${resolvedVariant.colorName})` : product.name;
      showToast(`Added ${label} to bag`);
    },
    [showToast],
  );

  const handleUpdateQuantity = useCallback((itemKey: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          getCartItemKey(item.product.id, item.variant?.id) === itemKey
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((itemKey: string) => {
    setBagItems((prev) =>
      prev.filter((item) => getCartItemKey(item.product.id, item.variant?.id) !== itemKey),
    );
  }, []);

  const handleClearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const handleViewProduct = useCallback((product: Product, variant?: ProductVariant) => {
    setSelectedModal({ product, variant: variant ?? getVariantById(product) });
  }, []);

  const handleWhatsAppProduct = useCallback(
    (product: Product, quantity = 1, variant?: ProductVariant) => {
      const resolvedVariant = variant ?? getVariantById(product);
      handleSendWhatsApp(buildProductEnquiryMessage(product, quantity, resolvedVariant));
    },
    [handleSendWhatsApp],
  );

  const handleAddSingleToBag = useCallback(
    (product: Product, variant?: ProductVariant) => {
      handleAddToBag(product, 1, variant);
    },
    [handleAddToBag],
  );

  const handleWhatsAppSingleProduct = useCallback(
    (product: Product, variant?: ProductVariant) => {
      handleWhatsAppProduct(product, 1, variant);
    },
    [handleWhatsAppProduct],
  );

  const handleGeneralWhatsApp = useCallback(() => {
    handleSendWhatsApp(BRAND_INFO.defaultWhatsAppMessage);
  }, [handleSendWhatsApp]);

  const floatingWhatsAppHref = `${BRAND_INFO.officialWhatsAppBaseUrl}?text=${encodeURIComponent(
    BRAND_INFO.defaultWhatsAppMessage,
  )}`;

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-soft-black">
      <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route
            path={APP_ROUTES.home}
            element={
              <HomePage
                onViewProduct={handleViewProduct}
                onAddToBag={handleAddSingleToBag}
                onWhatsAppProduct={handleWhatsAppSingleProduct}
                onGeneralWhatsApp={handleGeneralWhatsApp}
              />
            }
          />
          <Route
            path={APP_ROUTES.catalogue}
            element={
              <ShopPage
                onViewProduct={handleViewProduct}
                onAddToBag={handleAddSingleToBag}
                onWhatsAppProduct={handleWhatsAppSingleProduct}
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
            element={<ContactPage onSendWhatsApp={handleSendWhatsApp} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer onGeneralWhatsApp={handleGeneralWhatsApp} />

      <ProductModal
        product={selectedModal?.product ?? null}
        initialVariant={selectedModal?.variant}
        onClose={() => setSelectedModal(null)}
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
        className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-[#051A0D] shadow-[0_8px_24px_rgba(23,28,27,0.20)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-black"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-22 right-5 z-50 px-5 py-3 bg-soft-black border border-seafoam/60 text-sm text-canvas shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
