

export const metadata = {
  title: "Lexicon Schemas",
  description: "Explore the official AT Protocol Lexicons for the TitleGraph standard.",
};

export default function LexiconsPage() {
  const namespaces = [
    {
      title: "Catalog Namespace",
      description: "Immutable metadata defining the creative assets.",
      items: ["org.titlegraph.catalog.core", "org.titlegraph.catalog.credit", "org.titlegraph.catalog.movie", "org.titlegraph.catalog.series", 
        "org.titlegraph.catalog.season", "org.titlegraph.catalog.episode"]
    },
    {
      title: "Delivery Namespace",
      description: "Commercial availability, geo-fencing, and live broadcast topologies.",
      items: ["org.titlegraph.delivery.offer", "org.titlegraph.delivery.screening", "org.titlegraph.delivery.venue",
        "org.titlegraph.delivery.channel", "org.titlegraph.delivery.broadcast"]
    },
    {
      title: "Social Namespace",
      description: "Representation, reviews, and other social relationships.",
      items: ["org.titlegraph.social.representation", "org.titlegraph.social.review"]
    }
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-5xl mx-auto px-6 py-24">
        <h1 className="text-4xl font-medium tracking-tight mb-6">Lexicon Schemas</h1>
        <p className="text-lg text-white/60 mb-16 max-w-2xl">
          The official JSON definitions for the TitleGraph network. These schemas are ready to be ingested by the `@atproto/lex-cli` to generate strict TypeScript interfaces.
        </p>

        <div className="space-y-16">
          {namespaces.map((ns) => (
            <section key={ns.title}>
              <h2 className="text-2xl font-semibold border-b border-white/10 pb-4 mb-6">{ns.title}</h2>
              <p className="text-white/60 mb-6">{ns.description}</p>
              <div className="grid gap-4">
                {ns.items.map((item) => (
                  <div key={item} className="p-6 rounded-lg border border-white/10 bg-white/[0.02] flex justify-between items-center group hover:border-[#6366F1]/50 transition-colors">
                    <code className="text-[#6366F1] font-mono">{item}</code>
                    <a 
                      href={`https://github.com/titlegraph/standard/blob/main/lexicons/${item.replace(/\./g, '/')}.json`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-sm font-medium text-white/40 group-hover:text-white transition-colors"
                    >
                      View on GitHub →
                    </a>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}