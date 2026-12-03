import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDividends200ResponseSchema, RangeEnumSchema } from '../components'

export const getDividends = os
  .route({
    method: 'GET',
    path: '/dividends',
    tags: ['fundamentals'],
    summary: 'Dividends',
    description:
      'The dividends endpoint provides historical dividend data for a specified stock, in many cases covering over a decade. It returns information on dividend payouts, including the ex-date, amount, and frequency. This endpoint is ideal for users tracking dividend histories or evaluating the income potential of stocks.',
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
      range: v.optional(RangeEnumSchema),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      adjust: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(GetDividends200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
