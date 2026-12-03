import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cityRouter = t.router({
  getCity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          lng: Schema.Number,
          lat: Schema.Number,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
