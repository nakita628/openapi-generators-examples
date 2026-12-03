import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLoadBalancerTlsCertificatesRequestSchema,
  GetLoadBalancerTlsCertificatesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificates: t.procedure
    .input(GetLoadBalancerTlsCertificatesRequestSchema)
    .output(GetLoadBalancerTlsCertificatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
