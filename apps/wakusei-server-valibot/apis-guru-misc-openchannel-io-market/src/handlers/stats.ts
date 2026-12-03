import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      field: v.string(),
      appId: v.string(),
      userId: v.optional(v.string()),
      value: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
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
    v.object({
      period: v.picklist(['day', 'month']),
      fields: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      query: v.optional(v.string()),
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
    v.object({
      fields: v.string(),
      query: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
