import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      outputsize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '100',
        ),
      ),
      page: v.optional(v.optional(v.string(), '1')),
    }),
  )
  .output(v.array(SplitsCalendarResponseItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
