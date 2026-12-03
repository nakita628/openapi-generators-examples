import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetExchangeRate200ResponseSchema } from '../components'

export const getExchangeRate = os
  .route({
    method: 'GET',
    path: '/exchange_rate',
    tags: ['currencies'],
    summary: 'Exchange rate',
    description:
      'The exchange rate endpoint provides real-time exchange rates for specified currency pairs, including both forex and cryptocurrency. It returns the current exchange rate value between two currencies, allowing users to quickly access up-to-date conversion rates for financial transactions or market analysis.',
  })
  .input(
    v.object({
      symbol: v.string(),
      date: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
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
      timezone: v.optional(v.string()),
    }),
  )
  .output(GetExchangeRate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
