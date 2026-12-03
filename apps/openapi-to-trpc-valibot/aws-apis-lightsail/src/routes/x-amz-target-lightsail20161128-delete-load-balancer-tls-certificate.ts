import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteLoadBalancerTlsCertificateRequestSchema,
  DeleteLoadBalancerTlsCertificateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateRouter = t.router({
  postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificate: t.procedure
    .input(DeleteLoadBalancerTlsCertificateRequestSchema)
    .output(DeleteLoadBalancerTlsCertificateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
