import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetEarningsCalendar200ResponseSchema } from '../components'

export const getEarningsCalendar = os
  .route({
    method: 'GET',
    path: '/earnings_calendar',
    tags: ['fundamentals'],
    summary: 'Earnings calendar',
    description:
      'The earnings calendar endpoint provides a schedule of company earnings announcements for a specified date range. By default, it returns earnings data for the current day. Users can customize the date range using the `start_date` and `end_date` parameters to retrieve earnings information for specific periods. This endpoint is useful for tracking upcoming earnings reports and planning around key financial announcements.',
  })
  .input(
    type({
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetEarningsCalendar200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
