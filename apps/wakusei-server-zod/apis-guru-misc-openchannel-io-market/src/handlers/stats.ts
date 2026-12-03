import { os } from '@orpc/server'
import * as z from 'zod'

export const postStatsIncrementField = os
  .route({
    method: 'POST',
    path: '/stats/increment/{field}',
    tags: ['stats: Find marketplace statistics'],
    summary: 'Increments a statistics field',
    description: 'increment a statistics field',
    successStatus: 201,
  })
  .input(
    z.object({
      field: z.string(),
      appId: z.string(),
      userId: z.string().exactOptional(),
      value: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsSeriesPeriodFields = os
  .route({
    method: 'GET',
    path: '/stats/series/{period}/{fields}',
    tags: ['stats: Find marketplace statistics'],
    summary: 'Return a timeseries for a particular field',
    description:
      'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
  })
  .input(
    z.object({
      period: z.enum(['day', 'month']),
      fields: z.string(),
      start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      query: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsTotal = os
  .route({
    method: 'GET',
    path: '/stats/total',
    tags: ['stats: Find marketplace statistics'],
    summary: 'Returns the total number of events for a particular field.',
  })
  .input(
    z.object({
      fields: z.string(),
      query: z.string().exactOptional(),
      start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
