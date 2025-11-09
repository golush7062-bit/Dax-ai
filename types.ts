
export enum Page {
  Chat = 'Chat',
  DaxPlore = 'DaxPlore',
  Pricing = 'Pricing',
  Settings = 'Settings',
  Profile = 'Profile',
}

export type Theme = 
  'black' | 'dark-green' | 'colorful' | 'yellow' | 'nature' | 'galaxy' |
  'aurora-flow' | 'neo-lux' | 'velvet-motion' | 'golden-pulse' | 'diamond-drift' |
  'cyber-nova' | 'holo-grid' | 'plasma-core' | 'quantum-stream' | 'vortex-loop' |
  'beige-breeze' | 'dark-mist' | 'serenity-flow' | 'ocean-drift' | 'cloud-fade' |
  'prism-dance' | 'galaxy-ink' | 'lava-motion' | 'spectrum-flow' | 'dream-wave';

export type TextSize = 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export type SubscriptionPlan = 'Dax Lite' | 'Dax Pro' | 'Dax Max';

export interface TokenUsageRecord {
  timestamp: number;
  cost: number;
  message: string;
}