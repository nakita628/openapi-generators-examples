import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FormatEnumSchema, GetCryptocurrencyExchanges200ResponseSchema } from '../components'

const t = initTRPC.create()

export const cryptocurrencyExchangesRouter = t.router({
  getCryptocurrencyExchanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(FormatEnumSchema),
          delimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(';'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCryptocurrencyExchanges200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
