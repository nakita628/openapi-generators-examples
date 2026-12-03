import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FormatEnumSchema,
  GetQuote200ResponseSchema,
  IntervalEnumSchema,
  TypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const quoteRouter = t.router({
  getQuote: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        interval: IntervalEnumSchema.exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        volume_time_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(9n)
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        prepost: z.boolean().default(false).exactOptional(),
        eod: z.boolean().default(false).exactOptional(),
        rolling_period: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(24n)
          .exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
        timezone: z.string().default('Exchange').exactOptional(),
      }),
    )
    .output(GetQuote200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
