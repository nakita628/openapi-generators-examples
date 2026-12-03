import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetCryptocurrencies200ResponseSchema } from '../components'

const t = initTRPC.create()

export const cryptocurrenciesRouter = t.router({
  getCryptocurrencies: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        currency_base: z.string().exactOptional(),
        currency_quote: z.string().exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(GetCryptocurrencies200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
