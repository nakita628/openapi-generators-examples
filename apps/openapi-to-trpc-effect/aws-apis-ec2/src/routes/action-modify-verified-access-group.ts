import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessGroupRouter = t.router({
  getActionModifyVerifiedAccessGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VerifiedAccessGroupId: Schema.String,
          VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
          Description: Schema.optionalKey(Schema.String),
          ClientToken: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyVerifiedAccessGroup'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyVerifiedAccessGroup'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
