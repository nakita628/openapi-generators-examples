import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': type('string'),
    }),
  )
  .output(type(SplitsCalendarResponseItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
