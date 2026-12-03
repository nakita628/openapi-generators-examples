import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetCommodities200ResponseSchema } from '../components'

export const getCommodities = os
  .route({
    method: 'GET',
    path: '/commodities',
    tags: ['reference_data'],
    summary: 'Commodities',
    description:
      'The commodities endpoint provides a daily updated list of available commodity pairs, across precious metals, livestock, softs, grains, etc.',
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      category: v.optional(v.string()),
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
  .output(GetCommodities200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
