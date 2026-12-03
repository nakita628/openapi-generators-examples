import { os } from '@orpc/server'
import * as z from 'zod'
import { DividendsCalendarItemSchema } from '../components'

export const getDividendsCalendar = os
  .route({
    method: 'GET',
    path: '/dividends_calendar',
    tags: ['fundamentals'],
    summary: 'Dividends calendar',
    description:
      'The dividends calendar endpoint provides a detailed schedule of upcoming and past dividend events for specified date ranges. By using the `start_date` and `end_date` parameters, users can retrieve a list of companies issuing dividends, including the ex-dividend date and dividend amount. This endpoint is ideal for tracking dividend payouts and planning investment strategies based on dividend schedules.',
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
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    }),
  )
  .output(z.array(DividendsCalendarItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
