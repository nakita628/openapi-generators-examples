import { os } from '@orpc/server'
import * as z from 'zod'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    summary: 'Health check endpoint',
    description:
      'Returns the health status of the API. This endpoint is useful for monitoring,\nuptime checks, and load balancer health checks. Always returns a 200 status\nwhen the API is operational.\n',
    successDescription: 'OK - API is healthy and operational',
  })
  .output(
    z.object({
      status: z
        .literal('ok')
        .meta({ examples: ['ok'] })
        .exactOptional(),
      timestamp: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2025-12-08T10:30:00.000Z'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
