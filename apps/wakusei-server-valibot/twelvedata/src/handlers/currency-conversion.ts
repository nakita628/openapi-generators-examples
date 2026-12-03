import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetCurrencyConversion200ResponseSchema } from '../components'

export const getCurrencyConversion = os
  .route({
    method: 'GET',
    path: '/currency_conversion',
    tags: ['currencies'],
    summary: 'Currency conversion',
    description:
      'The currency conversion endpoint provides real-time exchange rates and calculates the converted amount for specified currency pairs, including both forex and cryptocurrencies. This endpoint is useful for obtaining up-to-date conversion values between two currencies, facilitating tasks such as financial reporting, e-commerce transactions, and travel budgeting.',
  })
  .input(
    v.object({
      symbol: v.string(),
      amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
  .output(GetCurrencyConversion200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
