import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetExchangeRate200ResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeRateRouter = t.router({
  getExchangeRate: t.procedure
    .input(
      z.object({
        symbol: z.string(),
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
    .output(GetExchangeRate200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
