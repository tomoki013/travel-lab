import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';
import { MapboxMap } from '@/components/map/MapboxMap';

export default function Home() {
  const projects = getAllPosts();

  return (
    <main className="min-h-screen bg-[var(--lab-bg)] text-[var(--lab-text-main)] relative overflow-hidden">
      {/* Background Visual (Global Map) */}
      <div className="fixed inset-0 z-0 opacity-100">
        <MapboxMap 
          initialViewState={{
            longitude: 139.7,
            latitude: 35.6,
            zoom: 1.5,
            pitch: 0,
            bearing: 0
          }}
          interactive={false}
          autoRotate={true}
          highlightedCountries={['JPN', 'USA', 'CHE', 'ISL']} // Hardcoded based on current data
        />
        {/* Grid Overlay */}
        <div className="absolute inset-0 lab-grid-bg opacity-30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--lab-bg)] via-transparent to-[var(--lab-bg)] pointer-events-none" />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 container mx-auto px-6 py-32 flex flex-col items-start justify-center min-h-[80vh]">
        <div className="font-lab-mono text-[var(--lab-cyan)] text-sm mb-4 tracking-widest border border-[var(--lab-cyan)] px-2 py-1 inline-block">
          SYSTEM_STATUS: ONLINE
        </div>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight tracking-tighter">
          OPEN SOURCE <br />
          <span className="text-[var(--lab-text-sub)]">YOUR JOURNEY</span>
        </h1>
        <p className="max-w-2xl text-xl text-[var(--lab-text-sub)] mb-12 font-light">
          Travel Laboratory treats travel as an engineering problem. 
          Visualize the "How" and the "Result". verifiable, forkable, and debuggable itineraries.
        </p>
        
        <div className="flex gap-4">
           <Link 
            href="/demo" 
            className="group px-8 py-4 bg-[var(--lab-cyan)] text-black font-bold text-lg hover:bg-white transition-all flex items-center"
          >
            VIEW_DEMO
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <a 
            href="#projects" 
            className="px-8 py-4 border border-[var(--lab-text-sub)] text-[var(--lab-text-main)] font-bold text-lg hover:border-[var(--lab-cyan)] hover:text-[var(--lab-cyan)] transition-colors"
          >
             EXPLORE_DATA
          </a>
        </div>
      </div>

      {/* Project List Section */}
      <section id="projects" className="relative z-10 bg-[var(--lab-bg)] border-t border-[var(--lab-grid)] py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 font-lab-mono flex items-center">
            <span className="w-4 h-4 bg-[var(--lab-cyan)] mr-4" />
            AVAILABLE_PROJECTS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link 
                key={project.slug} 
                href={`/projects/${project.slug}`}
                className="group relative block p-6 border border-[var(--lab-grid)] bg-[var(--lab-panel)]/50 backdrop-blur-sm transition-all duration-300 hover:border-[var(--lab-cyan)] hover:bg-[var(--lab-panel)]/80 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]"
              >
                 <div className="absolute top-0 left-0 w-1 h-full bg-[var(--lab-cyan)] transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
                <div className="font-lab-mono text-xs text-[var(--lab-cyan)] mb-2 opacity-70 group-hover:opacity-100">
                  ID: {project.metadata.itinerary_id || 'N/A'}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
                  {project.metadata.title}
                </h3>
                <p className="text-[var(--lab-text-sub)] mb-6 line-clamp-3 group-hover:text-[var(--lab-text-main)]">
                  {project.metadata.summary}
                </p>
                <div className="font-lab-mono text-xs text-[var(--lab-text-sub)] flex justify-between border-t border-[var(--lab-grid)] pt-4">
                  <span>DATE: {project.metadata.date}</span>
                  <span className="group-hover:translate-x-1 transition-transform text-[var(--lab-cyan)]">ACCESS_DATA &gt;&gt;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[var(--lab-grid)] py-8 font-lab-mono text-xs text-center text-[var(--lab-text-sub)]">
        TRAVEL_LAB // EXPERIMENTAL_BUILD_v0.1.0
      </footer>
    </main>
  );
}
