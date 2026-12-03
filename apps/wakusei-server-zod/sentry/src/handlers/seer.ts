import { os } from '@orpc/server'
import * as z from 'zod'

export const getSeerModels = os
  .route({
    method: 'GET',
    path: '/seer/models/',
    tags: ['Seer'],
    summary: 'List Seer AI Models',
    description:
      'Get list of actively used LLM model names from Seer.\n\nReturns the list of AI models that are currently used in production in Seer.\nThis endpoint does not require authentication and can be used to discover which models Seer uses.\n\nRequests to this endpoint should use the region-specific domain\neg. `us.sentry.io` or `de.sentry.io`',
  })
  .output(
    z
      .object({
        models: z.array(z.string()).meta({ description: 'Names of the LLM models Seer uses' }),
      })
      .meta({
        description: 'Response containing list of actively used LLM model names from Seer.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
