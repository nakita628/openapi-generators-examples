import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticators: Schema.optionalKey(
            Schema.Struct({
              installed: Schema.optionalKey(Schema.Array(Schema.String)),
              configured: Schema.optionalKey(Schema.Array(Schema.String)),
              enabled: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          configuration: Schema.optionalKey(Schema.Struct({})),
          role: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          release: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          services: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
