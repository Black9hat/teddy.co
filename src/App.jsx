import { useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, Check, Heart, Menu, Minus, Plus,
  Search, ShieldCheck, ShoppingBag, Sparkles, Truck, X,
} from 'lucide-react';

const products = [
  { id: 1, name: 'Honey Bear', detail: 'The original cuddle buddy', price: 1890, category: 'Best friends', image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=85', color: 'peach', badge: 'Bestseller' },
  { id: 2, name: 'Mallow', detail: 'A cloud-soft little pal', price: 1490, category: 'Best friends', image: 'https://images.unsplash.com/photo-1562040506-a9b32cb51b94?auto=format&fit=crop&w=900&q=85', color: 'blue' },
  { id: 3, name: 'Biscuit & Bow', detail: 'Ready for a birthday hug', price: 2290, category: 'Gift sets', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=85', color: 'yellow', badge: 'Gift-ready' },
  { id: 4, name: 'Pocket Pookie', detail: 'Tiny bear, very big heart', price: 990, category: 'Little ones', image: 'https://images.unsplash.com/photo-1599623560574-39d485900c95?auto=format&fit=crop&w=900&q=85', color: 'lilac' },
  { id: 5, name: 'Cloud Nine', detail: 'The hug-you-back kind', price: 2490, category: 'Best friends', image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=85', color: 'green', badge: 'New' },
  { id: 6, name: 'The Sleepover Set', detail: 'Two bears, one cozy night', price: 3190, category: 'Gift sets', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=85', color: 'pink' },
];

const categories = ['All bears', 'Best friends', 'Little ones', 'Gift sets'];
const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export default function App() {
  const [category, setCategory] = useState('All bears');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderReady, setOrderReady] = useState(false);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All bears' || product.category === category;
    const matchesSearch = `${product.name} ${product.detail}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, query]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const addToCart = (product) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      return existing
        ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => setCart((items) => items
    .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
    .filter((item) => item.quantity > 0));

  const toggleFavorite = (id) => setFavorites((items) => items.includes(id)
    ? items.filter((item) => item !== id)
    : [...items, id]);

  const scrollToBears = () => {
    document.getElementById('bears')?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const finishCheckout = (event) => {
    event.preventDefault();
    setOrderReady(true);
  };

  return (
    <div className="shop-shell">
      <div className="announcement"><Sparkles size={14} /> Little hugs, delivered free on orders over ₹2,500 <Sparkles size={14} /></div>

      <header className="site-header">
        <button className="mobile-menu icon-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <a className="wordmark" href="#top" aria-label="Pookie and Co. home"><span className="wordmark__bear">🧸</span><span>pookie<span className="wordmark__amp">&</span>co.</span></a>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          <button onClick={scrollToBears}>Shop all</button>
          <button onClick={() => { setCategory('Gift sets'); scrollToBears(); }}>Gift sets</button>
          <a href="#our-story" onClick={() => setMenuOpen(false)}>Our little story</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-trigger" aria-label="Search bears" onClick={() => setSearchOpen(!searchOpen)}><Search size={20} /></button>
          <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Open bag, ${cartCount} items`}><ShoppingBag size={19} /><span>Bag</span><span className="bag-count">{cartCount}</span></button>
        </div>
        {searchOpen && <form className="search-popover" onSubmit={(event) => { event.preventDefault(); scrollToBears(); }}>
          <Search size={18} /><input autoFocus aria-label="Search products" placeholder="Find your new best friend..." value={query} onChange={(event) => setQuery(event.target.value)} /><button type="button" className="icon-button" aria-label="Close search" onClick={() => { setSearchOpen(false); setQuery(''); }}><X size={18} /></button>
        </form>}
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow"><span className="eyebrow__dot" /> Your new favorite feeling</p>
            <h1 id="hero-title">A little<br />more <span>lovable.</span></h1>
            <p className="hero__description">Ridiculously soft teddy bears for big feelings, slow mornings, and every I-miss-you in between.</p>
            <button className="button button--dark" onClick={scrollToBears}>Meet the bears <ArrowRight size={17} /></button>
            <div className="hero__note"><span className="hero__note-heart">♥</span><span>Made for keeping.<br /><strong>And keeping close.</strong></span></div>
            <button className="hero__scroll" onClick={scrollToBears} aria-label="Scroll to shop"><ArrowDown size={18} /></button>
          </div>
          <div className="hero__art" aria-label="A soft teddy bear from the Pookie collection">
            <div className="hero__sun" />
            <span className="floaty floaty--heart">♥</span><span className="floaty floaty--sparkle">✳</span><span className="floaty floaty--star">✦</span>
            <div className="hero__photo-wrap"><img className="hero__photo" src={products[0].image} alt="A cuddly teddy bear ready for a hug" /></div>
            <div className="hero__sticker"><span>softest<br />ever</span><Heart size={16} fill="currentColor" /></div>
            <div className="hero__caption"><span>Meet Honey</span><span>your hug, in bear form</span></div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Shop benefits">
          <div><Truck size={20} /><span>Free delivery over ₹2,500</span></div>
          <div><ShieldCheck size={20} /><span>Thoughtfully made, always</span></div>
          <div><Heart size={20} /><span>Packed with extra love</span></div>
        </section>

        <section className="collection section-wrap" id="bears">
          <div className="section-heading">
            <div><p className="eyebrow">A bear for every kind of day</p><h2>Find your <span>forever pal.</span></h2></div>
            <p className="section-heading__aside">Soft noses. Squishy paws.<br />Unreasonably good hugs.</p>
          </div>
          <div className="collection-toolbar">
            <div className="category-tabs" role="group" aria-label="Filter bears by category">
              {categories.map((item) => <button key={item} className={category === item ? 'category-tab category-tab--active' : 'category-tab'} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <span className="collection-count">{visibleProducts.length} fuzzy friends</span>
          </div>
          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map((product) => <article className="product" key={product.id}>
              <div className={`product__image product__image--${product.color}`}>
                <img src={product.image} alt={product.name} loading="lazy" />
                {product.badge && <span className="product__badge">{product.badge}</span>}
                <button className={`favorite-button ${favorites.includes(product.id) ? 'favorite-button--active' : ''}`} aria-label={favorites.includes(product.id) ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`} onClick={() => toggleFavorite(product.id)}><Heart size={18} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button>
                <button className="quick-add" onClick={() => addToCart(product)}><Plus size={16} /> Add to bag</button>
              </div>
              <div className="product__info"><div><h3>{product.name}</h3><p>{product.detail}</p></div><strong>{money(product.price)}</strong></div>
            </article>)}
          </div> : <div className="empty-results"><span>🧸</span><p>No bears found just yet. Try another search?</p><button className="text-button" onClick={() => { setQuery(''); setCategory('All bears'); }}>Show me all the bears <ArrowRight size={16} /></button></div>}
          <div className="collection__bottom"><span>Every bear comes with a little love note <Heart size={14} fill="currentColor" /></span><button className="text-button" onClick={() => { setCategory('All bears'); setQuery(''); }}>See the whole bear family <ArrowRight size={16} /></button></div>
        </section>

        <section className="story" id="our-story">
          <div className="story__illustration"><div className="story__orb"><span>🧸</span></div><span className="story__doodle story__doodle--one">✳</span><span className="story__doodle story__doodle--two">♥</span></div>
          <div className="story__copy"><p className="eyebrow">A soft spot for soft things</p><h2>Small bears.<br /><span>Big heart.</span></h2><p>We think the best gifts feel like someone remembered. So we make thoughtful little companions with soft paws, kind faces, and just the right amount of squish.</p><button className="text-button" onClick={scrollToBears}>Find your Pookie <ArrowRight size={16} /></button></div>
        </section>

        <section className="newsletter section-wrap">
          <div className="newsletter__icon">✳</div><div><p className="eyebrow">A tiny note from us</p><h2>Good things, <span>softly delivered.</span></h2><p>New bears, sweet surprises, and the occasional bear hug for your inbox.</p></div>
          <form className="newsletter__form" onSubmit={(event) => { event.preventDefault(); setNewsletterJoined(true); }}><label className="visually-hidden" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required disabled={newsletterJoined} /><button className="button button--coral" type="submit" aria-label={newsletterJoined ? 'Signed up for the newsletter' : 'Sign up for the newsletter'} disabled={newsletterJoined}>{newsletterJoined ? <Check size={18} /> : <ArrowRight size={18} />}</button><small>{newsletterJoined ? 'You’re on the list. A little lovely is headed your way.' : 'Just the lovely stuff. Promise.'}</small></form>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark__bear">🧸</span><span>pookie<span className="wordmark__amp">&</span>co.</span></a><p>Made for hugs. Made with heart.</p><span className="footer__copyright">© 2026 Pookie & Co.</span></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => { setCartOpen(false); setCheckoutOpen(false); setOrderReady(false); }}>
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}>
          <div className="cart-drawer__head"><div><p className="eyebrow">Your cuddle corner</p><h2 id="cart-title">Your bag <span>({cartCount})</span></h2></div><button className="icon-button" aria-label="Close bag" onClick={() => { setCartOpen(false); setCheckoutOpen(false); setOrderReady(false); }}><X size={22} /></button></div>
          {orderReady ? <div className="checkout-success"><span><Check size={26} /></span><p className="eyebrow">All the feels</p><h3>Your order is ready!</h3><p>This storefront is a preview and isn’t connected to live payments yet. Your bag is still right here when you’re ready.</p><button className="button button--dark" onClick={() => { setOrderReady(false); setCheckoutOpen(false); }}>Back to my bag <ArrowRight size={17} /></button></div> : <>
            <div className="cart-items">{cart.length ? cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div className="cart-item__details"><h3>{item.name}</h3><p>{money(item.price)}</p><div className="quantity-control"><button aria-label={`Remove one ${item.name}`} onClick={() => changeQuantity(item.id, -1)}><Minus size={13} /></button><span>{item.quantity}</span><button aria-label={`Add one ${item.name}`} onClick={() => changeQuantity(item.id, 1)}><Plus size={13} /></button></div></div><strong>{money(item.price * item.quantity)}</strong></div>) : <div className="cart-empty"><span>🧸</span><h3>Your bag is taking a nap.</h3><p>Let’s find it a cuddle buddy.</p><button className="text-button" onClick={() => { setCartOpen(false); scrollToBears(); }}>Shop the bears <ArrowRight size={16} /></button></div>}</div>
            {cart.length > 0 && <div className="cart-summary"><p><span>Subtotal</span><strong>{money(subtotal)}</strong></p><small>Delivery is on us over ₹2,500. Final delivery details at checkout.</small>{checkoutOpen ? <form className="checkout-form" onSubmit={finishCheckout}><h3>Where should we send the hugs?</h3><label>Your name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Delivery address<textarea name="address" autoComplete="street-address" rows="2" required /></label><button className="button button--dark" type="submit">Review my order <ArrowRight size={17} /></button><p className="checkout-note">This preview doesn’t process payments or save personal details.</p></form> : <button className="button button--dark cart-checkout" onClick={() => setCheckoutOpen(true)}>Checkout <ArrowRight size={17} /></button>}</div>}
          </>}
        </aside>
      </div>}
    </div>
  );
}