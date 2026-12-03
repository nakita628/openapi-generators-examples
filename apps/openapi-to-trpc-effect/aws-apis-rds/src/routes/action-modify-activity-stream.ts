import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyActivityStreamRouter = t.router({
  getActionModifyActivityStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.optionalKey(Schema.String),
          AuditPolicyState: Schema.optionalKey(Schema.Literals(['locked', 'unlocked'])),
          Action: Schema.Literal('ModifyActivityStream'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyActivityStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyActivityStream'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
