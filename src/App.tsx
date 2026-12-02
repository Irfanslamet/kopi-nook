import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import cupLogo from '../untitled-assets/kopi-nook-cup-mark.png'
import heroCafe from '../untitled-assets/Gemini_Generated_Image_hvqvd6hvqvd6hvqv.jpg'
import coffeeBeans from '../untitled-assets/Gemini_Generated_Image_6wkduk6wkduk6wkd.jpg'
import coffeeCup from '../untitled-assets/Gemini_Generated_Image_9t7l6c9t7l6c9t7l.jpg'
import coffeePrint from '../untitled-assets/Gemini_Generated_Image_rcwzxhrcwzxhrcwz.jpg'

type Category = 'All' | 'Espresso' | 'Cold Brew' | 'Non-Coffee' | 'Pastry'

type MenuItem = {
  name: string
  description: string
  price: string
  rating: string
  badge: string
  category: Exclude<Category, 'All'>
  image: string
}

const categories: Category[] = ['All', 'Espresso', 'Cold Brew', 'Non-Coffee', 'Pastry']

const menuItems: MenuItem[] = [
  {
    name: 'Nook Signatures Cold Brew',
    description: 'A 16-hour cold brew made with Gayo Arabica, with naturally sweet palm sugar notes.',
    price: 'Rp 32.000',
    rating: '4.9',
    badge: "Barista's Pick",
    category: 'Cold Brew',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Oat Milk Velvet Latte',
    description: 'A double shot of espresso with silky steamed premium oat milk.',
    price: 'Rp 38.000',
    rating: '4.8',
    badge: 'Vegan',
    category: 'Espresso',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Kyoto Matcha Cream',
    description: 'Japanese Uji matcha shaken with fresh milk and whipped cream.',
    price: 'Rp 35.000',
    rating: '4.7',
    badge: 'Favorite',
    category: 'Non-Coffee',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Butter Croissant Flaky',
    description: 'A flaky pastry baked fresh with pure French butter.',
    price: 'Rp 24.000',
    rating: '4.9',
    badge: 'Freshly Baked',
    category: 'Pastry',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Gayo Honey Latte',
    description: 'A double Gayo shot mellowed with local honey and steamed milk.',
    price: 'Rp 36.000',
    rating: '4.9',
    badge: 'Local Favorite',
    category: 'Espresso',
    image: 'https://images.unsplash.com/photo-1762657440603-2afa5580eaf8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Vanilla Sea Salt Cold Brew',
    description: 'Smooth 16-hour cold brew, finished with house vanilla and a touch of sea salt.',
    price: 'Rp 35.000',
    rating: '4.8',
    badge: 'House-Made',
    category: 'Cold Brew',
    image: 'https://images.unsplash.com/photo-1771405317950-04de06a70166?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Strawberry Matcha Cloud',
    description: 'Uji matcha shaken with strawberry and a soft cap of fresh cream.',
    price: 'Rp 39.000',
    rating: '4.8',
    badge: 'Seasonal',
    category: 'Non-Coffee',
    image: 'https://images.unsplash.com/photo-1787559806015-90a4066a1678?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Spanish Latte',
    description: 'A rich double espresso with silky milk and a hint of sweet condensed milk.',
    price: 'Rp 36.000',
    rating: '4.7',
    badge: 'Crowd Favorite',
    category: 'Espresso',
    image: 'https://images.unsplash.com/photo-1550071555-917d67a1188f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Pain au Chocolat',
    description: 'A flaky, butter-rich pastry wrapped around dark chocolate batons.',
    price: 'Rp 28.000',
    rating: '4.9',
    badge: 'Freshly Baked',
    category: 'Pastry',
    image: 'https://images.unsplash.com/photo-1697378255496-ed9703180fd7?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Espresso Affogato',
    description: 'A scoop of vanilla bean gelato finished with a freshly pulled Gayo espresso.',
    price: 'Rp 32.000',
    rating: '4.8',
    badge: 'Sweet Finish',
    category: 'Espresso',
    image: 'https://images.unsplash.com/photo-1562037408-d1b741ccd19b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
]

const shopItems = [
  { name: 'Arabica Gayo Beans', detail: 'Whole bean · 250 g', price: 'Rp 125.000', image: coffeeBeans },
  { name: 'Nook Paper Cup', detail: 'Paper cup · 350 ml', price: 'Rp 85.000', image: 'https://images.unsplash.com/photo-1752757138024-0874ec408900?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { name: 'Drip Bag Collection', detail: 'Single origin · 5 sachet', price: 'Rp 65.000', image: 'https://images.unsplash.com/photo-1758221055075-f4e45396677f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
]

const locations = [
  {
    name: 'Senopati',
    address: '45 Senopati Street, Kebayoran Baru, South Jakarta',
    hours: 'Daily · 7:00 AM – 10:00 PM WIB',
    map: 'https://maps.google.com/?q=Kopi+Nook+Senopati+Jakarta',
  },
  {
    name: 'Dharmawangsa',
    address: '12 Dharmawangsa VI Street, South Jakarta',
    hours: 'Daily · 8:00 AM – 11:00 PM WIB',
    map: 'https://maps.google.com/?q=Kopi+Nook+Dharmawangsa+Jakarta',
  },
]

const galleryImages = [
  { src: heroCafe, alt: 'The warm interior of Kopi Nook' },
  { src: coffeeCup, alt: 'Kopi Nook paper cup packaging' },
  { src: coffeePrint, alt: 'Kopi Nook visual identity' },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4 4" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M19 10.1c0 5.2-7 11-7 11s-7-5.8-7-11a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [storyOpen, setStoryOpen] = useState(false)
  const [order, setOrder] = useState<string[]>([])
  const [notice, setNotice] = useState('')
  const toastTimer = useRef<number | undefined>(undefined)
  const storyDialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  useLayoutEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    document.documentElement.classList.add('reveal-ready')
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        currentObserver.unobserve(entry.target)
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' })

    revealElements.forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-ready')
    }
  }, [])

  useEffect(() => {
    const dialog = storyDialogRef.current
    if (!dialog) return
    if (storyOpen && !dialog.open) dialog.showModal()
    if (!storyOpen && dialog.open) dialog.close()
  }, [storyOpen])

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory
    const searchableText = `${item.name} ${item.description} ${item.category} ${item.badge}`.toLowerCase()
    return matchesCategory && searchableText.includes(query.trim().toLowerCase())
  })

  function notify(message: string) {
    setNotice(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setNotice(''), 2800)
  }

  function addToOrder(name: string) {
    setOrder((items) => [...items, name])
    notify(`${name} added to your order`)
  }

  function submitReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    notify('Your reservation request has been sent.')
  }

  return (
    <div className="paper-site" id="home">
      <div className="site-frame">
        <header className="site-header">
          <div className="header-note header-note-left">JAKARTA · INDONESIA<br />EST. 2025</div>
          <a className="brand-lockup" href="#home" aria-label="Kopi Nook, home">
            <img className="brand-mark" src={cupLogo} alt="" />
            <span className="brand-copy">
              <span className="brand-name">Kopi Nook</span>
              <span className="brand-description">COFFEE HOUSE · JAKARTA</span>
            </span>
          </a>
        </header>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#signature-menu">Menu</a>
          <button type="button" onClick={() => setStoryOpen(true)}>Our Story</button>
          <a href="#locations">Locations</a>
          <a className="site-nav-cta" href="#reserve">Book a Table <ArrowIcon /></a>
        </nav>

        <main>
          <section className="hero-section" aria-labelledby="hero-title">
            <div className="hero-kicker">
              <span>ARABICA · GAYO HIGHLANDS</span>
              <span className="kicker-star" aria-hidden="true">✦</span>
              <span>ROASTED IN JAKARTA</span>
            </div>
            <h1 className="hero-title" id="hero-title">
              <span className="sr-only">Kopi Nook</span>
              <span className="hero-title-track" aria-hidden="true">
                <span className="hero-title-group">
                  <span>KOPI</span><span className="title-emblem">✦</span><span>NOOK</span>
                </span>
                <span className="hero-title-group">
                  <span>KOPI</span><span className="title-emblem">✦</span><span>NOOK</span>
                </span>
              </span>
            </h1>
            <p className="hero-subtitle">A little nook for your everyday ritual</p>
            <div className="hero-photo">
              <img src={heroCafe} alt="The welcoming exterior of Kopi Nook" />
              <div className="hero-caption">
                <span className="caption-index">01 / OUR PLACE</span>
                <p>A place that feels like home, with coffee that makes you want to stay a little longer.</p>
                <a className="text-link light-link" href="#about">GET TO KNOW NOOK <ArrowIcon /></a>
              </div>
            </div>
            <div className="hero-award">
              <span className="award-rule" />
              <p>Recently poured with care <span aria-hidden="true">✦</span> Select organic Arabica</p>
              <span className="award-rule" />
            </div>
          </section>

          <section className="editorial-row menu-intro" id="menu" data-reveal>
            <div className="oversized-heading">
              <span className="section-index">01 / OUR TABLE</span>
              <h2>Menu</h2>
            </div>
            <div className="editorial-copy">
              <p>
                From bold espresso to 16-hour cold brew, every cup is made to be savored. Discover familiar flavors with a fresh twist in every brew.
              </p>
              <a className="text-link" href="#signature-menu">EXPLORE THE MENU <ArrowIcon /></a>
            </div>
            <figure className="menu-still-life">
              <img src={coffeeCup} alt="Kopi Nook paper cup with coffee beans" loading="lazy" />
              <figcaption>GOOD COFFEE, NO RUSH.</figcaption>
            </figure>
          </section>

          <section className="signature-menu" id="signature-menu">
            <div className="signature-heading">
              <div data-reveal>
                <span className="section-index">OUR SIGNATURE MENU</span>
                <h2>At the <em>table</em></h2>
              </div>
              <p>Familiar blends, thoughtfully selected ingredients, and a little surprise in every sip.</p>
            </div>
            <div className="menu-controls" data-reveal>
              <div className="category-list" role="group" aria-label="Filter menu categories">
                {categories.map((category) => (
                  <button
                    className={`category-pill${activeCategory === category ? ' is-active' : ''}`}
                    key={category}
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="search-field">
                <SearchIcon />
                <span className="sr-only">Search menu or ingredients</span>
                <input
                  type="search"
                  placeholder="Search menu or ingredients..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                {query && (
                  <button className="clear-search" type="button" onClick={() => setQuery('')} aria-label="Clear search">
                    ×
                  </button>
                )}
              </label>
            </div>
            {filteredItems.length > 0 ? (
              <div className="signature-list">
                {filteredItems.map((item, index) => (
                  <article className="signature-item" key={item.name}>
                    <span className="signature-number">{String(index + 1).padStart(2, '0')}</span>
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <div className="signature-item-copy">
                      <div className="signature-item-meta">
                        <span>{item.category} · {item.badge}</span>
                        <span><b aria-hidden="true">★</b> {item.rating}</span>
                      </div>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>
                    <span className="signature-price">{item.price}</span>
                    <button className="round-add" type="button" aria-label={`Add ${item.name} to your order`} onClick={() => addToOrder(item.name)}>+</button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="menu-empty-state" role="status">
                <span>No menu items found.</span>
                <button className="text-link" type="button" onClick={() => { setQuery(''); setActiveCategory('All') }}>
                  SHOW ALL <ArrowIcon />
                </button>
              </div>
            )}
            {order.length > 0 && (
              <button className="text-link order-summary-link" type="button" onClick={() => setCartOpen(true)}>
                VIEW YOUR ORDER ({order.length}) <ArrowIcon />
              </button>
            )}
          </section>

          <section className="reservation-strip" id="locations" data-reveal>
            <div className="reserve-title">
              <span className="reserve-script">Book now</span>
              <h2>Reserve</h2>
            </div>
            <div className="reserve-telephone">
              <span className="data-label">SAY HELLO</span>
              <a href="mailto:hello@kopinook.id">hello@kopinook.id</a>
              <a href="tel:+62215550125">+62 21 5550 125</a>
            </div>
            <div className="reserve-details">
              <div>
                <span className="data-label">OPENING TIMES</span>
                <p>Monday – Sunday<br />7:00 AM – 11:00 PM WIB</p>
              </div>
              <div>
                <span className="data-label">FIND YOUR NOOK</span>
                <p>Senopati · Dharmawangsa<br />South Jakarta, Indonesia</p>
              </div>
            </div>
            <div className="branch-list" aria-label="Kopi Nook locations">
              {locations.map((location, index) => (
                <a className="branch-link" href={location.map} target="_blank" rel="noreferrer" key={location.name}>
                  <span className="branch-number">0{index + 1}</span>
                  <PinIcon />
                  <span className="branch-copy"><strong>Kopi Nook · {location.name}</strong><span>{location.address}</span><small>{location.hours}</small></span>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </section>

          <section className="about-section" id="about">
            <div className="about-title" data-reveal>
              <span className="section-index">02 / OUR STORY</span>
              <p className="about-pretitle">Get to know us</p>
              <h2><span>Who</span><span>Are</span><span>We</span></h2>
            </div>
            <div className="about-copy" data-reveal>
              <p className="dropcap">
                Good coffee, good company, room to slow down.
              </p>
              <p>
                Gayo and Toraja beans, roasted with care in Jakarta.
              </p>
              <button className="text-link" type="button" aria-haspopup="dialog" aria-controls="story-dialog" onClick={() => setStoryOpen(true)}>
                OUR STORY <ArrowIcon />
              </button>
            </div>
            <figure className="about-image" data-reveal>
              <img src={coffeeBeans} alt="Select Arabica coffee beans for Kopi Nook" loading="lazy" />
              <figcaption>FROM THE FARM, WITH CARE.</figcaption>
            </figure>
          </section>

          <section className="special-section" aria-labelledby="special-title">
            <div className="special-heading" data-reveal>
              <span className="section-index">03 / IN SEASON</span>
              <h2 id="special-title"><span>Slow</span><span>Morning</span></h2>
              <div className="special-meta">
                <div><span className="data-label">EVERY WEEKEND</span><span>08:00 – 11:00</span></div>
                <div><span className="data-label">WHERE</span><span>At your nearest Nook</span></div>
              </div>
            </div>
            <div className="special-story" data-reveal>
              <div className="special-menu-list">
                <h3>This week at Nook</h3>
                {menuItems.slice(0, 2).map((item) => (
                  <article className="special-item" key={item.name}>
                    <img src={item.image} alt="" loading="lazy" />
                    <div><h4>{item.name}</h4><p>{item.description}</p></div>
                    <span>{item.price}</span>
                  </article>
                ))}
              </div>
              <blockquote className="barista-note">
                <span className="data-label">BARISTA'S NOTE</span>
                <p>“Good coffee takes its time. Let the aroma tell its story first.”</p>
                <cite>— Nara, Head Barista</cite>
              </blockquote>
            </div>
          </section>

          <section className="shop-section" id="shop">
            <div className="shop-heading" data-reveal>
              <div>
                <span className="section-index">04 / NOOK TO GO</span>
                <h2>Order<br />Online</h2>
              </div>
              <p>Your favorite little ritual, now ready to enjoy at home. Shop Nook coffee beans and everyday essentials.</p>
            </div>
            <div className="shop-list">
              {shopItems.map((item, index) => (
                <article className="shop-item" key={item.name} data-reveal>
                  <span className="shop-number">0{index + 1}</span>
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <div className="shop-item-name"><h3>{item.name}</h3><span>{item.detail}</span></div>
                  <span className="shop-price">{item.price}</span>
                  <button className="round-add" type="button" aria-label={`Add ${item.name} to your order`} onClick={() => addToOrder(item.name)}>+</button>
                </article>
              ))}
            </div>
          </section>

          <section className="booking-section" id="reserve">
            <div className="gallery-column" data-reveal>
              <div className="gallery-heading">
                <span className="section-index">A FEW MOMENTS AT NOOK</span>
                <h2>See you<br /><em>soon.</em></h2>
              </div>
              <div className="image-gallery">
                {galleryImages.map((image, index) => (
                  <figure className={`gallery-image gallery-image-${index + 1}`} key={image.alt}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                  </figure>
                ))}
              </div>
            </div>
            <div className="booking-form-wrap" data-reveal>
              <span className="section-index">05 / SAVE YOUR SEAT</span>
              <h2>Book<br />Now</h2>
              <p>We have a table ready for you. Share a few details and let us welcome you in.</p>
              <form className="booking-form" onSubmit={submitReservation}>
                <label>Name<input name="name" autoComplete="name" placeholder="Full name" required /></label>
                <label>Email<input name="email" type="email" autoComplete="email" placeholder="name@email.com" required /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+62" required /></label>
                <label>Party size<select name="guests" defaultValue="2" required><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5+ guests</option></select></label>
                <label>Date &amp; time<input name="datetime" type="datetime-local" required /></label>
                <button className="submit-button" type="submit">SEND RESERVATION <ArrowIcon /></button>
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-brand">
            <img className="footer-monogram" src={cupLogo} alt="" />
            <a href="#home">Kopi Nook</a>
            <p>COZY CORNER,<br />EXCEPTIONAL COFFEE.</p>
          </div>
          <div className="footer-column">
            <span className="data-label">PAGES</span>
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#locations">Locations</a>
            <a href="#about" aria-haspopup="dialog" aria-controls="story-dialog" onClick={(event) => { event.preventDefault(); setStoryOpen(true) }}>Our story</a>
          </div>
          <div className="footer-column">
            <span className="data-label">SOCIALS</span>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
            <a href="mailto:hello@kopinook.id">Email</a>
          </div>
          <div className="footer-column">
            <span className="data-label">FIND US</span>
            <span>Senopati &amp; Dharmawangsa<br />South Jakarta, Indonesia</span>
            <a href="tel:+62215550125">+62 21 5550 125</a>
          </div>
          <div className="footer-bottom">
            <span>© 2025 Kopi Nook Enterprise.</span>
            <span>MADE SLOWLY, IN JAKARTA.</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </footer>
      </div>

      <dialog
        ref={storyDialogRef}
        className="story-dialog"
        id="story-dialog"
        aria-labelledby="story-dialog-title"
        onClose={() => setStoryOpen(false)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            storyDialogRef.current?.close()
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) storyDialogRef.current?.close()
        }}
      >
        <button className="overlay-close story-dialog-close" type="button" aria-label="Close our story" onClick={() => storyDialogRef.current?.close()}>×</button>
        <span className="section-index">KOPI NOOK · JAKARTA</span>
        <h2 id="story-dialog-title">A little nook, built around good coffee.</h2>
        <p>Kopi Nook began with a simple idea: make thoughtful coffee and make room for people to pause.</p>
        <p>We source beans from Gayo and Toraja, roast with care in Jakarta, and welcome everyone to stay a little longer.</p>
        <div className="story-dialog-visit">
          <span className="data-label">FIND YOUR NOOK</span>
          <a className="text-link" href="#locations" onClick={() => storyDialogRef.current?.close()}>
            SENOPATI · DHARMAWANGSA <ArrowIcon />
          </a>
        </div>
      </dialog>

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <section className="cart-dialog" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}>
            <button className="overlay-close cart-close" type="button" aria-label="Close bag" onClick={() => setCartOpen(false)}>×</button>
            <span className="section-index">YOUR NOOK TO GO</span>
            <h2 id="cart-title">Your bag <em>({order.length})</em></h2>
            {order.length ? (
              <ul>{order.map((item, index) => <li key={`${item}-${index}`}><span>{item}</span><span>× 1</span></li>)}</ul>
            ) : (
              <p className="cart-empty">Your bag is empty for now.</p>
            )}
            <a className="text-link" href="#shop" onClick={() => setCartOpen(false)}>KEEP BROWSING <ArrowIcon /></a>
          </section>
        </div>
      )}

      <div className={`toast${notice ? ' is-visible' : ''}`} role="status" aria-live="polite">
        <span aria-hidden="true">✦</span>{notice}
      </div>
    </div>
  )
}

export default App
