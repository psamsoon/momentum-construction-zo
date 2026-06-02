import { ArrowRight, ExternalLink } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const products = [
  {
    title: "Bare Panel",
    description: "Also known as bare panels, forms the foundational component of a raised floor system—providing a sturdy platform for adding various surface finishes like HPL, carpet, ceramic, stone, or anti-static surfaces tailored to your specific needs.",
    image: "/assets/bare-panel.png",
    accent: "#ff801f",
  },
  {
    title: "HPL Panel",
    description: "Our HPL (High-Pressure Laminate) panels combine durability with style. These panels feature a robust core encased in high-pressure laminate, offering exceptional resistance to moisture, impact, and wear—perfect for high-traffic environments.",
    image: "/assets/hpl-panel.png",
    accent: "#3b9eff",
  },
  {
    title: "Aluminium Grille",
    description: "Lightweight and durable aluminum grilles for ventilation, security, and aesthetics",
    image: "/assets/aluminium.png",
    accent: "#11ff99",
  },
  {
    title: "Fire-Rated Metal Door",
    description: "Extensive selection of fire-rated metal doors, meeting stringent local compliance standards, including SCDF regulations and the Singapore Fire Code.",
    image: "/assets/metal-door.jpg",
    accent: "#ffc53d",
  },
  {
    title: "Stringer",
    description: "No maintenance required.",
    image: "/assets/stringer.png",
    accent: "#3b9eff",
  },
  {
    title: "Grommet",
    description: "Standard finishes and cut-out sizes available.",
    image: "/assets/grommet.png",
    accent: "#11ff99",
  },
  {
    title: "Cup Lifter",
    description: "Standard finishes available – Zinc Plated.",
    image: "/assets/cup-lifter.png",
    accent: "#ff801f",
  },
  {
    title: "Pedestal",
    description: "string to connect",
 image: "/assets/pedestal.png",
    accent: "#ffc53d",
  },
];

const navItems = ["Home", "About Us", "Products", "Projects", "Clients", "Contact Us"];

function SectionLabel({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="max-w-3xl">
      <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">{subtitle}</p>
      <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">{title}</h2>
    </div>
  );
}

function FrostCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] ${className}`} style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
      {children}
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(214,235,253,0.19)] bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <img src="/assets/logo.jpeg" alt="Momentum Construction" className="h-10 w-10 rounded-full object-cover ring-1 ring-[rgba(214,235,253,0.19)]" />
          <div>
            <p className="font-[Inter,system-ui,sans-serif] text-[10px] uppercase tracking-[0.35em] text-white/45">Momentum</p>
            <p className="font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0]">Construction Pte Ltd</p>
          </div>
        </div>
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item} href={`/${item.toLowerCase().replace(/\s+/g, "-")}`} className="font-[Inter,system-ui,sans-serif] text-[14px] tracking-[0.35px] text-[#f0f0f0]/80 transition hover:text-white">
              {item}
            </a>
          ))}
        </nav>
        <a href="/contact-us" className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-4 py-2 font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0] transition hover:bg-white/10">
          Contact Us <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[rgba(214,235,253,0.19)] bg-black/90">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <img src="/assets/footer-logo.png" alt="Momentum footer logo" className="h-14 w-auto opacity-90" />
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/58">Momentum Construction Pte Ltd • © 2025 All rights reserved.</p>
          </div>
          <div className="grid gap-3 text-sm text-white/66 md:text-right">
            <span>27 Mandai Estate, #04-04 Innovation Place Tower 2, Singapore 729931</span>
            <span>+65 92286558</span>
            <span>chris@momentumconstruction.sg</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Products() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <Header />
      
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-14">
        <SectionLabel subtitle="Our Products" title="High-Quality Products Tailored to Your Need" />
        <p className="mt-8 max-w-3xl text-lg leading-8 text-white/72">
          Explore our extensive range of precision-engineered raised floor systems. From foundational bare panels to specialized components, each product is designed to meet the highest standards of quality, durability, and performance.
        </p>
        
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => (
            <FrostCard key={index} className="overflow-hidden p-4">
              <div className="aspect-[4/3] overflow-hidden rounded-[18px] border border-[rgba(214,235,253,0.12)] bg-black">
                <img src={product.image} alt={product.title} className="h-full w-full object-contain" />
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/45">Product</p>
                <h3 className="mt-2 text-xl font-normal tracking-[-0.03em] text-[#f0f0f0]">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{product.description}</p>
                <div className="mt-4 h-1 w-16 rounded-full" style={{ backgroundColor: product.accent }} />
              </div>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <FrostCard className="p-8 text-center">
          <h2 className="text-3xl font-[Domaine_Display,serif] tracking-[-0.05em] text-[#f0f0f0]">Let's Build Something Great Together</h2>
          <p className="mt-4 text-lg text-white/72">Have a project in mind? Get in touch with us today for expert solutions tailored to your needs.</p>
          <a href="/contact-us" className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-white/90">CONTACT US</a>
        </FrostCard>
      </section>

      <Footer />
    </main>
  );
}
