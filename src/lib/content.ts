import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content');

export interface ContentItem {
  slug: string;
  title: string;
  description: string;
  keywords: string;
  content: string;
  [key: string]: any;
}

export async function getContentBySlug(
  type: 'services' | 'locations' | 'templates',
  slug: string
): Promise<ContentItem | null> {
  try {
    const fullPath = path.join(contentDirectory, type, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    const processedContent = await remark().use(html).process(content);
    const contentHtml = processedContent.toString();

    return {
      slug,
      content: contentHtml,
      ...data,
    } as ContentItem;
  } catch (error) {
    console.error(`Error loading content for ${type}/${slug}:`, error);
    return null;
  }
}

export function getAllContentSlugs(type: 'services' | 'locations' | 'templates'): string[] {
  try {
    const fullPath = path.join(contentDirectory, type);
    const filenames = fs.readdirSync(fullPath);
    return filenames
      .filter(name => name.endsWith('.md'))
      .map(name => name.replace(/\.md$/, ''));
  } catch (error) {
    console.error(`Error getting slugs for ${type}:`, error);
    return [];
  }
}

export async function getAllContent(type: 'services' | 'locations'): Promise<ContentItem[]> {
  const slugs = getAllContentSlugs(type);
  const content = await Promise.all(
    slugs.map(slug => getContentBySlug(type, slug))
  );
  return content.filter(Boolean) as ContentItem[];
}