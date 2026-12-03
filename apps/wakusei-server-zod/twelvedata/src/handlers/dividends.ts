import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      range: RangeEnumSchema.exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      adjust: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(GetDividends200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
