import { ExternalLink, Phone, Mail, MapPin, ArrowRight, Award, Users, TrendingUp, CheckCircle } from "lucide-react";

const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const stats = [
  { number: "+15 Years", label: "Working Experience", icon: Award },
  { number: ">700,000 sqm", label: "Projects Completed", icon: TrendingUp },
];

const whyChoose = [
  {
    title: "Proven Track Record",
    description: "Over a decade of experience and 700,000+ sqm of successful installations underscore their capability to handle projects of any scale.",
    accent: "#ff801f"
  },
  {
    title: "Quality Assurance",
    description: "They partner with globally renowned manufacturers to source premium materials, ensuring durability, safety, and compliance with international standards.",
    accent: "#3b9eff"
  },
  {
    title: "Skilled Team",
    description: "Their certified technicians and project managers bring meticulous attention to detail, ensuring seamless execution from design to completion.",
    accent: "#11ff99"
  },
  {
    title: "Customer-Centric Approach",
    description: "Their certified technicians and project managers bring meticulous attention to detail, ensuring seamless execution from design to completion.",
    accent: "#ffc53d"
  },
  {
    title: "Singapore Compliance Expertise",
    description: "Tested in Singapore Lab (CISCA and MOB standards) and SCDF compliant.",
    accent: "#ff5900"
  },
  {
    title: "Complete Lifecycle Partner",
    description: "From Maintenance, floor replacement, retrofit works, floor alignment to disposal of used material.",
    accent: "#0081fd"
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

export default function About() {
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
              <a key={item} href={`/${item.toLowerCase().replace(/\s+/g, "-")}`} className={`font-[Inter,system-ui,sans-serif] text-[14px] tracking-[0.35px] text-[#f0f0f0]/80 transition hover:text-white ${item === "About Us" ? "text-white" : ""}`}>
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
        <div className="max-w-3xl">
          <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">About Momentum Construction Pte Ltd</p>
          <h1 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">We Provide Precision-Engineered Raised Floor Solutions</h1>
        </div>
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {stats.map((stat) => (
            <FrostCard key={stat.label} className="p-8">
              <stat.icon className="h-10 w-10 text-[#ff801f]" />
              <p className="mt-6 text-5xl font-normal tracking-[-0.05em] text-[#f0f0f0]">{stat.number}</p>
              <p className="mt-2 text-lg text-white/60">{stat.label}</p>
            </FrostCard>
          ))}
        </div>

        <FrostCard className="mt-10 overflow-hidden p-0">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-12">
              <h2 className="text-2xl font-normal tracking-[-0.03em] text-[#f0f0f0]">The Management team are pioneers in delivering precision-engineered raised floor solutions that redefine commercial and industrial spaces.</h2>
              <p className="mt-6 text-lg leading-8 text-white/68">
                With a steadfast commitment to excellence, innovation, and reliability, they have proudly completed over multiple Grade A Office raised floor projects for the past 15 years across Singapore, establishing themselves as trusted leaders in the construction industry.
              </p>
            </div>
            <div className="min-h-[320px] lg:min-h-full">
              <img src="/assets/about-us-hero.png" alt="About Momentum Construction" className="h-full w-full object-cover" />
            </div>
          </div>
        </FrostCard>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionLabel subtitle="Our Commitment" title="We Committed to Sustainability for Greener Future" />
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">
          At Momentum, we believe in building more than floors—we build trust. Our focus on sustainability drives us to adopt eco-friendly practices and energy-efficient systems, aligning with Singapore's vision for a greener future.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionLabel subtitle="Why Choose Momentum" title="We Have Proven Expertise & Quality Commitment" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item) => (
            <FrostCard key={item.title} className="p-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5" style={{ color: item.accent }} />
                <h3 className="text-lg font-normal tracking-[-0.02em] text-[#f0f0f0]">{item.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-white/62">{item.description}</p>
              <div className="mt-4 h-1 w-12 rounded-full" style={{ backgroundColor: item.accent }} />
            </FrostCard>
          ))}
        </div>

        <FrostCard className="mt-10 overflow-hidden p-0">
          <img src="/assets/about-us-list.png" alt="Why Choose Momentum" className="w-full" />
        </FrostCard>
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
