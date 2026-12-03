import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesT3ma200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getT3ma = os
  .route({
    method: 'GET',
    path: '/t3ma',
    tags: ['technical_indicator'],
    summary: 'Triple exponential moving average',
    description:
      'The Triple Exponential Moving Average (T3MA) endpoint calculates a smoothed moving average using three exponential moving averages on price data. It returns a dataset that highlights price trends with reduced lag, offering precise trend analysis. This is useful for identifying trend direction and potential reversal points.',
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
      v_factor: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0.7)
        .exactOptional(),
      include_ohlc: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GetTimeSeriesT3ma200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
