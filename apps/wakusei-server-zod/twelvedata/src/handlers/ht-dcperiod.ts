import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesHtDcPeriod200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getHtDcperiod = os
  .route({
    method: 'GET',
    path: '/ht_dcperiod',
    tags: ['technical_indicator'],
    summary: 'Hilbert transform dominant cycle period',
    description:
      "The Hilbert Transform Dominant Cycle Period (HT_DCPERIOD) endpoint calculates the dominant cycle length of a financial instrument's price data. It returns a numerical value representing the cycle period, which traders can use to identify prevailing market cycles and adjust their trading strategies accordingly.",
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
      include_ohlc: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GetTimeSeriesHtDcPeriod200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
