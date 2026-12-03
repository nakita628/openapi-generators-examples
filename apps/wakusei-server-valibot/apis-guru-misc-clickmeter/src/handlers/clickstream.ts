import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema } from '../components'

export const getClickstream = os
  .route({
    method: 'GET',
    path: '/clickstream',
    tags: ['ClickStream'],
    summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
  })
  .input(
    v.object({
      group: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      datapoint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      conversion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      filter: v.optional(v.picklist(['', 'spiders', 'uniques', 'nonuniques', 'conversions'])),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
