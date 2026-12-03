import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesSma200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getSma = os
  .route({
    method: 'GET',
    path: '/sma',
    tags: ['technical_indicator'],
    summary: 'Simple moving average',
    description:
      'The Simple Moving Average (SMA) endpoint calculates and returns the average price of a security over a user-defined time period. This endpoint provides a series of data points that represent the smoothed price trend, which can help users identify potential price movements and evaluate historical price behavior.',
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
  .output(GetTimeSeriesSma200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
