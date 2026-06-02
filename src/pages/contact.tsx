import { useState } from "react";
import { ExternalLink, Phone, Mail, MapPin, ArrowRight, Send } from "lucide-react";

const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const navItems = ["Home", "About Us", "Products", "Projects", "Clients", "Contact Us"];

function FrostCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] ${className}`} style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
      {children}
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate form submission
    setTimeout(() => {
      setStatus("sent");
      setFormData({ firstName: "", lastName: "", email: "", message: "" });
    }, 1000);
  };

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
              <a key={item} href={`/${item.toLowerCase().replace(/\s+/g, "-")}`} className={`font-[Inter,system-ui,sans-serif] text-[14px] tracking-[0.35px] text-[#f0f0f0]/80 transition hover:text-white ${item === "Contact Us" ? "text-white" : ""}`}>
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
          <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Contact Us</p>
          <h1 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">Get In Touch for Assistance</h1>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <FrostCard className="p-8">
            <h2 className="text-2xl font-normal tracking-[-0.03em] text-[#f0f0f0]">Momentum Construction Pte Ltd</h2>
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#ff801f] mt-1" />
                <div>
                  <p className="text-sm font-medium text-white/80">Office Address</p>
                  <p className="mt-1 text-sm text-white/60">27 Mandai Estate, #04-04 Innovation Place Tower 2, Singapore 729931</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-[#3b9eff] mt-1" />
                <div>
                  <p className="text-sm font-medium text-white/80">For Sales</p>
                  <p className="mt-1 text-sm text-white/60">Mr. Jean Christophe Li</p>
                  <a href="mailto:chris@momentumconstruction.sg" className="text-sm text-[#3b9eff] hover:underline">chris@momentumconstruction.sg</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-[#11ff99] mt-1" />
                <div>
                  <p className="text-sm font-medium text-white/80">For Projects</p>
                  <p className="mt-1 text-sm text-white/60">Mr. RajaRajan Moovendan</p>
                  <a href="mailto:rajan@momentumconstruction.sg" className="text-sm text-[#11ff99] hover:underline">rajan@momentumconstruction.sg</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#ffc53d] mt-1" />
                <div>
                  <p className="text-sm font-medium text-white/80">Phone</p>
                  <a href="tel:+6592286558" className="mt-1 text-sm text-[#ffc53d] hover:underline">+65 92286558</a>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <img src="/assets/contactus.png" alt="Contact Us" className="w-full rounded-[16px] opacity-90" />
            </div>
          </FrostCard>

          <FrostCard className="p-8">
            <h2 className="text-2xl font-normal tracking-[-0.03em] text-[#f0f0f0]">Request for Technical Expertise</h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-white/70">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="mt-2 w-full rounded-[8px] border border-[rgba(214,235,253,0.19)] bg-black/50 px-4 py-3 text-sm text-[#f0f0f0] placeholder-white/40 focus:border-[rgba(214,235,253,0.4)] focus:outline-none"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-white/70">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="mt-2 w-full rounded-[8px] border border-[rgba(214,235,253,0.19)] bg-black/50 px-4 py-3 text-sm text-[#f0f0f0] placeholder-white/40 focus:border-[rgba(214,235,253,0.4)] focus:outline-none"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white/70">Email *</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-2 w-full rounded-[8px] border border-[rgba(214,235,253,0.19)] bg-black/50 px-4 py-3 text-sm text-[#f0f0f0] placeholder-white/40 focus:border-[rgba(214,235,253,0.4)] focus:outline-none"
                  placeholder="Enter your email address"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/70">Message</label>
                <textarea
                  id="message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-2 w-full rounded-[8px] border border-[rgba(214,235,253,0.19)] bg-black/50 px-4 py-3 text-sm text-[#f0f0f0] placeholder-white/40 focus:border-[rgba(214,235,253,0.4)] focus:outline-none resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Sending..." : status === "sent" ? "Message Sent!" : "SUBMIT"}
                {status === "idle" && <Send className="h-4 w-4" />}
              </button>
              {status === "sent" && (
                <p className="text-sm text-[#11ff99]">Thank you! We'll get back to you soon.</p>
              )}
            </form>
          </FrostCard>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <FrostCard className="overflow-hidden p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Let's Build Something Great Together</p>
              <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-4xl font-normal leading-[0.98] tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">Let's Build Something Great Together</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">Have a project in mind? Get in touch with us today for expert solutions tailored to your needs.</p>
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
