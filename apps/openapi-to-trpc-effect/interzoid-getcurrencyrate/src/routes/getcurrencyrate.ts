import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getcurrencyrateRouter = t.router({
  getGetcurrencyrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, symbol: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String),
          Country: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
          Name: Schema.optionalKey(Schema.String),
          Rate: Schema.optionalKey(Schema.String),
          Symbol: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
