/*
Copyright 2026 The TitleGraph Project

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

*/
import Link from "next/link";

export default function TitleGraphHome() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-white/20">

      {/* Subtle Indigo Hero Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#6366F1] opacity-[0.07] blur-[120px] pointer-events-none" />
      
      {/* Consortium Navigation */}
      <nav className="w-full border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-8 h-8">
              <path d="M25 20 L25 80 L80 50 Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
              <line x1="25" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="6" />
              <line x1="25" y1="20" x2="45" y2="50" stroke="currentColor" strokeWidth="6" />
              <line x1="25" y1="80" x2="45" y2="50" stroke="currentColor" strokeWidth="6" />
              <circle cx="25" cy="20" r="8" fill="currentColor" />
              <circle cx="25" cy="80" r="8" fill="currentColor" />
              <circle cx="80" cy="50" r="8" fill="currentColor" />
              <circle cx="45" cy="50" r="8" fill="currentColor" />
            </svg>
            <span className="font-semibold text-xl tracking-tight text-white">TitleGraph</span>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium text-white/60">
            <Link href="/documentation" className="hover:text-white transition-colors">Documentation</Link>
            <Link href="/lexicons" className="hover:text-white transition-colors">Lexicons</Link>
            <a href="https://github.com/titlegraph" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-32 pb-24 border-b border-white/10">
        <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-8 leading-[1.1]">
          The federated catalog standard <br className="hidden md:block" />
          <span className="text-white/40">for streaming television.</span>
        </h1>
        <p className="text-xl text-white/60 max-w-2xl font-light leading-relaxed mb-12">
          TitleGraph is an open, decentralized data schema built on the AT Protocol. It provides a universal vocabulary for streaming networks to syndicate VOD catalogs, live broadcast events, and commercial availability windows.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/documentation" className="px-6 py-3 bg-white text-black font-semibold rounded-md hover:bg-white/90 transition-colors">
            Read the Documentation
          </Link>
          <a href="https://github.com/titlegraph/standard" className="px-6 py-3 border border-white/20 text-white font-medium rounded-md hover:bg-white/5 transition-colors">
            View the Standard
          </a>
        </div>
      </section>

      {/* Architectural Philosophy */}
      <section className="max-w-5xl mx-auto px-6 py-24 border-b border-white/10">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">The Architecture</h2>
            <h3 className="text-3xl font-medium mb-6">Separating the art from the commerce.</h3>
            <p className="text-white/60 leading-relaxed font-light">
              Legacy entertainment metadata binds the creative work to its commercial distribution, creating fragmented, proprietary silos. TitleGraph introduces a strict architectural decoupling designed for the federated web.
            </p>
          </div>
          <div className="grid gap-8">
            <div className="p-8 rounded-xl border border-white/10 bg-white/[0.02]">
              <h4 className="text-lg font-semibold mb-2">The Catalog Namespace</h4>
              <p className="text-sm text-white/60 leading-relaxed">
                Mapped strictly to <code className="text-white/80">schema.org/CreativeWork</code>, this namespace defines the immutable, canonical record of the media: Movies, Series, Seasons, and Collections. It defines what the art is, universally.
              </p>
            </div>
            <div className="p-8 rounded-xl border border-white/10 bg-white/[0.02]">
              <h4 className="text-lg font-semibold mb-2">The Delivery Namespace</h4>
              <p className="text-sm text-white/60 leading-relaxed">
                Mapped to <code className="text-white/80">schema.org/Offer</code> and <code className="text-white/80">BroadcastEvent</code>, this namespace defines the commercial topology. It handles complex geo-fencing, spotbeams, blackout policies, and VOD pricing logic independent of the underlying asset.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Code Example / Technical Proof */}
      <section className="max-w-5xl mx-auto px-6 py-24 border-b border-white/10">
        <div className="mb-12">
          <h2 className="text-3xl font-medium mb-4">Built for the AT Protocol.</h2>
          <p className="text-white/60 max-w-2xl font-light leading-relaxed">
            By leveraging cryptographic DIDs and Personal Data Servers (PDS), streaming networks can cryptographically sign and syndicate their availability data to a global, decentralized firehose.
          </p>
        </div>
        <div className="rounded-xl overflow-hidden border border-white/10 bg-black">
          <div className="flex border-b border-white/10 px-4 py-3 bg-white/[0.02] gap-2">
            <div className="w-3 h-3 rounded-full bg-white/20" />
            <div className="w-3 h-3 rounded-full bg-white/20" />
            <div className="w-3 h-3 rounded-full bg-white/20" />
          </div>
          <pre className="p-6 overflow-x-auto text-sm font-mono text-white/70 leading-loose">
<span className="text-[#6366F1]">&quot;$type&quot;</span>: <span className="text-white">&quot;org.titlegraph.delivery.offer&quot;</span>,{"\n"}
<span className="text-[#6366F1]">&quot;entitlementRef&quot;</span>: <span className="text-white">&quot;at://did:plc:x/org.titlegraph.delivery.bundle/hbo&quot;</span>,{"\n"}
<span className="text-[#6366F1]">&quot;offerGeoEligibility&quot;</span>: {"{"}{"\n"}
{"  "}<span className="text-[#6366F1]">&quot;includes&quot;</span>: {"{"} <span className="text-white">&quot;countries&quot;: [&quot;US&quot;, &quot;CA&quot;]</span> {"}"},{"\n"}
{"  "}<span className="text-[#6366F1]">&quot;excludes&quot;</span>: {"{"} <span className="text-white">&quot;postalCodes&quot;: [&quot;90210&quot;]</span> {"}"}{"\n"}
{"}"},{"\n"}
<span className="text-[#6366F1]">&quot;price&quot;</span>: <span className="text-[#0066FF]">14.99</span>,{"\n"}
<span className="text-[#6366F1]">&quot;currency&quot;</span>: <span className="text-white">&quot;USD&quot;</span>
          </pre>
        </div>
      </section>

    </main>
  );
}