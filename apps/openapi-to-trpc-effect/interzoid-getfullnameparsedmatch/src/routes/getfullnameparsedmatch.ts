import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getfullnameparsedmatchRouter = t.router({
  getGetfullnameparsedmatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          license: Schema.String,
          firstname: Schema.String,
          lastname: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
          Simkey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
