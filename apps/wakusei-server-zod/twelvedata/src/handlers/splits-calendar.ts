import { os } from '@orpc/server'
import * as z from 'zod'
import { SplitsCalendarResponseItemSchema } from '../components'

export const getSplitsCalendar = os
  .route({
    method: 'GET',
    path: '/splits_calendar',
    tags: ['fundamentals'],
    summary: 'Splits calendar',
    description:
      'The splits calendar endpoint provides a detailed calendar of past stock split events within a specified date range. By setting the `start_date` and `end_date` parameters, users can retrieve a list of stock splits, including the company name, split ratio, and effective date. This endpoint is useful for tracking changes in stock structure and analyzing how past splits affected stock prices.',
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
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
      page: z.string().default('1').exactOptional(),
    }),
  )
  .output(z.array(SplitsCalendarResponseItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
