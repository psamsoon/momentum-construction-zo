import { ExternalLink, Phone, Mail, MapPin, ArrowRight, Building2, ShieldCheck, Factory, BriefcaseBusiness, Award, Users, TrendingUp } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const stats = [
  { value: "+15 Years", label: "Working Experience", icon: TrendingUp },
  { value: ">700,000 sqm", label: "Projects Completed", icon: Award },
  { value: "Grade A Offices", label: "Successfully Completed", icon: Building2 },
  { value: "15+ Years", label: "Industry Leadership", icon: Users },
];

const whyChoose = [
  { title: "Proven Track Record", desc: "Over a decade of experience and 700,000+ sqm of successful installations underscore their capability to handle projects of any scale." },
  { title: "Quality Assurance", desc: "They partner with globally renowned manufacturers to source premium materials, ensuring durability, safety, and compliance with international standards." },
  { title: "Skilled Team", desc: "Their certified technicians and project managers bring meticulous attention to detail, ensuring seamless execution from design to completion." },
  { title: "Customer-Centric Approach", desc: "Their certified technicians and project managers bring meticulous attention to detail, ensuring seamless execution from design to completion." },
  { title: "Singapore Compliance Expertise", desc: "Tested in Singapore Lab (CISCA and MOB standards) and SCDF compliant." },
  { title: "Complete Lifecycle Partner", desc: "From Maintenance, floor replacement, retrofit works, floor alignment to disposal of used material." },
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

export default function AboutUs() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <Header />
      
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-14">
        <SectionLabel subtitle="About Us" title="We Provide Precision-Engineered Raised Floor Solutions" />
        
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <FrostCard key={stat.label} className="p-6">
              <stat.icon className="h-8 w-8 text-[#ff801f] mb-3" />
              <p className="text-3xl font-medium text-[#f0f0f0]">{stat.value}</p>
              <p className="mt-2 text-sm text-white/60">{stat.label}</p>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionLabel subtitle="About Momentum Construction Pte Ltd" title="About Momentum Pte Ltd" />
            <p className="mt-8 text-lg leading-8 text-white/72">
              The Management team are pioneers in delivering precision-engineered raised floor solutions that redefine commercial and industrial spaces.
            </p>
            <p className="mt-6 text-lg leading-8 text-white/72">
              With a steadfast commitment to excellence, innovation, and reliability, they have proudly completed over multiple Grade A Office raised floor projects for the past 15 years across Singapore, establishing themselves as trusted leaders in the construction industry.
            </p>
          </div>
          <FrostCard className="overflow-hidden p-0">
            <img src="/assets/about-us-hero.png" alt="About Us Hero" className="w-full h-auto object-cover" />
          </FrostCard>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <SectionLabel subtitle="Our Commitment" title="We Committed to Sustainability for Greener Future" />
        <p className="mt-8 max-w-3xl text-lg leading-8 text-white/72">
          At Momentum, we believe in building more than floors—we build trust. Our focus on sustainability drives us to adopt eco-friendly practices and energy-efficient systems, aligning with Singapore's vision for a greener future.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <SectionLabel subtitle="Why Choose Momentum" title="We Have Proven Expertise & Quality Commitment" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, idx) => (
            <FrostCard key={idx} className="p-6">
              <h3 className="text-xl font-medium text-[#f0f0f0]">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/62">{item.desc}</p>
            </FrostCard>
          ))}
        </div>
        <div className="mt-10">
          <FrostCard className="overflow-hidden p-0">
            <img src="/assets/about-us-list.png" alt="About Us List" className="w-full h-auto" />
          </FrostCard>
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
