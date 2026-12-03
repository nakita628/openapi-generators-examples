import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLoadBalancerRequestSchema, CreateLoadBalancerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128CreateLoadBalancer: t.procedure
    .input(CreateLoadBalancerRequestSchema)
    .output(CreateLoadBalancerResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
