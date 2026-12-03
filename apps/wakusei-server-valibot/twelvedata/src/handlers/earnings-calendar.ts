import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      dp: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '2',
        ),
      ),
    }),
  )
  .output(GetEarningsCalendar200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
