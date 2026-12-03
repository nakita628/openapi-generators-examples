import { os } from '@orpc/server'
import * as z from 'zod'
import { AiAgentSchema } from '../components'

export const getAiAgentDefault = os
  .route({
    method: 'GET',
    path: '/ai_agent_default',
    tags: ['AI'],
    summary: 'Get AI agent default configuration',
    description: 'Get the AI agent default config.',
    successDescription:
      'A successful response including the default agent configuration.\nThis response can be one of the following four objects:\n* AI agent for questions\n* AI agent for text generation\n* AI agent for freeform metadata extraction\n* AI agent for structured metadata extraction.\nThe response depends on the agent configuration requested in this endpoint.',
  })
  .input(
    z.object({
      mode: z.enum(['ask', 'text_gen', 'extract', 'extract_structured']),
      language: z.string().exactOptional(),
      model: z.string().exactOptional(),
    }),
  )
  .output(AiAgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
