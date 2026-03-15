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

export const metadata = {
  title: "Documentation",
  description: "Learn how to implement the TitleGraph federated data standard for streaming video.",
};

export default function DocumentationPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-white/20">
      
      {/* Navigation (simplified for snippet) */}
      <nav className="w-full border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
           <Link href="/" className="font-semibold text-xl tracking-tight text-white flex gap-3 items-center">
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
             TitleGraph
           </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-[250px_1fr] gap-16">
        
        {/* Sticky Sidebar */}
        <aside className="hidden md:block">
          <div className="sticky top-32">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#6366F1] mb-6">Contents</h3>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li><Link href="#introduction" className="hover:text-white transition-colors">1. Introduction</Link></li>
              <li><Link href="#architecture" className="hover:text-white transition-colors">2. Core Architecture</Link></li>
              <li><Link href="#at-protocol" className="hover:text-white transition-colors">3. The AT Protocol</Link></li>
              <li><Link href="#resolution" className="hover:text-white transition-colors">4. Resolving Entitlements</Link></li>
            </ul>
          </div>
        </aside>

        {/* Main Content Area */}
        <article className="prose prose-invert prose-indigo max-w-none">
          <h1 className="text-4xl font-medium tracking-tight mb-8">TitleGraph Documentation</h1>
          
          <section id="introduction" className="mb-16">
            <p className="text-xl text-white/60 leading-relaxed mb-8">
              TitleGraph is an open standard designed to solve the hardest data interoperability problems in modern streaming television. By leveraging the AT Protocol, it allows content owners to cryptographically sign and syndicate catalogs, live linear broadcast events, and commercial availability rules to a decentralized network.
            </p>
          </section>

          <hr className="border-white/10 my-12" />

          <section id="architecture" className="mb-16">
            <h2 className="text-2xl font-medium mb-6 text-white">2. Core Architecture</h2>
            <p className="text-white/70 leading-relaxed mb-6">
              Legacy entertainment metadata traditionally binds the creative work directly to its commercial distribution, creating fragmented, proprietary silos. TitleGraph introduces a strict architectural decoupling: we separate the art from the commerce.
            </p>
            
            <h3 className="text-lg font-semibold text-[#6366F1] mt-8 mb-4">The Catalog Namespace</h3>
            <p className="text-white/70 leading-relaxed mb-6">
              Mapped strictly to W3C <code>schema.org/CreativeWork</code> semantics, this namespace defines the canonical record of the media. It defines what the art is, completely independent of how it is sold. A Movie record contains its EIDR, runtime, and portrait key art, but holds zero information regarding its geographic availability.
            </p>

            <h3 className="text-lg font-semibold text-[#6366F1] mt-8 mb-4">The Delivery Namespace</h3>
            <p className="text-white/70 leading-relaxed mb-6">
              Mapped to <code>schema.org/Offer</code>, this namespace dictates the commercial topology. It handles complex geo-fencing (spotbeams and blackouts), VOD pricing logic, and entitlement bundles. An <code>Offer</code> record acts as a commercial wrapper pointing to a specific <code>Catalog</code> asset.
            </p>
          </section>

          <hr className="border-white/10 my-12" />

          <section id="at-protocol" className="mb-16">
            <h2 className="text-2xl font-medium mb-6 text-white">3. Built on the AT Protocol</h2>
            <p className="text-white/70 leading-relaxed mb-6">
              TitleGraph is not a centralized API. It is a collection of Lexicons built for the Authenticated Transfer (AT) Protocol.
            </p>
            <ul className="text-white/70 space-y-3 list-disc pl-6 mb-6">
              <li><strong>Personal Data Servers (PDS):</strong> Streaming networks (like Moonstone Hubs) host their own PDS, granting them absolute sovereign control over their metadata firehose.</li>
              <li><strong>Cryptographic Verification:</strong> Because records are tied to decentralized identifiers (DIDs), aggregators can mathematically verify that a metadata update actually originated from the content owner.</li>
              <li><strong>Global Firehose:</strong> MVPDs and aggregators do not need to build dozens of bespoke API integrations. They simply subscribe to the TitleGraph Relay and filter for the <code>org.titlegraph</code> namespace.</li>
            </ul>
          </section>

          <hr className="border-white/10 my-12" />

          <section id="resolution" className="mb-16">
            <h2 className="text-2xl font-medium mb-6 text-white">4. Resolving Entitlements</h2>
            <p className="text-white/70 leading-relaxed mb-6">
              To render a catalog on a consumer television UI, an aggregator must resolve the relationship between the Offer and the Asset. The resolution chain flows backward:
            </p>
            <ol className="text-white/70 space-y-3 list-decimal pl-6 bg-white/[0.02] p-6 rounded-lg border border-white/10">
              <li><strong>The Client</strong> reads the <code>org.titlegraph.delivery.offer</code> record.</li>
              <li>It verifies the <code>offerGeoEligibility</code> against the user&apos;s IP address.</li>
              <li>If valid, it follows the <code>entitlementRef</code> to find the logical rights grouping.</li>
              <li>It follows the <code>targetRefs</code> within the entitlement to fetch the underlying <code>org.titlegraph.catalog.movie</code> records to render the posters and titles.</li>
            </ol>
          </section>

        </article>
      </div>
    </main>
  );
}