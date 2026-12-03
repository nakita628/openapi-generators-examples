import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string(),
      amount: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      date: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      timezone: z.string().exactOptional(),
    }),
  )
  .output(GetCurrencyConversion200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
