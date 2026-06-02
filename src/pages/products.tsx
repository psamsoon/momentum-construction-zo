import { ExternalLink, Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const frostSoft = "rgba(214, 235, 253, 0.12)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const products = [
  { title: "Bare Panel", description: "Durable and versatile bare panels for seamless construction and customization", image: "/assets/bare-panel.png", accent: "#ff801f" },
  { title: "HPL Panel", description: "Durable and stylish HPL panels with moisture, impact, and wear resistance", image: "/assets/hpl-panel.png", accent: "#3b9eff" },
  { title: "Aluminium Grille", description: "Lightweight and durable aluminum grilles for ventilation, security, and aesthetics", image: "/assets/aluminium.png", accent: "#11ff99" },
  { title: "Stringer", description: "Durable stringers for strong and stable raised flooring support", image: "/assets/stringer.png", accent: "#ffc53d" },
  { title: "Grommet", description: "Versatile grommets for safe and organized cable management", image: "/assets/grommet.png", accent: "#ff801f" },
  { title: "Cup Lifter", description: "Reliable cup lifter for easy and secure raised floor panel removal", image: "/assets/cup-lifter.png", accent: "#3b9eff" },
  { title: "Pedestal", description: "Durable pedestals for stable and adjustable raised flooring support", image: "/assets/pedestal.png", accent: "#11ff99" },
  { title: "C Channel Structure Raised Floor System", description: "Strong and stable C-channel raised floor system for heavy-duty support and durability", image: "/assets/c-channel.png", accent: "#ffc53d" },
  { title: "Closed Cell Insulation", description: "Efficient closed-cell insulation for superior thermal and moisture resistance", image: "/assets/cell.png", accent: "#ff801f" },
  { title: "Rockwool Insulation", description: "High-performance Rockwool insulation for fire resistance, soundproofing, and thermal efficiency", image: "/assets/rockwool-1.png", accent: "#3b9eff" },
  { title: "Service Outlet Box", description: "Versatile service outlet box for safe and convenient power and data access", image: "/assets/service-outlet.png", accent: "#11ff99" },
  { title: "Fire-Rated Metal Door", description: "Extensive selection of fire-rated metal doors, meeting stringent local compliance standards, including SCDF regulations and the Singapore Fire Code.", image: "/assets/metal-door.jpg", accent: "#ffc53d" },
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

export default function Products() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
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
              <a key={item} href={`/${item.toLowerCase().replace(/\s+/g, "-")}`} className={`font-[Inter,system-ui,sans-serif] text-[14px] tracking-[0.35px] text-[#f0f0f0]/80 transition hover:text-white ${item === "Products" ? "text-white" : ""}`}>
                {item}
              </a>
            ))}
          </nav>
          <a href="/contact-us" className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-4 py-2 font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0] transition hover:bg-white/10">
            Contact Us <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionLabel subtitle="Our Products" title="High-Quality Products" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <FrostCard key={product.title} className="overflow-hidden p-5">
              <div className="aspect-[4/3] overflow-hidden rounded-[18px] border border-[rgba(214,235,253,0.12)] bg-black">
                <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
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

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <FrostCard className="overflow-hidden p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Let's Build Something Great Together</p>
              <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-4xl font-normal leading-[0.98] tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">Let's Build Something Great Together</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">Have a project in mind? Get in touch with us today for expert solutions tailored to your needs.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="/contact-us" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90">CONTACT US</a>
                <a href="tel:+6592286558" className="rounded-full border border-[rgba(214,235,253,0.19)] px-5 py-3 text-sm text-[#f0f0f0] transition hover:bg-white/10">Call +65 92286558</a>
              </div>
            </div>
            <div className="space-y-4 rounded-[20px] border border-[rgba(214,235,253,0.12)] bg-white/[0.02] p-6">
              <div className="flex items-start gap-3 text-sm text-white/72"><MapPin className="mt-0.5 h-4 w-4 text-[#ff801f]" /> 27 Mandai Estate, #04-04 Innovation Place Tower 2, Singapore 729931</div>
              <div className="flex items-start gap-3 text-sm text-white/72"><Phone className="mt-0.5 h-4 w-4 text-[#3b9eff]" /> +65 92286558</div>
              <div className="flex items-start gap-3 text-sm text-white/72"><Mail className="mt-0.5 h-4 w-4 text-[#11ff99]" /> chris@momentumconstruction.sg</div>
            </div>
          </div>
        </FrostCard>
      </section>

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
    </main>
  );
}
