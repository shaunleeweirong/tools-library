import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import { Tool, ToolWithContent } from './types';

const toolsDirectory = path.join(process.cwd(), 'tools');

/**
 * Get all tools from the /tools directory
 * Returns tool metadata without content
 */
export function getAllTools(): Tool[] {
  try {
    // Check if directory exists
    if (!fs.existsSync(toolsDirectory)) {
      console.error('[tools] Tools directory does not exist:', toolsDirectory);
      return [];
    }

    const fileNames = fs.readdirSync(toolsDirectory);
    const mdFiles = fileNames.filter((name) => name.endsWith('.md'));

    const tools = mdFiles.map((fileName) => {
      const id = fileName.replace(/\.md$/, '');
      const fullPath = path.join(toolsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        id,
        name: data.name || id,
        shortDescription: data.shortDescription || '',
        fullDescription: data.fullDescription || '',
        category: data.category || 'Uncategorized',
        thumbnailImage: data.thumbnailImage || '/images/default-tool.png',
        screenshots: data.screenshots || [],
        technicalRequirements: data.technicalRequirements || '',
        repositoryUrl: data.repositoryUrl || '',
        price: data.price || 50,
        pricingType: data.pricingType || 'one_time',
        externalUrl: data.externalUrl || '',
        lastUpdated: data.lastUpdated || '',
        popular: data.popular || false,
      } as Tool;
    });

    return tools;
  } catch (error) {
    console.error('[tools] Error reading tools directory:', error);
    return [];
  }
}

/**
 * Get a single tool by ID (without content)
 */
export function getToolById(id: string): Tool | null {
  try {
    const fullPath = path.join(toolsDirectory, `${id}.md`);

    if (!fs.existsSync(fullPath)) {
      console.error('[tools] Tool not found:', id);
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data } = matter(fileContents);

    return {
      id,
      name: data.name || id,
      shortDescription: data.shortDescription || '',
      fullDescription: data.fullDescription || '',
      category: data.category || 'Uncategorized',
      thumbnailImage: data.thumbnailImage || '/images/default-tool.png',
      screenshots: data.screenshots || [],
      technicalRequirements: data.technicalRequirements || '',
      repositoryUrl: data.repositoryUrl || '',
      price: data.price || 50,
      pricingType: data.pricingType || 'one_time',
      externalUrl: data.externalUrl || '',
      lastUpdated: data.lastUpdated || '',
      popular: data.popular || false,
    } as Tool;
  } catch (error) {
    console.error('[tools] Error reading tool:', id, error);
    return null;
  }
}

/**
 * Get only popular tools
 */
export function getPopularTools(): Tool[] {
  return getAllTools().filter(tool => tool.popular);
}

/**
 * Get tool with parsed HTML content
 */
export async function getToolContent(id: string): Promise<ToolWithContent | null> {
  try {
    const fullPath = path.join(toolsDirectory, `${id}.md`);

    if (!fs.existsSync(fullPath)) {
      console.error('[tools] Tool not found:', id);
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // Parse Markdown to HTML
    const processedContent = await remark()
      .use(html)
      .process(content);
    const contentHtml = processedContent.toString();

    return {
      id,
      name: data.name || id,
      shortDescription: data.shortDescription || '',
      fullDescription: data.fullDescription || '',
      category: data.category || 'Uncategorized',
      thumbnailImage: data.thumbnailImage || '/images/default-tool.png',
      screenshots: data.screenshots || [],
      technicalRequirements: data.technicalRequirements || '',
      repositoryUrl: data.repositoryUrl || '',
      price: data.price || 50,
      pricingType: data.pricingType || 'one_time',
      externalUrl: data.externalUrl || '',
      lastUpdated: data.lastUpdated || '',
      popular: data.popular || false,
      content: contentHtml,
    } as ToolWithContent;
  } catch (error) {
    console.error('[tools] Error reading tool content:', id, error);
    return null;
  }
}

/**
 * Get all tool IDs for static generation
 */
export function getAllToolIds(): string[] {
  try {
    if (!fs.existsSync(toolsDirectory)) {
      return [];
    }

    const fileNames = fs.readdirSync(toolsDirectory);
    return fileNames
      .filter((name) => name.endsWith('.md'))
      .map((name) => name.replace(/\.md$/, ''));
  } catch (error) {
    console.error('[tools] Error getting tool IDs:', error);
    return [];
  }
}
