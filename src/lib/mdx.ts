import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'src/content');

export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  itinerary_id?: string;
  [key: string]: any;
  location?: {
    latitude: number;
    longitude: number;
  };
}

export function getPostSlugs(directory: string = 'projects') {
  const dir = path.join(contentDirectory, directory);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir);
}

export function getPostBySlug(slug: string, directory: string = 'projects') {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(contentDirectory, directory, `${realSlug}.mdx`);
  
  if (!fs.existsSync(fullPath)) {
    throw new Error(`MDX file not found: ${fullPath}`);
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    metadata: data as PostMetadata,
    content,
  };
}

export function getAllPosts(directory: string = 'projects') {
  const slugs = getPostSlugs(directory);
  const posts = slugs
    .map((slug) => getPostBySlug(slug, directory))
    .sort((post1, post2) => (post1.metadata.date > post2.metadata.date ? -1 : 1));
  return posts;
}
