import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesSum200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getSum = os
  .route({
    method: 'GET',
    path: '/sum',
    tags: ['technical_indicator'],
    summary: 'Summation',
    description:
      'The Summation (SUM) endpoint calculates the cumulative total of a specified data series over a defined time period. It returns a numerical value representing the sum, which can be used to track the aggregate value of financial data, such as stock prices or trading volumes, over time. This endpoint is useful for users needing to compute the total accumulation of a dataset for further analysis or reporting.',
  })
  .input(
    z.object({
      symbol: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      interval: IntervalEnumSchema,
      outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      type: TypeEnumSchema.exactOptional(),
      timezone: z.string().default('Exchange').exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      date: z.string().exactOptional(),
      order: OrderEnumSchema.exactOptional(),
      prepost: z.stringbool().default(false).exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
      previous_close: z.stringbool().default(false).exactOptional(),
      adjust: AdjustEnumSchema.exactOptional(),
      series_type: SeriesTypeEnumSchema.exactOptional(),
      time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
      include_ohlc: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GetTimeSeriesSum200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
