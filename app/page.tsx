'use client'

import { useState } from 'react'
import Image from 'next/image'
import { GeneratorForm } from '../components/GeneratorForm'
import { LoadingState } from '../components/LoadingState'
import { OnePagerPreview } from '../components/OnePagerPreview'
import type { AppState, FormData, OnePagerData } from '../lib/types'

export default function Home() {
  const [state, setState] = useState<AppState>('idle')
  const [data, setData] = useState<OnePagerData | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async (form: FormData) => {
    setState('generating')
    setError(null)
    setData(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const json = await res.json()

      if (!res.ok) {
        setError(json.error ?? 'Something went wrong. Please try again.')
        setState('error')
        return
      }

      setData(json)
      setState('result')
    } catch {
      setError('Network error. Check your connection and try again.')
      setState('error')
    }
  }

  const handleReset = () => {
    setState('idle')
    setData(null)
    setError(null)
  }

  const handlePrint = () => window.print()

  return (
    <main className="min-h-screen bg-snow">
      {/* Header */}
      <header className="bg-carbon sticky top-0 z-30 shadow-lg no-print">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/okta-wordmark-white.png"
              alt="Okta"
              height={22}
              width={77}
              style={{ height: 22, width: 'auto' }}
            />
            <div className="w-px h-5 bg-white/15" />
            <span className="text-[12px] text-white/60 hidden sm:block">One-Pager Generator</span>
          </div>
          {state === 'result' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="px-3 py-2 rounded-lg text-[12px] text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                Generate another
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-[12px] font-semibold text-white bg-sky hover:bg-cobalt transition-colors cursor-pointer"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="5" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M4 5V2H12V5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M4 11H12" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M4 13H9" stroke="currentColor" strokeWidth="1.3"/>
                </svg>
                Save as PDF
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Idle: form */}
      {state === 'idle' && (
        <div className="max-w-2xl mx-auto px-6 py-16">
          {/* Hero */}
          <div className="mb-10">
            <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-sky">Okta for AI Agents</span>
            <h1 className="mt-2 text-[38px] font-bold text-carbon tracking-tight leading-tight">
              Generate your one-pager
            </h1>
            <p className="mt-3 text-[16px] text-slate leading-relaxed">
              Enter your customer context and get a fully branded, print-ready Okta one-pager in seconds.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-sand p-8 shadow-sm">
            <GeneratorForm onSubmit={handleGenerate} isLoading={false} />
          </div>
        </div>
      )}

      {/* Generating */}
      {state === 'generating' && (
        <div className="max-w-2xl mx-auto px-6 py-16">
          <div className="bg-white rounded-2xl border border-sand p-8 shadow-sm">
            <LoadingState />
          </div>
        </div>
      )}

      {/* Error */}
      {state === 'error' && (
        <div className="max-w-2xl mx-auto px-6 py-16">
          <div className="bg-white rounded-2xl border border-sand p-8 shadow-sm flex flex-col items-center gap-5 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#ef4444" strokeWidth="1.5"/>
                <path d="M12 8v4M12 16h.01" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <h2 className="text-[18px] font-semibold text-carbon">Generation failed</h2>
              <p className="mt-1.5 text-[14px] text-slate max-w-sm">{error}</p>
            </div>
            <button
              onClick={handleReset}
              className="px-6 py-3 rounded-xl bg-sky text-white text-[14px] font-semibold hover:bg-cobalt transition-colors cursor-pointer"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Result */}
      {state === 'result' && data && (
        <>
          {/* Action bar (non-print) */}
          <div className="no-print bg-white border-b border-sand">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-semibold text-carbon">
                  Your one-pager is ready
                </p>
                <p className="text-[12px] text-slate mt-0.5">
                  {data.productBadge} · {data.eyebrow}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-lg text-[13px] text-slate hover:text-carbon hover:bg-sand transition-all cursor-pointer border border-sand"
                >
                  Generate another
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-sky hover:bg-cobalt transition-colors cursor-pointer shadow-md shadow-sky/20"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <rect x="2" y="5" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M4 5V2H12V5" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M4 11H12" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M4 13H9" stroke="currentColor" strokeWidth="1.3"/>
                  </svg>
                  Save as PDF
                </button>
              </div>
            </div>
          </div>

          {/* One-pager preview — scaled to fit screen */}
          <div className="no-print bg-slate/5 py-10 px-6 flex justify-center overflow-x-auto">
            <div
              style={{
                transform: 'scale(0.75)',
                transformOrigin: 'top center',
                width: '8.5in',
                height: '11in',
                flexShrink: 0,
                marginBottom: '-2.75in', // compensate for scale shrink
              }}
            >
              <OnePagerPreview data={data} />
            </div>
          </div>

          {/* PDF instructions */}
          <div className="no-print max-w-3xl mx-auto px-6 py-8 text-center">
            <p className="text-[13px] text-gravel">
              To save as PDF: click <strong className="text-carbon">Save as PDF</strong> above, then in the print dialog select paper size <strong className="text-carbon">US Letter</strong>, margins <strong className="text-carbon">None</strong>, and enable <strong className="text-carbon">Background graphics</strong>.
            </p>
          </div>
        </>
      )}
    </main>
  )
}
