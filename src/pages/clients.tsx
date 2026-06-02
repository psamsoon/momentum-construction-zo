const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const clients = [
  {
    name: "ST Engineering",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/ST-Engineering.png",
    description: "Leading technology and engineering group",
  },
  {
    name: "SHMZ",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/SHMZ.png",
    description: "Construction and property development",
  },
  {
    name: "Penta-Ocean",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/Penta-ocean.png",
    description: "Marine and civil engineering specialist",
  },
  {
    name: "Keppel",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/Keppel.png",
    description: "Infrastructure and real estate conglomerate",
  },
  {
    name: "SINOHYDRO",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/05/SINOHYDRO.png",
    description: "International engineering contractor",
  },
];

const certifications = [
  { name: "ISO 9001:2015", description: "Quality Management System" },
  { name: "ISO 14001:2015", description: "Environmental Management System" },
  { name: "ISO 45001:2018", description: "Occupational Health & Safety" },
  { name: "BCA Registered Contractor", description: "Building and Construction Authority Certified" },
  { name: "SGBC Member", description: "Singapore Green Building Council" },
  { name: "BizSafe Level 3", description: "Workplace Safety & Health" },
];

function FrostCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] ${className}`} style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
      {children}
    </div>
  );
}

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
        <div className="max-w-4xl">
          <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Our Clients</p>
          <h1 className="mt-4 font-[Inter,system-ui,sans-serif] text-5xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-7xl">
            Trusted by Industry Leaders Across Singapore
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/68">
            We have worked with prestigious clients ranging from government bodies to multinational corporations, delivering quality raised floor and fire safety solutions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Featured Clients</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          Our Partners
        </h2>
        
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {clients.map((client) => (
            <FrostCard key={client.name} className="p-8">
              <div className="flex aspect-video items-center justify-center rounded-[16px] border border-[rgba(214,235,253,0.12)] bg-gradient-to-b from-white/[0.02] to-black p-8">
                <img src={client.image} alt={client.name} className="max-h-20 w-auto object-contain opacity-90" />
              </div>
              <h3 className="mt-6 font-[Inter,system-ui,sans-serif] text-xl font-medium tracking-[-0.03em]">{client.name}</h3>
              <p className="mt-2 text-sm leading-7 text-white/62">{client.description}</p>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Industry Sectors</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          Who We Serve
        </h2>
        
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Grade A Offices", count: "200+ projects" },
            { title: "Data Centers", count: "50+ facilities" },
            { title: "Government Buildings", count: "80+ facilities" },
            { title: "Industrial Plants", count: "100+ facilities" },
          ].map((sector) => (
            <FrostCard key={sector.title} className="p-6">
              <h3 className="font-[Inter,system-ui,sans-serif] text-lg font-medium">{sector.title}</h3>
              <p className="mt-2 text-sm text-white/62">{sector.count}</p>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Certifications</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          Our Credentials
        </h2>
        
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((cert) => (
            <FrostCard key={cert.name} className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(214,235,253,0.19)] bg-white/[0.02]">
                <div className="h-5 w-5 rounded-full bg-[#11ff99]/20" />
              </div>
              <h3 className="mt-4 font-[Inter,system-ui,sans-serif] text-lg font-medium">{cert.name}</h3>
              <p className="mt-2 text-sm text-white/62">{cert.description}</p>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-3 md:grid-cols-4">
          {[
            "https://momentumconstruction.sg/wp-content/uploads/2025/04/biz-Safe.png",
            "https://momentumconstruction.sg/wp-content/uploads/2025/04/SGBC.png",
            "https://momentumconstruction.sg/wp-content/uploads/2025/03/BCA.png",
            "https://momentumconstruction.sg/wp-content/uploads/2025/04/ISO.png",
          ].map((src) => (
            <div key={src} className="flex items-center justify-center rounded-2xl border border-[rgba(214,235,253,0.12)] bg-white/[0.02] p-6" style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
              <img src={src} className="max-h-14 w-auto object-contain opacity-90" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
