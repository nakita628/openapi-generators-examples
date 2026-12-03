import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetCurrencyConversion200ResponseSchema } from '../components'

const t = initTRPC.create()

export const currencyConversionRouter = t.router({
  getCurrencyConversion: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        amount: z.number(),
        date: z.string().exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    )
    .output(GetCurrencyConversion200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
