import React from "react";

export default function App() {
  return (
    <div className="bg-[#0b1f14] text-[#e6f4ea] min-h-screen overflow-x-hidden">

      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-[#0b1f14]/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-extrabold tracking-wide text-emerald-400">
            GROOT
          </span>
          <nav className="hidden md:flex gap-8 text-sm text-emerald-200/80">
            <a className="hover:text-white" href="#product">Product</a>
            <a className="hover:text-white" href="#solutions">Solutions</a>
            <a className="hover:text-white" href="#pricing">Pricing</a>
            <a className="hover:text-white" href="#resources">Resources</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>
          <button className="rounded-full bg-gradient-to-r from-emerald-500 to-lime-500 px-5 py-2 text-sm font-semibold text-black">
            Start Growing
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-40 pb-32 text-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-emerald-700/20 blur-[140px]" />
          <div className="absolute bottom-0 right-1/3 h-[500px] w-[500px] rounded-full bg-lime-600/20 blur-[140px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6">
          <span className="inline-block mb-6 rounded-full border border-white/10 px-4 py-1 text-xs tracking-wide text-emerald-300">
            NATURE-INSPIRED INTELLIGENT PLATFORM
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Build software that grows naturally.<br className="hidden md:block" />
            <span className="bg-gradient-to-r from-emerald-300 to-lime-300 bg-clip-text text-transparent">
              Rooted in intelligence. Designed to scale.
            </span>
          </h1>

          <p className="text-lg text-emerald-200/80 mb-10">
            Groot is a modern SaaS platform that helps teams automate workflows, gain clarity from data, and scale operations—without losing control or flexibility.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="rounded-xl bg-emerald-400 text-black px-8 py-4 font-semibold hover:scale-105 transition">
              Start Free Growth Plan
            </button>
            <button className="rounded-xl border border-white/20 px-8 py-4 font-semibold hover:bg-white/5">
              Explore Live Demo
            </button>
          </div>
        </div>
      </section>

      {/* TRUST / SOCIAL PROOF */}
      <section className="py-16 text-center">
        <p className="text-emerald-200/70">
          Trusted by fast-growing startups, enterprises, and digital teams across industries.
        </p>
      </section>

      {/* FEATURES */}
      <section className="py-28" id="product">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-20">
            Why teams choose Groot
          </h2>

          <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-5">
            {[
              { icon: "🌱", title: "Organic Automation", desc: "Automations that adapt to your workflows instead of forcing rigid rules. Groot learns and evolves as your system grows." },
              { icon: "🧠", title: "Intelligent Insights", desc: "Turn raw data into clear, actionable insights that help you make smarter decisions every day." },
              { icon: "🔒", title: "Secure by Nature", desc: "Enterprise-grade security, encryption, and compliance—built deep into the roots of the platform." },
              { icon: "🛠️", title: "Modular Growth", desc: "Start small and expand effortlessly. Enable only what you need, when you need it." },
              { icon: "📈", title: "Sustainable Scaling", desc: "Performance that stays strong even as usage increases—no sudden bottlenecks." },
            ].map((f) => (
              <div key={f.title} className="rounded-3xl border border-white/10 bg-white/5 p-8 hover:bg-white/10 transition">
                <div className="mb-6 text-3xl">{f.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                <p className="text-emerald-200/70">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFFERENTIATOR */}
      <section className="py-28 bg-[#0e2619]" id="solutions">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Not another tool. A living system.</h2>
          <p className="text-emerald-200/70 mb-6">
            Most SaaS platforms are static. Groot is alive. Designed around natural growth principles—deep foundations, flexible branches, and continuous learning.
          </p>
          <ul className="list-disc list-inside text-emerald-200/70 space-y-2">
            <li>Context-aware automation</li>
            <li>Usage-based intelligence</li>
            <li>Minimal configuration, maximum adaptability</li>
            <li>Designed for long-term scale</li>
          </ul>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-28" id="use-cases">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Who is Groot for?</h2>
          <div className="grid md:grid-cols-4 gap-10">
            {[
              { title: "Startups", desc: "Move fast without breaking systems as you grow." },
              { title: "Product Teams", desc: "Automate repetitive workflows and focus on building." },
              { title: "Operations", desc: "Gain visibility, reduce chaos, and improve efficiency." },
              { title: "Enterprises", desc: "Scale securely while maintaining full control." },
            ].map((u) => (
              <div key={u.title} className="rounded-3xl border border-white/10 bg-white/5 p-8 hover:bg-white/10 transition">
                <h3 className="text-xl font-semibold mb-3">{u.title}</h3>
                <p className="text-emerald-200/70">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-28" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Simple pricing. Grow at your pace.</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { name: "🌱 Starter", price: "₹0 / month", desc: "Basic workflow automation\nLimited analytics\nCommunity support\nIdeal for individuals & early projects", cta: "Start Free" },
              { name: "🌿 Growth", price: "₹2,499 / month", desc: "Advanced automation\nAI-powered insights\nCustom workflows\nEmail & priority support", cta: "Start Growing", highlight: true },
              { name: "🌳 Enterprise", price: "Custom Pricing", desc: "Unlimited workflows\nDedicated infrastructure\nAdvanced security & compliance\nDedicated success manager", cta: "Talk to Sales" },
            ].map((plan) => (
              <div
               key={plan.name}
               className={`rounded-3xl p-10 border transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl hover:border-emerald-400 ${
                  plan.highlight
                    ? "border-emerald-400 bg-emerald-400/10"
                    : "border-white/10 bg-white/5"
                }`}
              >
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-4xl font-extrabold mb-4">{plan.price}</p>
              <p className="text-emerald-200/70 mb-8 whitespace-pre-line">{plan.desc}</p>
                <button className="w-full rounded-xl bg-emerald-400 text-black py-3 font-semibold hover:scale-105 transition-transform">
                 {plan.cta}
               </button>
             </div>
           ))}
         </div>
         <p className="text-center text-emerald-200/70 mt-6">No hidden costs. Upgrade or downgrade anytime.</p>
       </div>
      </section>


      {/* TESTIMONIAL */}
      <section className="py-28 text-center">
        <p className="text-emerald-200/70 italic max-w-2xl mx-auto">
          “Groot didn’t just automate our workflows—it helped us understand them. It feels like the system grows with us.”<br/>
          <span className="font-semibold">— Operations Lead, Groot Company</span>
        </p>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          Let your platform grow the right way
        </h2>
        <p className="text-emerald-200/70 mb-10">
          Build systems that are resilient, intelligent, and designed for long-term success.
        </p>
        <button className="rounded-full bg-gradient-to-r from-emerald-400 to-lime-400 px-10 py-5 font-semibold text-black hover:scale-105 transition">
          Plant Your First Workflow
        </button>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-sm text-emerald-200/60">
        <p>Groot © 2025</p>
        <div className="flex justify-center gap-6 mt-3">
          <a href="#product" className="hover:text-white">Product</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#resources" className="hover:text-white">Documentation</a>
          <a href="#careers" className="hover:text-white">Careers</a>
          <a href="#privacy" className="hover:text-white">Privacy Policy</a>
          <a href="#terms" className="hover:text-white">Terms of Service</a>
        </div>
        <p className="mt-3">Built with sustainability, scalability, and intelligence at its core.</p>
      </footer>
    </div>
  );
}
