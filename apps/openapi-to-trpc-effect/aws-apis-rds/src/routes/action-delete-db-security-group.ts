import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteDBSecurityGroupRouter = t.router({
  getActionDeleteDBSecurityGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBSecurityGroupName: Schema.String,
          Action: Schema.Literal('DeleteDBSecurityGroup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSecurityGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBSecurityGroup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
