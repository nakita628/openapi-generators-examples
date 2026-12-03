import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetForexPairs200ResponseSchema } from '../components'

export const getForexPairs = os
  .route({
    method: 'GET',
    path: '/forex_pairs',
    tags: ['reference_data'],
    summary: 'Forex pairs',
    description:
      'The forex pairs endpoint provides a comprehensive list of all available foreign exchange currency pairs. It returns an array of forex pairs, which is updated daily.',
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      currency_base: v.optional(v.string()),
      currency_quote: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      outputsize: v.optional(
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
  .output(GetForexPairs200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
