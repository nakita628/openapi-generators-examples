import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLoadBalancerTlsPoliciesRequestSchema,
  GetLoadBalancerTlsPoliciesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancerTlsPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(GetLoadBalancerTlsPoliciesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLoadBalancerTlsPoliciesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
