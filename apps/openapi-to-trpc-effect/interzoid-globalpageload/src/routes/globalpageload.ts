import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const globalpageloadRouter = t.router({
  getGlobalpageload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ license: Schema.String, origin: Schema.String, url: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String),
          Contents: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
          Origin: Schema.optionalKey(Schema.String),
          PageResponseStatus: Schema.optionalKey(Schema.String),
          Seconds: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
