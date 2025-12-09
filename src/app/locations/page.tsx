import { getAllPosts } from '@/lib/mdx';
import { MapboxMap } from '@/components/map/MapboxMap';
import Link from 'next/link';

export default function Locations() {
  const projects = getAllPosts();

  // Create markers from project data
  const markers = projects
    .filter(p => p.metadata.location)
    .map(p => ({
      id: p.slug,
      latitude: p.metadata.location!.latitude,
      longitude: p.metadata.location!.longitude,
      label: p.metadata.itinerary_id
    }));

  return (
    <main className="h-screen bg-[var(--lab-bg)] text-[var(--lab-text-main)] overflow-hidden relative">
       {/* Background Map */}
       <div className="fixed inset-0 z-0">
          <MapboxMap 
            initialViewState={{
              longitude: 0,
              latitude: 20,
              zoom: 1.5,
              pitch: 0,
              bearing: 0
            }}
            interactive={true}
            autoRotate={true}
            markers={markers}
          />
       </div>

       {/* Overlay UI */}
       <div className="absolute top-24 left-6 z-10 w-96 max-w-[90vw]">
          <h1 className="text-4xl font-bold font-lab-mono mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
             GLOBAL_LOCATIONS
          </h1>
          <p className="text-sm text-[var(--lab-cyan)] mb-8 bg-black/50 inline-block px-2">
             // ACTIVE_NODES: {markers.length}
          </p>

          <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-[var(--lab-cyan)]">
             {projects.map(project => (
                 <Link 
                   key={project.slug}
                   href={`/projects/${project.slug}`}
                   className="block p-4 border-l-2 border-[var(--lab-grid)] bg-black/60 hover:bg-black/80 hover:border-[var(--lab-cyan)] transition-colors backdrop-blur-sm"
                 >
                    <div className="text-[10px] text-[var(--lab-mono)] opacity-70 mb-1">
                        {project.metadata.itinerary_id}
                    </div>
                    <div className="font-bold text-lg mb-1">{project.metadata.title}</div>
                    <div className="text-xs text-[var(--lab-text-sub)] line-clamp-2">
                        {project.metadata.summary}
                    </div>
                 </Link>
             ))}
          </div>
       </div>
    </main>
  );
}
