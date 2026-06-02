import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function MomentumHome() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="border-b border-white/20 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Momentum Construction</h1>
          <nav className="hidden md:flex gap-6">
            <Link to="/" className="hover:text-white/80">Home</Link>
            <Link to="/about-us" className="hover:text-white/80">About Us</Link>
            <Link to="/products" className="hover:text-white/80">Products</Link>
            <Link to="/projects" className="hover:text-white/80">Projects</Link>
            <Link to="/clients" className="hover:text-white/80">Clients</Link>
            <Link to="/contact-us" className="hover:text-white/80">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Singapore's Raised Floor Specialist
          </h2>
          <p className="text-xl text-white/70 mb-8 max-w-3xl mx-auto">
            With 15+ years of expertise, our management team pioneers precision-engineered raised floor solutions, transforming commercial and industrial spaces across Singapore.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/projects" className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-white/90">
              View Projects
            </Link>
            <Link to="/contact-us" className="px-6 py-3 border border-white/20 rounded-full font-medium hover:bg-white/10">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-12 text-center">Our Products</h3>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: "Bare Panel", desc: "Durable and versatile bare panels" },
            { title: "HPL Panel", desc: "Moisture and impact resistant" },
            { title: "Aluminium Grille", desc: "Lightweight and durable" },
            { title: "Fire-Rated Metal Door", desc: "SCDF compliant" }
          ].map((product, i) => (
            <div key={i} className="border border-white/10 rounded-2xl p-6 hover:border-white/30 transition">
              <h4 className="text-xl font-semibold mb-2">{product.title}</h4>
              <p className="text-white/60">{product.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/products" className="text-white/80 hover:text-white inline-flex items-center gap-2">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-12 text-center">Latest Projects</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Integrated Waste Management Facility (IWMF)", location: "Singapore" },
            { title: "New ICA Office", location: "Singapore" },
            { title: "Tuas Water Reclamation Plant (TWRP)", location: "Tuas" }
          ].map((project, i) => (
            <div key={i} className="border border-white/10 rounded-2xl overflow-hidden">
              <div className="aspect-video bg-white/5"></div>
              <div className="p-6">
                <h4 className="text-lg font-semibold mb-2">{project.title}</h4>
                <p className="text-white/60 text-sm">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/projects" className="text-white/80 hover:text-white inline-flex items-center gap-2">
            Explore All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="bg-white/5 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">Let's Build Something Great Together</h3>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Have a project in mind? Get in touch with us today for expert solutions tailored to your needs.
          </p>
          <Link to="/contact-us" className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-white/90 inline-block">
            Contact Us
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold mb-4">Momentum Construction Pte Ltd</h4>
              <div className="space-y-2 text-sm text-white/60">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>27 Mandai Estate, #04-04 Innovation Place Tower 2, Singapore 729931</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+65 92286558</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>chris@momentumconstruction.sg</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <Link to="/about-us" className="block text-white/60 hover:text-white">About Us</Link>
                <Link to="/products" className="block text-white/60 hover:text-white">Products</Link>
                <Link to="/projects" className="block text-white/60 hover:text-white">Projects</Link>
                <Link to="/clients" className="block text-white/60 hover:text-white">Clients</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/40">
            © 2025 Momentum Construction Pte Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
