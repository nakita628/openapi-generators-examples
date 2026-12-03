import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesStochRsi200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeStochrsiEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getStochrsi = os
  .route({
    method: 'GET',
    path: '/stochrsi',
    tags: ['technical_indicator'],
    summary: 'Stochastic relative strength index',
    description:
      'The Stochastic Relative Strength Index (Stochastic RSI) endpoint calculates the Stochastic RSI values for a given financial instrument, providing data on its momentum and potential price reversals. This endpoint returns time-series data, including the %K and %D lines, which help users identify overbought or oversold conditions. Ideal for traders seeking to refine entry and exit points by analyzing short-term price movements.',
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
      series_type: SeriesTypeStochrsiEnumSchema.exactOptional(),
      rsi_length: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
      stoch_length: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
      k_period: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
      slow_kma_type: z.string().exactOptional(),
      d_period: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
      slow_dma_type: z.string().exactOptional(),
      include_ohlc: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GetTimeSeriesStochRsi200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
