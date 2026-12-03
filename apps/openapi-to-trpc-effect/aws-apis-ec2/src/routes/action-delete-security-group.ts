import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteSecurityGroupRouter = t.router({
  getActionDeleteSecurityGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.optionalKey(Schema.String),
          GroupName: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteSecurityGroup'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSecurityGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteSecurityGroup'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
