import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionStartActivityStreamRouter = t.router({
  getActionStartActivityStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String,
          Mode: Schema.Literals(['sync', 'async']),
          KmsKeyId: Schema.String,
          ApplyImmediately: Schema.optionalKey(Schema.Boolean),
          EngineNativeAuditFieldsIncluded: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('StartActivityStream'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartActivityStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StartActivityStream'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
