const categories = [
  { icon: "▦", name: "Development Boards", desc: "Arduino, ESP32, Raspberry Pi" },
  { icon: "◈", name: "Integrated Circuits", desc: "ICs, processors & semiconductors" },
  { icon: "⌁", name: "Resistors & Capacitors", desc: "Passive electronic components" },
  { icon: "◎", name: "Sensors & Modules", desc: "Sensors, displays & modules" },
  { icon: "⚙", name: "Robotics & Motors", desc: "Motors, drivers & accessories" },
  { icon: "ϟ", name: "Power Electronics", desc: "Power supplies & converters" },
];

const products = [
  { icon: "▦", name: "Arduino Uno R3 Development Board", category: "Development Boards", price: "Explore product", tag: "POPULAR" },
  { icon: "◉", name: "ESP32 WiFi Bluetooth Module", category: "Wireless Modules", price: "Explore product", tag: "TRENDING" },
  { icon: "◎", name: "HC-SR04 Ultrasonic Sensor", category: "Sensors", price: "Explore product", tag: "POPULAR" },
  { icon: "▤", name: "Electronic Components Kit", category: "Components", price: "Explore product", tag: "FEATURED" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* Announcement */}
      <div className="bg-blue-950 px-4 py-2 text-center text-xs font-medium text-white">
        Electronics Components | Development Boards | Institutional & Bulk Orders
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-5">

          <a href="#" className="shrink-0">
            <div className="text-3xl font-black tracking-tight text-blue-800">
              HGT<span className="text-slate-900">Global</span>
            </div>
            <div className="text-[9px] font-bold tracking-[3px] text-slate-500">
              ELECTRONICS & TECHNOLOGY
            </div>
          </a>

          <div className="hidden flex-1 md:flex">
            <input
              type="search"
              placeholder="Search by product name, model number, part number..."
              className="w-full rounded-l-lg border border-slate-300 px-5 py-3 text-sm outline-none focus:border-blue-600"
            />
            <button className="rounded-r-lg bg-blue-700 px-7 font-semibold text-white hover:bg-blue-800">
              Search
            </button>
          </div>

          <div className="ml-auto flex items-center gap-5 text-sm">
            <a href="#contact" className="hidden font-semibold sm:block">
              Business Enquiry
            </a>
            <a href="#contact" className="font-semibold">Account</a>
            <a href="#products" className="rounded-lg border border-slate-300 px-4 py-2 font-semibold">
              Cart (0)
            </a>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="px-5 pb-4 md:hidden">
          <input
            placeholder="Search electronic components..."
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm"
          />
        </div>

        {/* Navigation */}
        <nav className="bg-slate-950 text-white">
          <div className="mx-auto flex max-w-7xl gap-8 overflow-x-auto whitespace-nowrap px-5 py-3 text-sm font-medium">
            <a href="#" className="text-blue-300">Home</a>
            <a href="#categories" className="hover:text-blue-300">All Categories</a>
            <a href="#products" className="hover:text-blue-300">Products</a>
            <a href="#business" className="hover:text-blue-300">Bulk Orders</a>
            <a href="#business" className="hover:text-blue-300">Request a Quote</a>
            <a href="#contact" className="hover:text-blue-300">Contact Us</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

          <div>
            <div className="mb-6 inline-flex rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-xs font-bold tracking-widest text-blue-200">
              YOUR ELECTRONICS SOURCING PARTNER
            </div>

            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              Power Your Ideas.
              <span className="mt-2 block text-blue-300">
                Build the Future.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
              Discover development boards, integrated circuits, electronic
              components and technology solutions — all in one destination.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#categories" className="rounded-lg bg-blue-500 px-7 py-4 font-bold hover:bg-blue-400">
                Explore Products →
              </a>
              <a href="#business" className="rounded-lg border border-white/40 px-7 py-4 font-bold hover:bg-white/10">
                Bulk Enquiry
              </a>
            </div>

            <p className="mt-8 text-xs text-blue-200">
              For makers, engineers, educational institutions and industries.
            </p>
          </div>

          <div className="relative flex min-h-72 items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="absolute left-8 top-8 h-20 w-20 rounded-full bg-blue-400/20 blur-2xl" />
            <div className="relative text-center">
              <div className="text-8xl text-blue-300">⌘</div>
              <div className="mt-5 text-2xl font-black">HGTGlobal</div>
              <p className="mt-2 text-sm tracking-widest text-blue-200">
                COMPONENTS. CONNECTIONS. INNOVATION.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-7 px-6 py-8 sm:grid-cols-3">
          <div>
            <p className="font-bold">✓ Wide Product Range</p>
            <p className="mt-1 text-sm text-slate-500">Electronics and development solutions</p>
          </div>
          <div>
            <p className="font-bold">✓ Institutional Support</p>
            <p className="mt-1 text-sm text-slate-500">For colleges, labs and businesses</p>
          </div>
          <div>
            <p className="font-bold">✓ Bulk Requirements</p>
            <p className="mt-1 text-sm text-slate-500">Enquire for project-based sourcing</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10">
          <p className="text-xs font-bold tracking-[3px] text-blue-700">EXPLORE OUR CATALOGUE</p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">Shop by Category</h2>
          <p className="mt-3 text-sm text-slate-500">
            Find the right electronic components for your next project.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item) => (
            <a
              key={item.name}
              href="#products"
              className="group flex items-center gap-5 rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-4xl text-blue-700 group-hover:bg-blue-700 group-hover:text-white">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold group-hover:text-blue-700">{item.name}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{item.desc}</p>
              </div>
              <span className="ml-auto text-xl text-slate-400">→</span>
            </a>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[3px] text-blue-700">OUR COLLECTION</p>
              <h2 className="mt-3 text-3xl font-black">Featured Products</h2>
              <p className="mt-3 text-sm text-slate-500">
                Explore popular products from our catalogue.
              </p>
            </div>
            <a href="#categories" className="font-bold text-blue-700">Browse Categories →</a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article key={product.name} className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-xl">
                <div className="relative flex h-48 items-center justify-center bg-slate-100">
                  <span className="absolute left-4 top-4 rounded bg-blue-700 px-2 py-1 text-[10px] font-bold text-white">
                    {product.tag}
                  </span>
                  <span className="text-7xl text-blue-700">{product.icon}</span>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-500">{product.category}</p>
                  <h3 className="mt-2 min-h-12 font-bold leading-6">{product.name}</h3>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <a href="#contact" className="flex items-center justify-between font-bold text-blue-700">
                      {product.price}
                      <span>→</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-400">
            Product listings shown for design demonstration. Actual inventory and pricing will be connected later.
          </p>
        </div>
      </section>

      {/* Institutional Business */}
      <section id="business" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 rounded-3xl bg-blue-950 p-8 text-white md:grid-cols-2 md:p-14">
          <div>
            <p className="text-xs font-bold tracking-[3px] text-blue-300">FOR INSTITUTIONS & INDUSTRIES</p>
            <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
              Sourcing for Your Next Big Project?
            </h2>
            <p className="mt-5 leading-7 text-blue-100">
              Whether you need electronic components for research,
              prototyping, laboratories or large-scale projects,
              HGTGlobal aims to simplify your sourcing process.
            </p>
            <a href="#contact" className="mt-8 inline-block rounded-lg bg-white px-7 py-4 font-bold text-blue-950 hover:bg-blue-100">
              Request a Quotation →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {["Educational Institutions", "Research Laboratories", "Industrial Buyers", "Bulk Procurement"].map((item) => (
              <div key={item} className="flex min-h-28 items-center justify-center rounded-xl border border-white/15 bg-white/5 p-4 text-center text-sm font-bold">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Contact */}
      <section id="contact" className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-black">Let's Build Something Together.</h2>
          <p className="mt-4 text-slate-500">
            Have a product requirement or bulk enquiry? Connect with HGTGlobal.
          </p>
          <a href="mailto:YOUR-EMAIL@example.com" className="mt-7 inline-block rounded-lg bg-blue-700 px-8 py-4 font-bold text-white hover:bg-blue-800">
            Contact Our Team
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="text-2xl font-black">HGTGlobal</div>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Your electronics and technology sourcing destination.
            </p>
          </div>
          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-400">
              <a href="#">Home</a>
              <a href="#categories">Categories</a>
              <a href="#products">Products</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold">Business</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-400">
              <a href="#business">Bulk Orders</a>
              <a href="#business">Request a Quote</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold">Contact</h3>
            <p className="mt-4 text-sm text-slate-400">Email: YOUR-EMAIL@example.com</p>
            <p className="mt-2 text-sm text-slate-400">Phone: YOUR-PHONE</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © 2026 HGTGlobal. All rights reserved.
        </div>
      </footer>
    </main>
  );
}