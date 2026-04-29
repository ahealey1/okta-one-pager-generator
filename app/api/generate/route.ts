import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { SYSTEM_PROMPT } from '../../../lib/prompt'
import type { OnePagerData, FormData } from '../../../lib/types'

const client = new Anthropic()

function buildUserMessage(form: FormData): string {
  const lines: string[] = []

  if (form.customerName) {
    lines.push(`Customer / Account Name: ${form.customerName}`)
  }

  lines.push(`Industry: ${form.industry}`)
  lines.push(`Primary Audience: ${form.audience}`)
  lines.push(`What they are trying to accomplish: ${form.useCase}`)
  lines.push(`Key pain points: ${form.painPoints}`)

  if (form.additionalContext) {
    lines.push(`Additional context: ${form.additionalContext}`)
  }

  lines.push('')
  lines.push('Generate a one-pager for this customer context. Return ONLY the JSON object matching the schema — no markdown, no code fences, no commentary.')

  return lines.join('\n')
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'ANTHROPIC_API_KEY is not configured. Add it to your environment variables.' },
      { status: 500 }
    )
  }

  let form: FormData
  try {
    form = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!form.industry || !form.audience || !form.useCase || !form.painPoints) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: buildUserMessage(form),
        },
      ],
    })

    const rawContent = message.content[0]
    if (rawContent.type !== 'text') {
      return NextResponse.json({ error: 'Unexpected response type from Claude' }, { status: 500 })
    }

    // Strip any accidental markdown fences
    const jsonText = rawContent.text.trim().replace(/^```json?\s*/i, '').replace(/\s*```$/i, '').trim()

    let data: OnePagerData
    try {
      data = JSON.parse(jsonText)
    } catch {
      return NextResponse.json(
        { error: 'Failed to parse response from Claude. Please try again.' },
        { status: 500 }
      )
    }

    return NextResponse.json(data)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json(
      { error: `Generation failed: ${message}` },
      { status: 500 }
    )
  }
}
