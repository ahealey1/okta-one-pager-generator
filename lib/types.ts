export interface OnePagerData {
  platform: 'okta' | 'auth0'
  productBadge: string
  eyebrow: string
  headline: string
  heroSubtitle: string
  stats: Array<{ number: string; label: string; source: string }>
  capabilities: Array<{ icon: string; title: string; description: string }>
  useCases: Array<{ industry: string; description: string }>
  whyPoints: string[]
  footerCta: string
}

export interface FormData {
  customerName: string
  industry: string
  audience: string
  useCase: string
  painPoints: string
  additionalContext: string
}

export type AppState = 'idle' | 'generating' | 'result' | 'error'
