import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetPrice200ResponseSchema, TypeEnumSchema } from '../components'

export const getPrice = os
  .route({
    method: 'GET',
    path: '/price',
    tags: ['market_data'],
    summary: 'Latest price',
    description:
      'The latest price endpoint provides the latest market price for a specified financial instrument. It returns a single data point representing the current (or the most recently available) trading price.',
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      type: v.optional(TypeEnumSchema),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      prepost: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      dp: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      ),
    }),
  )
  .output(GetPrice200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
