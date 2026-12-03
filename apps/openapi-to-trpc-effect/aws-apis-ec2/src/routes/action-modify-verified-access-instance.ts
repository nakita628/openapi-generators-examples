import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessInstanceRouter = t.router({
  getActionModifyVerifiedAccessInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VerifiedAccessInstanceId: Schema.String,
          Description: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          ClientToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyVerifiedAccessInstance'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyVerifiedAccessInstance'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
