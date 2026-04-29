'use client'

import type { FormData } from '../lib/types'

const INDUSTRIES = [
  'Financial Services',
  'Healthcare',
  'Retail',
  'Technology',
  'Manufacturing',
  'Government',
  'Education',
  'Professional Services',
]

const AUDIENCES = [
  'CISO',
  'IAM Lead',
  'Security Architect',
  'AI Product Lead',
  'CTO / CIO',
  'Developer',
]

interface Props {
  onSubmit: (data: FormData) => void
  isLoading: boolean
}

export function GeneratorForm({ onSubmit, isLoading }: Props) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new window.FormData(e.currentTarget)
    onSubmit({
      customerName: (fd.get('customerName') as string) ?? '',
      industry: (fd.get('industry') as string) ?? '',
      audience: (fd.get('audience') as string) ?? '',
      useCase: (fd.get('useCase') as string) ?? '',
      painPoints: (fd.get('painPoints') as string) ?? '',
      additionalContext: (fd.get('additionalContext') as string) ?? '',
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Customer name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-semibold text-carbon" htmlFor="customerName">
          Customer / Account Name
          <span className="ml-1.5 text-[11px] font-normal text-gravel">(optional)</span>
        </label>
        <input
          id="customerName"
          name="customerName"
          type="text"
          placeholder="e.g. Acme Corp"
          className="w-full rounded-lg border border-sand bg-white px-4 py-3 text-[14px] text-carbon placeholder:text-gravel focus:outline-none focus:ring-2 focus:ring-sky/40 focus:border-sky transition-colors"
        />
      </div>

      {/* Industry + Audience row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-semibold text-carbon" htmlFor="industry">
            Industry <span className="text-sky">*</span>
          </label>
          <select
            id="industry"
            name="industry"
            required
            className="w-full rounded-lg border border-sand bg-white px-4 py-3 text-[14px] text-carbon focus:outline-none focus:ring-2 focus:ring-sky/40 focus:border-sky transition-colors cursor-pointer"
          >
            <option value="">Select an industry</option>
            {INDUSTRIES.map(ind => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-semibold text-carbon" htmlFor="audience">
            Primary Audience <span className="text-sky">*</span>
          </label>
          <select
            id="audience"
            name="audience"
            required
            className="w-full rounded-lg border border-sand bg-white px-4 py-3 text-[14px] text-carbon focus:outline-none focus:ring-2 focus:ring-sky/40 focus:border-sky transition-colors cursor-pointer"
          >
            <option value="">Select an audience</option>
            {AUDIENCES.map(aud => (
              <option key={aud} value={aud}>{aud}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Use case */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-semibold text-carbon" htmlFor="useCase">
          What are they trying to accomplish? <span className="text-sky">*</span>
        </label>
        <textarea
          id="useCase"
          name="useCase"
          required
          rows={3}
          placeholder="e.g. Deploy AI agents to automate customer support without compromising data security..."
          className="w-full rounded-lg border border-sand bg-white px-4 py-3 text-[14px] text-carbon placeholder:text-gravel focus:outline-none focus:ring-2 focus:ring-sky/40 focus:border-sky transition-colors resize-none"
        />
      </div>

      {/* Pain points */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-semibold text-carbon" htmlFor="painPoints">
          Key pain points <span className="text-sky">*</span>
        </label>
        <textarea
          id="painPoints"
          name="painPoints"
          required
          rows={3}
          placeholder="e.g. No visibility into shadow AI agents, over-permissioned service accounts, audit failures..."
          className="w-full rounded-lg border border-sand bg-white px-4 py-3 text-[14px] text-carbon placeholder:text-gravel focus:outline-none focus:ring-2 focus:ring-sky/40 focus:border-sky transition-colors resize-none"
        />
      </div>

      {/* Additional context */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-semibold text-carbon" htmlFor="additionalContext">
          Additional context
          <span className="ml-1.5 text-[11px] font-normal text-gravel">(optional)</span>
        </label>
        <textarea
          id="additionalContext"
          name="additionalContext"
          rows={2}
          placeholder="e.g. They recently had a security incident, are evaluating competitors, or have a compliance deadline..."
          className="w-full rounded-lg border border-sand bg-white px-4 py-3 text-[14px] text-carbon placeholder:text-gravel focus:outline-none focus:ring-2 focus:ring-sky/40 focus:border-sky transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-xl bg-sky text-white text-[15px] font-semibold hover:bg-cobalt disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-sky/20 cursor-pointer"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
            Generating...
          </>
        ) : (
          <>
            Generate one-pager
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </>
        )}
      </button>
    </form>
  )
}
