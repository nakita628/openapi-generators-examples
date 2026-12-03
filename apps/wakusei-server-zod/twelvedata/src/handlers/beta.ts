import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesBeta200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  SeriesTypeEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getBeta = os
  .route({
    method: 'GET',
    path: '/beta',
    tags: ['technical_indicator'],
    summary: 'Beta indicator',
    description:
      "The Beta Indicator endpoint provides data on a security's sensitivity to market movements by comparing its price changes to a benchmark index. It returns the beta value, which quantifies the systematic risk of the security relative to the market. This information is useful for evaluating how much a security's price is expected to move in relation to market changes.",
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
      series_type_1: SeriesTypeEnumSchema.exactOptional(),
      series_type_2: SeriesTypeEnumSchema.exactOptional(),
      time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
      include_ohlc: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GetTimeSeriesBeta200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
