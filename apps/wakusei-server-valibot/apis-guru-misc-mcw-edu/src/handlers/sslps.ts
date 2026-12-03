import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSslpsMappedChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/sslps/mapped/{chr}/{start}/{stop}/{mapKey}',
    tags: ['SSLP'],
    summary: 'Returns a list SSLP for given position and assembly map',
  })
  .input(
    v.object({
      chr: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stop: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      mapKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
