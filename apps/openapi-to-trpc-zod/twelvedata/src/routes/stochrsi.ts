import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const stochrsiRouter = t.router({
  getStochrsi: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        interval: IntervalEnumSchema,
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(30n)
          .exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        timezone: z.string().default('Exchange').exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        date: z.string().exactOptional(),
        order: OrderEnumSchema.exactOptional(),
        prepost: z.boolean().default(false).exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(-1n)
          .exactOptional(),
        previous_close: z.boolean().default(false).exactOptional(),
        adjust: AdjustEnumSchema.exactOptional(),
        series_type: SeriesTypeStochrsiEnumSchema.exactOptional(),
        rsi_length: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(14n)
          .exactOptional(),
        stoch_length: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(14n)
          .exactOptional(),
        k_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(3n)
          .exactOptional(),
        slow_kma_type: z.string().exactOptional(),
        d_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(3n)
          .exactOptional(),
        slow_dma_type: z.string().exactOptional(),
        include_ohlc: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetTimeSeriesStochRsi200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
