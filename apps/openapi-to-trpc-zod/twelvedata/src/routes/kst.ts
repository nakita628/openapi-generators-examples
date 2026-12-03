import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesKst200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const kstRouter = t.router({
  getKst: t.procedure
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
        roc_period_1: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
        roc_period_2: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(15n)
          .exactOptional(),
        roc_period_3: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(20n)
          .exactOptional(),
        roc_period_4: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(30n)
          .exactOptional(),
        sma_period_1: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
        sma_period_2: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
        sma_period_3: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
        sma_period_4: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(15n)
          .exactOptional(),
        signal_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(9n)
          .exactOptional(),
        include_ohlc: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetTimeSeriesKst200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
