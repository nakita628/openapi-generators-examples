import { initTRPC, TRPCError } from '@trpc/server'
import { AttachElasticLoadBalancerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218AttachElasticLoadBalancerRouter = t.router({
  postXAmzTargetOpsWorks20130218AttachElasticLoadBalancer: t.procedure
    .input(AttachElasticLoadBalancerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
