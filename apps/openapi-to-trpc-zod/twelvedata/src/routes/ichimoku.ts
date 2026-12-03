import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesIchimoku200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const ichimokuRouter = t.router({
  getIchimoku: t.procedure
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
        conversion_line_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(9n)
          .exactOptional(),
        base_line_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(26n)
          .exactOptional(),
        leading_span_b_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(52n)
          .exactOptional(),
        lagging_span_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(26n)
          .exactOptional(),
        include_ahead_span_period: z.boolean().default(true).exactOptional(),
        include_ohlc: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetTimeSeriesIchimoku200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
