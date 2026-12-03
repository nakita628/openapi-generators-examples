import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdjustEnumSchema,
  FormatEnumSchema,
  GetTimeSeriesSarExt200ResponseSchema,
  IntervalEnumSchema,
  OrderEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const sarextRouter = t.router({
  getSarext: t.procedure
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
        start_value: z.number().default(0).exactOptional(),
        offset_on_reverse: z.number().default(0).exactOptional(),
        acceleration_limit_long: z.number().default(0.02).exactOptional(),
        acceleration_long: z.number().default(0.02).exactOptional(),
        acceleration_max_long: z.number().default(0.2).exactOptional(),
        acceleration_limit_short: z.number().default(0.02).exactOptional(),
        acceleration_short: z.number().default(0.02).exactOptional(),
        acceleration_max_short: z.number().default(0.2).exactOptional(),
        include_ohlc: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetTimeSeriesSarExt200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
