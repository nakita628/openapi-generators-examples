import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionSetLoadBalancerPoliciesForBackendServerRouter = t.router({
  getActionSetLoadBalancerPoliciesForBackendServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          InstancePort: Schema.Number.check(Schema.isInt()),
          PolicyNames: Schema.Array(PolicyNameSchema),
          Action: Schema.Literal('SetLoadBalancerPoliciesForBackendServer'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerPoliciesForBackendServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetLoadBalancerPoliciesForBackendServer'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
