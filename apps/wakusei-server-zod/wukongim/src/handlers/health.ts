import { os } from '@orpc/server'
import * as z from 'zod'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['System'],
    summary: 'Health Check',
    description: 'Check the health status of the WuKongIM server and cluster',
    successDescription: 'Server is healthy',
  })
  .output(
    z.object({
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
