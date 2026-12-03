import { initTRPC, TRPCError } from '@trpc/server'
import { DetachElasticLoadBalancerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DetachElasticLoadBalancerRouter = t.router({
  postXAmzTargetOpsWorks20130218DetachElasticLoadBalancer: t.procedure
    .input(DetachElasticLoadBalancerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
