import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateLoadBalancerAttributeRequestSchema,
  UpdateLoadBalancerAttributeResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateLoadBalancerAttributeRouter = t.router({
  postXAmzTargetLightsail20161128UpdateLoadBalancerAttribute: t.procedure
    .input(UpdateLoadBalancerAttributeRequestSchema)
    .output(UpdateLoadBalancerAttributeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
