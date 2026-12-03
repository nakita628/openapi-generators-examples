import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getaddressmatchRouter = t.router({
  getGetaddressmatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, address: Schema.String })),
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
