import { initTRPC, TRPCError } from '@trpc/server'
import { GetLoadBalancerRequestSchema, GetLoadBalancerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancer: t.procedure
    .input(GetLoadBalancerRequestSchema)
    .output(GetLoadBalancerResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
