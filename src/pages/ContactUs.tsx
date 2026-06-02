import { ArrowRight, Phone, Mail, MapPin, Clock } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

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

export default function ContactUs() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <Header />
      
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-14">
        <SectionLabel subtitle="Contact Us" title="Let's Build Something Great Together" />
        <p className="mt-8 max-w-3xl text-lg leading-8 text-white/72">
          Have a project in mind? Get in touch with us today for expert solutions tailored to your needs.
        </p>
        
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <FrostCard className="p-8">
            <h3 className="text-2xl font-medium text-[#f0f0f0] mb-8">Get in Touch</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[rgba(255,128,31,0.15)] flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-[#ff801f]" />
                </div>
                <div>
                  <p className="font-medium text-[#f0f0f0]">Office Address</p>
                  <p className="text-white/62 mt-1">27 Mandai Estate, #04-04 Innovation Place Tower 2, Singapore 729931</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[rgba(59,158,255,0.15)] flex items-center justify-center">
                  <Phone className="h-5 w-5 text-[#3b9eff]" />
                </div>
                <div>
                  <p className="font-medium text-[#f0f0f0]">Phone</p>
                  <a href="tel:+6592286558" className="text-white/62 mt-1 hover:text-white transition">+65 92286558</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[rgba(17,255,153,0.15)] flex items-center justify-center">
                  <Mail className="h-5 w-5 text-[#11ff99]" />
                </div>
                <div>
                  <p className="font-medium text-[#f0f0f0]">Email</p>
                  <a href="mailto:chris@momentumconstruction.sg" className="text-white/62 mt-1 hover:text-white transition">chris@momentumconstruction.sg</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[rgba(255,197,61,0.15)] flex items-center justify-center">
                  <Clock className="h-5 w-5 text-[#ffc53d]" />
                </div>
                <div>
                  <p className="font-medium text-[#f0f0f0]">Business Hours</p>
                  <p className="text-white/62 mt-1">Mon - Fri: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </FrostCard>

          <FrostCard className="p-8">
            <h3 className="text-2xl font-medium text-[#f0f0f0] mb-8">Send Us a Message</h3>
            
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full rounded-lg border border-[rgba(214,235,253,0.19)] bg-black/40 px-4 py-3 text-[#f0f0f0] placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#3b9eff]/50"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full rounded-lg border border-[rgba(214,235,253,0.19)] bg-black/40 px-4 py-3 text-[#f0f0f0] placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#3b9eff]/50"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Phone</label>
                <input 
                  type="tel" 
                  className="w-full rounded-lg border border-[rgba(214,235,253,0.19)] bg-black/40 px-4 py-3 text-[#f0f0f0] placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#3b9eff]/50"
                  placeholder="+65"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full rounded-lg border border-[rgba(214,235,253,0.19)] bg-black/40 px-4 py-3 text-[#f0f0f0] placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#3b9eff]/50 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button 
                type="submit"
                className="w-full rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-white/90"
              >
                Send Message
              </button>
            </form>
          </FrostCard>
        </div>
      </section>

      <Footer />
    </main>
  );
}
