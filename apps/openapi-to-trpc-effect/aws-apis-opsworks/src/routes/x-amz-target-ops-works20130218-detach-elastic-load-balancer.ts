import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetachElasticLoadBalancerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DetachElasticLoadBalancerRouter = t.router({
  postXAmzTargetOpsWorks20130218DetachElasticLoadBalancer: t.procedure
    .input(Schema.toStandardSchemaV1(DetachElasticLoadBalancerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
