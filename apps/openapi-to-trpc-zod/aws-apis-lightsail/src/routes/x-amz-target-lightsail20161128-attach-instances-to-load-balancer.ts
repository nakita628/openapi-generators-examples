import { initTRPC, TRPCError } from '@trpc/server'
import {
  AttachInstancesToLoadBalancerRequestSchema,
  AttachInstancesToLoadBalancerResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachInstancesToLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128AttachInstancesToLoadBalancer: t.procedure
    .input(AttachInstancesToLoadBalancerRequestSchema)
    .output(AttachInstancesToLoadBalancerResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
