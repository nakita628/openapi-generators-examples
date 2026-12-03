import { os } from '@orpc/server'
import * as z from 'zod'
import { GetRateLimitsResponseSchema } from '../components'

export const getRateLimits = os
  .route({
    method: 'GET',
    path: '/rate_limits',
    tags: ['Settings'],
    summary: 'Get rate limits',
    description: 'Get rate limits usage and quotas',
    successDescription: 'Get Rate Limits Response',
  })
  .input(
    z.object({
      server_side: z
        .stringbool()
        .meta({
          description: 'Whether to include server-side platform limits or not',
          writeOnly: true,
        })
        .exactOptional(),
      android: z
        .stringbool()
        .meta({ description: 'Whether to include Android platform limits or not', writeOnly: true })
        .exactOptional(),
      ios: z
        .stringbool()
        .meta({ description: 'Whether to include iOS platform limits or not', writeOnly: true })
        .exactOptional(),
      web: z
        .stringbool()
        .meta({ description: 'Whether to include web platform limits or not', writeOnly: true })
        .exactOptional(),
      endpoints: z
        .string()
        .meta({
          description: 'Specific endpoints to show limits for, as a comma-separated list of values',
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(GetRateLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
