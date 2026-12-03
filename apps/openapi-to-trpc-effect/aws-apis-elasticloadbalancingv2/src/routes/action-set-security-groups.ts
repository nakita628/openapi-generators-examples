import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSecurityGroupsRouter = t.router({
  getActionSetSecurityGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerArn: Schema.String,
          SecurityGroups: Schema.Array(SecurityGroupIdSchema),
          Action: Schema.Literal('SetSecurityGroups'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSecurityGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetSecurityGroups'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
