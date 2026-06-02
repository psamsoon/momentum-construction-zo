import { Building2, Users, Award, TrendingUp } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const milestones = [
  { year: "2009", title: "Company Founded", description: "Momentum Construction established in Singapore" },
  { year: "2012", title: "First Major Contract", description: "Secured Grade A office project in CBD" },
  { year: "2015", title: "ISO Certification", description: "Achieved ISO 9001:2015 quality management certification" },
  { year: "2018", title: "Expansion", description: "Expanded to data center solutions" },
  { year: "2020", title: "BCA Recognition", description: "Received BCA Contractor Registration" },
  { year: "2023", title: "SGBC Member", description: "Became Singapore Green Building Council member" },
];

const values = [
  { icon: Building2, title: "Quality Excellence", description: "We deliver precision-engineered solutions that meet the highest industry standards." },
  { icon: Users, title: "Client Partnership", description: "We work closely with our clients to understand and exceed their expectations." },
  { icon: Award, title: "Integrity", description: "We conduct our business with honesty, transparency, and ethical practices." },
  { icon: TrendingUp, title: "Innovation", description: "We continuously improve our methods and embrace new technologies." },
];

function FrostCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] ${className}`} style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
      {children}
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
        <div className="max-w-4xl">
          <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">About Us</p>
          <h1 className="mt-4 font-[Inter,system-ui,sans-serif] text-5xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-7xl">
            About Momentum Construction
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/68">
            With 15+ years of expertise, our management team pioneers precision-engineered raised floor solutions, transforming commercial and industrial spaces across Singapore.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <FrostCard className="p-8">
            <h2 className="font-[Inter,system-ui,sans-serif] text-2xl font-medium tracking-[-0.03em]">Our Mission</h2>
            <p className="mt-4 text-sm leading-7 text-white/68">
              We are dedicated to delivering high-quality raised floor systems that enhance workplace efficiency and safety across Singapore's commercial and industrial sectors.
            </p>
          </FrostCard>
          
          <FrostCard className="p-8">
            <h2 className="font-[Inter,system-ui,sans-serif] text-2xl font-medium tracking-[-0.03em]">Our Vision</h2>
            <p className="mt-4 text-sm leading-7 text-white/68">
              To be Singapore's leading raised floor specialist, recognized for our commitment to quality, innovation, and sustainable building solutions.
            </p>
          </FrostCard>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Our Values</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          What Drives Us
        </h2>
        
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <FrostCard key={value.title} className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(214,235,253,0.19)] bg-white/[0.02]">
                  <Icon className="h-5 w-5 text-[#ff801f]" />
                </div>
                <h3 className="mt-4 font-[Inter,system-ui,sans-serif] text-xl font-medium tracking-[-0.03em]">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{value.description}</p>
              </FrostCard>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Our Journey</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          Milestones
        </h2>
        
        <div className="mt-10 space-y-4">
          {milestones.map((milestone, index) => (
            <FrostCard key={index} className="flex flex-col gap-4 p-6 md:flex-row md:items-center">
              <div className="font-[Inter,system-ui,sans-serif] text-sm font-medium tracking-[0.2em] text-[#ff801f]">
                {milestone.year}
              </div>
              <div className="flex-1">
                <h3 className="font-[Inter,system-ui,sans-serif] text-lg font-medium">{milestone.title}</h3>
                <p className="mt-1 text-sm text-white/62">{milestone.description}</p>
              </div>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <FrostCard className="overflow-hidden p-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-center font-[Inter,system-ui,sans-serif] text-5xl font-medium text-[#ff801f]">15+</p>
              <p className="mt-2 text-center text-sm text-white/62">Years of Experience</p>
            </div>
            <div>
              <p className="text-center font-[Inter,system-ui,sans-serif] text-5xl font-medium text-[#3b9eff]">500+</p>
              <p className="mt-2 text-center text-sm text-white/62">Projects Completed</p>
            </div>
            <div>
              <p className="text-center font-[Inter,system-ui,sans-serif] text-5xl font-medium text-[#11ff99]">50+</p>
              <p className="mt-2 text-center text-sm text-white/62">Corporate Clients</p>
            </div>
          </div>
        </FrostCard>
      </section>
    </main>
  );
}
