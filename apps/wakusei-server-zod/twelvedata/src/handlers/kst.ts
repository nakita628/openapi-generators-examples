import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesKst200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getKst = os
  .route({
    method: 'GET',
    path: '/kst',
    tags: ['technical_indicator'],
    summary: 'Know sure thing',
    description:
      'The Know Sure Thing (KST) endpoint provides a momentum oscillator that combines four smoothed rates of change into a single trend-following indicator. This endpoint returns data that helps users identify potential trend reversals, as well as overbought or oversold conditions in the market.',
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
      roc_period_1: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      roc_period_2: z.coerce.bigint().pipe(z.int64()).default(15n).exactOptional(),
      roc_period_3: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
      roc_period_4: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
      sma_period_1: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      sma_period_2: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      sma_period_3: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      sma_period_4: z.coerce.bigint().pipe(z.int64()).default(15n).exactOptional(),
      signal_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
      include_ohlc: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GetTimeSeriesKst200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
