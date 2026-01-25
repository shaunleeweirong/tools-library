// Tool interface - represents a tool from Markdown frontmatter
export interface Tool {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription?: string;
  category: string;
  thumbnailImage: string;
  screenshots?: string[];
  technicalRequirements?: string;
  repositoryUrl: string;
  price: number; // in dollars (display only - purchases on external site)
  pricingType: 'one_time' | 'subscription'; // informational display
  externalUrl: string; // external site for purchase
  lastUpdated?: string;
  popular?: boolean;
}

// Tool with parsed content
export interface ToolWithContent extends Tool {
  content: string; // HTML content from parsed Markdown
}

// Site configuration interface
export interface SiteConfig {
  site: {
    name: string;
    tagline: string;
    contactEmail: string;
  };
}

// Transaction interface - represents a purchase record
export interface Transaction {
  id: string;
  stripeSessionId: string;
  email: string;
  name: string;
  amount: number; // in cents
  toolId: string;
  createdAt: string;
}

// Checkout request body
export interface CheckoutRequest {
  toolId: string;
  amount: number; // in cents
}

// Checkout response
export interface CheckoutResponse {
  url: string;
}

// Error response
export interface ErrorResponse {
  error: string;
  message: string;
}
