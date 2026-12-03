import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionApplySecurityGroupsToLoadBalancerRouter = t.router({
  getActionApplySecurityGroupsToLoadBalancer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          SecurityGroups: Schema.Array(SecurityGroupIdSchema),
          Action: Schema.Literal('ApplySecurityGroupsToLoadBalancer'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplySecurityGroupsToLoadBalancer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ApplySecurityGroupsToLoadBalancer'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
