import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetCryptocurrencyExchanges200ResponseSchema } from '../components'

const t = initTRPC.create()

export const cryptocurrencyExchangesRouter = t.router({
  getCryptocurrencyExchanges: t.procedure
    .input(
      z.object({
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
      }),
    )
    .output(GetCryptocurrencyExchanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
