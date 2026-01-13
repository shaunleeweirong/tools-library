import { SiteConfig } from './types';
import siteConfigData from '@/config/site.json';

/**
 * Get site configuration
 * Loaded from /config/site.json at build time
 */
export function getSiteConfig(): SiteConfig {
  return siteConfigData as SiteConfig;
}

/**
 * Get site metadata
 */
export function getSiteMetadata() {
  const config = getSiteConfig();
  return {
    name: config.site.name,
    tagline: config.site.tagline,
    contactEmail: config.site.contactEmail,
  };
}
