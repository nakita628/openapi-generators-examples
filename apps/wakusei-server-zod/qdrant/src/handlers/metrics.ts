import { os } from '@orpc/server'
import * as z from 'zod'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Service'],
    summary: 'Collect Prometheus metrics data',
    description:
      'Collect metrics data including app info, collections info, cluster info and statistics',
    successDescription: 'Metrics data in Prometheus format',
  })
  .input(
    z.object({
      anonymize: z.stringbool().exactOptional(),
      per_collection: z.stringbool().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(60)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
