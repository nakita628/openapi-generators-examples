import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
    }),
  )
  .output(GetEarningsCalendar200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
