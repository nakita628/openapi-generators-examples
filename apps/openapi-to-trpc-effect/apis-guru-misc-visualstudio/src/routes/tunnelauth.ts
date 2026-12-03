import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tunnelauthRouter = t.router({
  getTunnelauth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          cluster: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pb: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTunnelauth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          op: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          cluster: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
