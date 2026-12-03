import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

export const getHits = os
  .route({
    method: 'GET',
    path: '/hits',
    tags: ['Hits'],
    summary: 'Retrieve the list of events related to this account.',
  })
  .input(
    z.object({
      timeframe: z.enum([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
    }),
  )
  .output(ApiCoreDtoClickStreamHitListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
