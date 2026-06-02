import { ArrowRight } from "lucide-react";

const frost = "rgba(214, 235, 253, 0.19)";
const warmGlow = "radial-gradient(circle at top left, rgba(255, 140, 64, 0.24), transparent 42%), radial-gradient(circle at 80% 12%, rgba(59, 158, 255, 0.18), transparent 28%), radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 36%)";

const productCategories = [
  {
    title: "Raised Floor Panels",
    link: "/products/raised-floor-system",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/Bare-Panel.png",
    description: "High-quality raised floor panels designed for Grade A offices and data centers.",
    accent: "#ff801f",
  },
  {
    title: "Fire-Rated Metal Door",
    link: "/products/fire-rated-metal-door",
    image: "https://momentumconstruction.sg/wp-content/uploads/2025/05/metal-door.jpg",
    description: "Extensive selection of fire-rated metal doors meeting SCDF regulations.",
    accent: "#3b9eff",
  },
];

const raisedFloorProducts = [
  { name: "Bare Panel", image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/Bare-Panel.png", description: "Durable and versatile bare panels for seamless construction and customization" },
  { name: "HPL Panel", image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/HPL-Panel.png", description: "Durable and stylish HPL panels with moisture, impact, and wear resistance" },
  { name: "Aluminium Grille", image: "https://momentumconstruction.sg/wp-content/uploads/2025/03/Aluminium.png", description: "Lightweight and durable aluminum grilles for ventilation, security, and aesthetics" },
];

const components = [
  { name: "Stringer", image: "/stringer.png", description: "Horizontal support beams that connect pedestals" },
  { name: "Pedestal", image: "/pedestal.png", description: "Adjustable supports for the raised floor system" },
  { name: "Grommet", image: "/grommet.png", description: "Cable management openings for electrical and data wiring" },
  { name: "Cup Lifter", image: "/cup-lifter.png", description: "Tools for easy panel removal and maintenance" },
  { name: "C-Channel", image: "/c-channel.png", description: "Structural support for floor system perimeters" },
  { name: "Cell", image: "/cell.png", description: "Cable routing compartments within raised floor systems" },
  { name: "Rockwool", image: "/rockwool.png", description: "Fire-resistant insulation material for safety compliance" },
  { name: "Service Outlet", image: "/service-outlet.png", description: "Electrical and data socket integration points" },
];

const accessories = [
  { name: "Rubber Skirting", image: "/rubber-skirting.png", description: "Protective edging for floor perimeter" },
  { name: "Metal Ramp", image: "/metal-ramp.png", description: "Smooth transitions for wheelchair accessibility" },
  { name: "Steps", image: "/steps.png", description: "Stair solutions for raised platform areas" },
];

function FrostCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] border border-[rgba(214,235,253,0.19)] bg-white/[0.02] ${className}`} style={{ boxShadow: "rgba(176, 199, 217, 0.145) 0px 0px 0px 1px" }}>
      {children}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-black text-[#f0f0f0]" style={{ backgroundImage: warmGlow }}>
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
        <div className="max-w-4xl">
          <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Our Products</p>
          <h1 className="mt-4 font-[Inter,system-ui,sans-serif] text-5xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-7xl">
            High-Quality Products Tailored to Your Need
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/68">
            We provide comprehensive raised floor solutions and fire-rated doors for commercial and industrial applications.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {productCategories.map((product) => (
            <FrostCard key={product.title} className="overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden border-b border-[rgba(214,235,253,0.12)] bg-gradient-to-b from-white/[0.02] to-black">
                <img src={product.image} alt={product.title} className="h-full w-full object-cover opacity-90" />
              </div>
              <div className="p-6">
                <h3 className="font-[Inter,system-ui,sans-serif] text-2xl font-medium tracking-[-0.03em]">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{product.description}</p>
                <a href={product.link} className="mt-4 inline-flex items-center gap-2 font-[Inter,system-ui,sans-serif] text-sm font-medium text-[#f0f0f0] transition hover:text-white">
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
                <div className="mt-4 h-1 w-16 rounded-full" style={{ backgroundColor: product.accent }} />
              </div>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Raised Floor Panels</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          panel Types
        </h2>
        
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {raisedFloorProducts.map((product) => (
            <FrostCard key={product.name} className="overflow-hidden">
              <div className="aspect-square overflow-hidden border-b border-[rgba(214,235,253,0.12)] bg-gradient-to-b from-white/[0.02] to-black">
                <img src={product.image} alt={product.name} className="h-full w-full object-contain p-8" />
              </div>
              <div className="p-6">
                <h3 className="font-[Inter,system-ui,sans-serif] text-xl font-medium tracking-[-0.03em]">{product.name}</h3>
                <p className="mt-2 text-sm leading-6 text-white/62">{product.description}</p>
              </div>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">System Components</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          Essential Components
        </h2>
        
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {components.map((component) => (
            <FrostCard key={component.name} className="p-6">
              <div className="aspect-square overflow-hidden rounded-[16px] border border-[rgba(214,235,253,0.12)] bg-gradient-to-b from-white/[0.02] to-black">
                <img src={component.image} alt={component.name} className="h-full w-full object-contain p-6" />
              </div>
              <h3 className="mt-4 font-[Inter,system-ui,sans-serif] text-lg font-medium tracking-[-0.02em]">{component.name}</h3>
              <p className="mt-2 text-sm leading-6 text-white/62">{component.description}</p>
            </FrostCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-[Inter,system-ui,sans-serif] text-xs uppercase tracking-[0.35em] text-white/50">Accessories</p>
        <h2 className="mt-4 font-[Inter,system-ui,sans-serif] text-3xl font-medium tracking-[-0.04em] text-[#f0f0f0] md:text-5xl">
          Floor Accessories
        </h2>
        
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {accessories.map((accessory) => (
            <FrostCard key={accessory.name} className="p-6">
              <div className="aspect-video overflow-hidden rounded-[16px] border border-[rgba(214,235,253,0.12)] bg-gradient-to-b from-white/[0.02] to-black">
                <img src={accessory.image} alt={accessory.name} className="h-full w-full object-contain p-6" />
              </div>
              <h3 className="mt-4 font-[Inter,system-ui,sans-serif] text-lg font-medium tracking-[-0.02em]">{accessory.name}</h3>
              <p className="mt-2 text-sm leading-6 text-white/62">{accessory.description}</p>
            </FrostCard>
          ))}
        </div>
      </section>
    </main>
  );
}
