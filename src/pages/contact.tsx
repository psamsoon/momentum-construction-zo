import { Phone, Mail, MapPin, Clock } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

function FrostCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] ${className}`} style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
      {children}
    </div>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-start">
          <div>
            <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Contact Us</p>
            <h1 className="mt-4 font-[Inter,system-ui,sans-serif] text-5xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-7xl">
              Let’s Build Something Great Together
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/68">
              Have a project in mind? Get in touch with us today for expert solutions tailored to your needs.
            </p>
            
            <div className="mt-10 space-y-6">
              <FrostCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(214,235,253,0.19)] bg-[#ff801f]/10">
                    <MapPin className="h-5 w-5 text-[#ff801f]" />
                  </div>
                  <div>
                    <h3 className="font-[Inter,system-ui,sans-serif] text-base font-medium text-[#f0f0f0]">Office Address</h3>
                    <p className="mt-1 text-sm leading-6 text-white/68">
                      27 Mandai Estate, #04-04<br />
                      Innovation Place Tower 2<br />
                      Singapore 729931
                    </p>
                  </div>
                </div>
              </FrostCard>
              
              <FrostCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(214,235,253,0.19)] bg-[#3b9eff]/10">
                    <Phone className="h-5 w-5 text-[#3b9eff]" />
                  </div>
                  <div>
                    <h3 className="font-[Inter,system-ui,sans-serif] text-base font-medium text-[#f0f0f0]">Phone</h3>
                    <p className="mt-1 text-sm leading-6 text-white/68">
                      <a href="tel:+6592286558" className="transition hover:text-white">+65 9228 6558</a>
                    </p>
                  </div>
                </div>
              </FrostCard>
              
              <FrostCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(214,235,253,0.19)] bg-[#11ff99]/10">
                    <Mail className="h-5 w-5 text-[#11ff99]" />
                  </div>
                  <div>
                    <h3 className="font-[Inter,system-ui,sans-serif] text-base font-medium text-[#f0f0f0]">Email</h3>
                    <p className="mt-1 text-sm leading-6 text-white/68">
                      <a href="mailto:chris@momentumconstruction.sg" className="transition hover:text-white">chris@momentumconstruction.sg</a>
                    </p>
                  </div>
                </div>
              </FrostCard>
              
              <FrostCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(214,235,253,0.19)] bg-[#ffc53d]/10">
                    <Clock className="h-5 w-5 text-[#ffc53d]" />
                  </div>
                  <div>
                    <h3 className="font-[Inter,system-ui,sans-serif] text-base font-medium text-[#f0f0f0]">Business Hours</h3>
                    <p className="mt-1 text-sm leading-6 text-white/68">
                      Monday - Friday: 8:30 AM - 6:00 PM<br />
                      Saturday: 8:30 AM - 1:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </FrostCard>
            </div>
          </div>
          
          <div className="lg:pl-8">
            <FrostCard className="overflow-hidden">
              <div className="aspect-video w-full bg-gradient-to-b from-white/[0.02] to-black">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.6276!2d103.7717!3d1.4261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da1a0c0a9a9a9f%3A0x9a9a9a9a9a9a9a9a!2s27%20Mandai%20Estate%2C%20Singapore%20729931!5e0!3m2!1sen!2ssg!4v1234567890123!5m2!1sen!2ssg"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full opacity-80"
                />
              </div>
            </FrostCard>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <FrostCard className="p-8">
          <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Quick Contact</p>
          <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] md:text-4xl">
            Send Us a Message
          </h2>
          
          <form className="mt-8 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block font-[Inter,system-ui,sans-serif] text-sm text-white/68">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full rounded-[12px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] px-4 py-3 font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0] outline-none transition focus:border-[#3b9eff]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block font-[Inter,system-ui,sans-serif] text-sm text-white/68">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full rounded-[12px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] px-4 py-3 font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0] outline-none transition focus:border-[#3b9eff]"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="phone" className="mb-2 block font-[Inter,system-ui,sans-serif] text-sm text-white/68">
                Phone (Optional)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="w-full rounded-[12px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] px-4 py-3 font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0] outline-none transition focus:border-[#3b9eff]"
                placeholder="+65 9123 4567"
              />
            </div>
            
            <div>
              <label htmlFor="service" className="mb-2 block font-[Inter,system-ui,sans-serif] text-sm text-white/68">
                Service Interested In
              </label>
              <select
                id="service"
                name="service"
                className="w-full rounded-[12px] border border-[rgba(214,235,253,0.19)] bg-black px-4 py-3 font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0] outline-none transition focus:border-[#3b9eff]"
              >
                <option value="">Select a service</option>
                <option value="raised-floor">Raised Floor System</option>
                <option value="fire-door">Fire-Rated Metal Door</option>
                <option value="both">Both Services</option>
                <option value="consultation">General Consultation</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="message" className="mb-2 block font-[Inter,system-ui,sans-serif] text-sm text-white/68">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full rounded-[12px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] px-4 py-3 font-[Inter,system-ui,sans-serif] text-sm text-[#f0f0f0] outline-none transition focus:border-[#3b9eff]"
                placeholder="Tell us about your project..."
              />
            </div>
            
            <button
              type="submit"
              className="rounded-full bg-white px-6 py-3 font-[Inter,system-ui,sans-serif] text-sm font-medium text-black transition hover:bg-white/90"
            >
              Send Message
            </button>
          </form>
        </FrostCard>
      </section>
    </main>
  );
}
