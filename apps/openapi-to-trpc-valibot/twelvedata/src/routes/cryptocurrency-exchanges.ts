import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetCryptocurrencyExchanges200ResponseSchema } from '../components'

const t = initTRPC.create()

export const cryptocurrencyExchangesRouter = t.router({
  getCryptocurrencyExchanges: t.procedure
    .input(
      v.object({ format: v.optional(FormatEnumSchema), delimiter: v.optional(v.string(), ';') }),
    )
    .output(GetCryptocurrencyExchanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
