import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLoadBalancerTlsCertificatesRequestSchema,
  GetLoadBalancerTlsCertificatesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificates: t.procedure
    .input(Schema.toStandardSchemaV1(GetLoadBalancerTlsCertificatesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLoadBalancerTlsCertificatesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
