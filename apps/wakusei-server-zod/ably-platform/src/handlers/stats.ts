import { os } from '@orpc/server'
import * as z from 'zod'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['Stats'],
    summary: 'Retrieve usage statistics for an application',
    description:
      'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
  })
  .input(
    z.object({
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
      start: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      end: z.string().default('now').exactOptional(),
      direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
      unit: z.enum(['minute', 'hour', 'day', 'month']).default('minute').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
