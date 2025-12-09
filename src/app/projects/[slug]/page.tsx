import { getPostBySlug, getPostSlugs } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { TripDashboard } from '@/components/viz/TripDashboard';
import { MapboxMap } from '@/components/map/MapboxMap';
import { TripCostChart } from '@/components/viz/TripCostChart';
import { ScrollTrigger } from '@/components/interaction/ScrollTrigger';
import React from 'react';

type Props = {
  params: Promise<{ slug: string }>;
};

// Custom components available in MDX
const components = {
  TripDashboard: (props: any) => <TripDashboard {...props} className="my-8" />,
  TripCostChart: (props: any) => <TripCostChart {...props} className="my-8" />,
  ScrollTrigger: (props: any) => <ScrollTrigger {...props} className="my-8" />,
  MapboxMap: (props: any) => <div className="h-96 w-full my-8 relative"><MapboxMap {...props} /></div>,
  // Add more custom components like Callout here
};

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: `${post.metadata.title} | Travel Lab`,
    description: post.metadata.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return (
    <main className="min-h-screen bg-[var(--lab-bg)] text-[var(--lab-text-main)] flex flex-col md:flex-row">
      {/* Left Column: Content (Scrollable) */}
      <div className="w-full md:w-1/2 relative z-10 border-r border-[var(--lab-grid)] bg-[var(--lab-bg)] min-h-screen flex flex-col">
        <header className="p-8 border-b border-[var(--lab-grid)] bg-[var(--lab-panel)] sticky top-0 z-20">
          <div className="font-lab-mono text-[var(--lab-cyan)] text-xs mb-2">
            PROJECT_ID: {post.metadata.itinerary_id || 'UNKNOWN'} // {post.metadata.date}
          </div>
          <h1 className="text-3xl font-bold mb-4 leading-tight">{post.metadata.title}</h1>
          <p className="text-[var(--lab-text-sub)] text-sm">
            {post.metadata.summary}
          </p>
        </header>

        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          <div className="prose prose-invert prose-cyan max-w-none">
            <MDXRemote source={post.content} components={components} />
          </div>
          
          <footer className="mt-20 pt-8 border-t border-[var(--lab-grid)] font-lab-mono text-xs text-[var(--lab-text-sub)]">
            END_OF_REPORT
          </footer>
        </div>
      </div>

      {/* Right Column: Map (Sticky) */}
      <div className="hidden md:block w-1/2 h-screen sticky top-0 right-0">
        <MapboxMap />
        {/* Overlay Grid */}
        <div className="absolute inset-0 lab-grid-bg opacity-20 pointer-events-none" />
        
        {/* Status Overlay */}
        <div className="absolute bottom-4 left-4 font-lab-mono text-xs text-[var(--lab-cyan)] bg-black/80 p-2 border border-[var(--lab-cyan)]">
          LIVE_TRACKING: ACTIVE
        </div>
      </div>
    </main>
  );
}
