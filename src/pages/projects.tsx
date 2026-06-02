import { MapPin } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const projects = [
  {
    title: "Integrated Waste Management Facility (IWMF)",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/IWMF.png",
    location: "Tuas, Singapore",
    description: "Large-scale waste management facility with extensive raised floor systems for technical operations.",
    year: "2023",
  },
  {
    title: "New ICA Office",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/ICA.png",
    location: "Singapore",
    description: "Modern government office building requiring precision-engineered raised floor solutions.",
    year: "2022",
  },
  {
    title: "Tuas Water Reclamation Plant (TWRP)",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/TWRP.png",
    location: "Tuas, Singapore",
    description: "Advanced water treatment facility with specialized raised floor requirements.",
    year: "2023",
  },
];

const pastProjects = [
  { title: "Changi Airport Terminal", year: "2021", client: "Changi Airport Group" },
  { title: "Marina Bay Financial Centre", year: "2020", client: "Multiple Banks" },
  { title: "One Raffles Place", year: "2019", client: "CapitaLand" },
  { title: "Singapore General Hospital", year: "2019", client: "Ministry of Health" },
  { title: "NUS Research Centre", year: "2018", client: "National University of Singapore" },
  { title: "JCube Office Tower", year: "2018", client: "CapitaLand" },
];

function FrostCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] ${className}`} style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
      {children}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
        <div className="max-w-4xl">
          <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Our Projects</p>
          <h1 className="mt-4 font-[Inter,system-ui,sans-serif] text-5xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-7xl">
            Latest Ongoing Projects
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/68">
            With 15+ years of expertise, our management team pioneers precision-engineered raised floor solutions, transforming commercial and industrial spaces across Singapore.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Recent Work</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          Current Projects
        </h2>
        
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <FrostCard key={project.title} className="overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden border-b border-[rgba(214,235,253,0.12)] bg-gradient-to-b from-white/[0.02] to-black">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-white/45">
                  <MapPin className="h-4 w-4" />
                  {project.location}
                </div>
                <h3 className="mt-3 font-[Inter,system-ui,sans-serif] text-xl font-medium tracking-[-0.03em]">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{project.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[rgba(214,235,253,0.19)] px-3 py-1.5 text-xs text-white/62">
                  Year: {project.year}
                </div>
              </div>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Portfolio</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          Past Projects
        </h2>
        
        <div className="mt-10 space-y-3">
          {pastProjects.map((project, index) => (
            <FrostCard key={index} className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-[Inter,system-ui,sans-serif] text-lg font-medium">{project.title}</h3>
                <p className="mt-1 text-sm text-white/62">Client: {project.client}</p>
              </div>
              <div className="font-[Inter,system-ui,sans-serif] text-sm font-medium tracking-[0.2em] text-[#3b9eff]">
                {project.year}
              </div>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <FrostCard className="overflow-hidden p-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-center font-[Inter,system-ui,sans-serif] text-5xl font-medium text-[#ff801f]">500+</p>
              <p className="mt-2 text-center text-sm text-white/62">Projects Completed</p>
            </div>
            <div>
              <p className="text-center font-[Inter,system-ui,sans-serif] text-5xl font-medium text-[#3b9eff]">15+</p>
              <p className="mt-2 text-center text-sm text-white/62">Years Experience</p>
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
