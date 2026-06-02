import { Link } from "react-router-dom";
import { ExternalLink, Phone, Mail, MapPin, ArrowRight, Building2, ShieldCheck, Factory, BriefcaseBusiness } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const products = [
  {
    title: "Bare Panel",
    description: "Durable and versatile bare panels for seamless construction and customization",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/Bare-Panel.png",
    accent: "#ff801f",
  },
  {
    title: "HPL Panel",
    description: "Durable and stylish HPL panels with moisture, impact, and wear resistance",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/HPL-Panel.png",
    accent: "#3b9eff",
  },
  {
    title: "Aluminium Grille",
    description: "Lightweight and durable aluminum grilles for ventilation, security, and aesthetics",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/Aluminium.png",
    accent: "#11ff99",
  },
  {
    title: "Fire-Rated Metal Door",
    description: "Extensive selection of fire-rated metal doors, meeting stringent local compliance standards, including SCDF regulations and the Singapore Fire Code.",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/05/metal-door.jpg",
    accent: "#ffc53d",
  },
];

const clients = [
  "https://momentumconstruction.sg/wp-content/uploads/2025/03/ST-Engineering.png",
  "https://momentumconstruction.sg/wp-content/uploads/2025/03/SHMZ.png",
  "https://momentumconstruction.sg/wp-content/uploads/2025/03/Penta-ocean.png",
  "https://momentumconstruction.sg/wp-content/uploads/2025/03/Keppel.png",
  "https://momentumconstruction.sg/wp-content/uploads/2025/05/SINOHYDRO.png",
];

const projects = [
  {
    title: "Integrated Waste Management Facility (IWMF)",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/IWMF.png",
  },
  {
    title: "New ICA Office",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/ICA.png",
  },
  {
    title: "Tuas Water Reclamation Plant (TWRP)",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/TWRP.png",
  },
];

const footerBadges = [
  "https://momentumconstruction.sg/wp-content/uploads/2025/04/biz-Safe.png",
  "https://momentumconstruction.sg/wp-content/uploads/2025/04/SGBC.png",
  "https://momentumconstruction.sg/wp-content/uploads/2025/03/BCA.png",
  "https://momentumconstruction.sg/wp-content/uploads/2025/04/ISO.png",
];

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
  { name: "Products", path: "/products" },
  { name: "Projects", path: "/projects" },
  { name: "Clients", path: "/clients" },
  { name: "Contact Us", path: "/contact-us" },
];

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

export default function MomentumHome() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <header className="sticky top-0 z-50 border-b border-[rgba(214,235,253,0.19)] bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <img src="https://momentumconstruction.sg/wp-content/uploads/2025/04/MMT-Logo.jpeg" alt="Momentum Construction" className="h-10 w-10 rounded-full object-cover ring-1 ring-[rgba(214,235,253,0.19)]" />
            <div>
              <p className="font-[Inter,system-ui,sans-serif] text-[10px] uppercase tracking-[0.35em] text-white/45">Momentum</p>
              <p className="font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0]">Construction Pte Ltd</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path} className="font-[Inter,system-ui,sans-serif] text-[14px] tracking-[0.35px] text-[#f0f0f0]/80 transition hover:text-white">
                {item.name}
              </Link>
            ))}
          </nav>
          <Link to="/contact-us" className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-4 py-2 font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0] transition hover:bg-white/10">
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-4 py-2 text-[12px] text-white/75">
              Singapore's Raised Floor Specialist for Grade A Offices & Data Centers
            </div>
            <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3.5rem,8vw,6rem)] font-normal leading-[0.96] tracking-[-0.05em] text-[#f0f0f0]">
              Singapore's Raised Floor Specialist for Grade A Offices & Data Centers
            </h1>
            <p className="mt-6 max-w-2xl font-[Inter,system-ui,sans-serif] text-lg leading-8 text-white/68">
              With 15+ years of expertise, our management team pioneers precision-engineered raised floor solutions, transforming commercial and industrial spaces across Singapore.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="rounded-full bg-white px-5 py-3 font-[Inter,system-ui,sans-serif] text-sm font-medium text-black transition hover:bg-white/90">View Projects</Link>
              <Link to="/products" className="rounded-full border border-[rgba(214,235,253,0.19)] px-5 py-3 font-[Inter,system-ui,sans-serif] text-sm font-medium text-[#f0f0f0] transition hover:bg-white/10">View Products</Link>
            </div>
          </div>
          <FrostCard className="overflow-hidden p-0">
            <div className="grid h-full gap-0 md:grid-cols-2">
              <div className="border-b border-[rgba(214,235,253,0.12)] p-5 md:border-b-0 md:border-r">
                <div className="flex items-center gap-3 text-white/80"><Building2 className="h-5 w-5 text-[#ff801f]" /> Grade A Offices</div>
                <p className="mt-3 text-sm leading-6 text-white/60">Premium raised floor systems built for commercial interiors.</p>
              </div>
              <div className="border-b border-[rgba(214,235,253,0.12)] p-5 md:border-b-0">
                <div className="flex items-center gap-3 text-white/80"><Factory className="h-5 w-5 text-[#3b9eff]" /> Data Centers</div>
                <p className="mt-3 text-sm leading-6 text-white/60">Solutions for demanding technical environments.</p>
              </div>
              <div className="border-b border-[rgba(214,235,253,0.12)] p-5 md:border-b-0 md:border-r">
                <div className="flex items-center gap-3 text-white/80"><ShieldCheck className="h-5 w-5 text-[#11ff99]" /> Certified Compliance</div>
                <p className="mt-3 text-sm leading-6 text-white/60">Built to meet SCDF regulations and the Singapore Fire Code.</p>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-white/80"><BriefcaseBusiness className="h-5 w-5 text-[#ffc53d]" /> 15+ Years</div>
                <p className="mt-3 text-sm leading-6 text-white/60">Trusted by leading organizations across Singapore.</p>
              </div>
            </div>
          </FrostCard>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[...footerBadges].map((src) => (
            <div key={src} className="flex items-center justify-center rounded-2xl border border-[rgba(214,235,253,0.12)] bg-white/[0.02] p-4" style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
              <img src={src} className="max-h-14 object-contain opacity-90" alt="Certification badge" />
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionLabel subtitle="Our Products" title="High-Quality Products Tailored to Your Need" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <FrostCard key={product.title} className="overflow-hidden p-4">
              <div className="aspect-[4/3] overflow-hidden rounded-[18px] border border-[rgba(214,235,253,0.12)] bg-black">
                <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/45">Product</p>
                <h3 className="mt-2 text-2xl font-normal tracking-[-0.04em] text-[#f0f0f0]">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{product.description}</p>
                <div className="mt-4 h-1 w-16 rounded-full" style={{ backgroundColor: product.accent }} />
              </div>
            </FrostCard>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/products" className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-6 py-3 text-sm text-[#f0f0f0] transition hover:bg-white/10">
            View All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="about-us" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionLabel subtitle="About Us" title="About Momentum Construction" />
          <FrostCard className="p-6 md:p-8">
            <p className="max-w-3xl text-lg leading-8 text-white/72">
              With 15+ years of expertise, our management team pioneers precision-engineered raised floor solutions, transforming commercial and industrial spaces across Singapore.
            </p>
            <Link to="/about-us" className="mt-6 inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-5 py-3 text-sm text-[#f0f0f0] transition hover:bg-white/10">
              Learn more <ExternalLink className="h-4 w-4" />
            </Link>
          </FrostCard>
        </div>
      </section>

      <section id="clients" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionLabel subtitle="Our Clients" title="Trusted by Industry Leaders Across Singapore" />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {clients.map((src) => (
            <FrostCard key={src} className="flex items-center justify-center p-6">
              <img src={src} className="max-h-16 object-contain opacity-90" alt="Client logo" />
            </FrostCard>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/clients" className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-6 py-3 text-sm text-[#f0f0f0] transition hover:bg-white/10">
            View All Clients <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionLabel subtitle="Our Projects" title="Latest Ongoing Projects" />
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/64">With 15+ years of expertise, our management team pioneers precision-engineered raised floor solutions, transforming commercial and industrial spaces across Singapore.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <FrostCard key={project.title} className="overflow-hidden p-4">
              <div className="aspect-[4/3] overflow-hidden rounded-[18px] border border-[rgba(214,235,253,0.12)] bg-black">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-4 text-xl font-normal tracking-[-0.03em] text-[#f0f0f0]">{project.title}</h3>
            </FrostCard>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-6 py-3 text-sm text-[#f0f0f0] transition hover:bg-white/10">
            Explore All Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="contact-us" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <FrostCard className="overflow-hidden p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Let's Build Something Great Together</p>
              <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[0.98] tracking-[-0.05em] md:text-6xl">Let's Build Something Great Together</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">Have a project in mind? Get in touch with us today for expert solutions tailored to your needs.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="mailto:chris@momentumconstruction.sg" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90">CONTACT US</a>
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
              <img src="https://momentumconstruction.sg/wp-content/uploads/2025/03/Momentum-Footer-Logo.png" alt="Momentum footer logo" className="h-14 w-auto opacity-90" />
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
