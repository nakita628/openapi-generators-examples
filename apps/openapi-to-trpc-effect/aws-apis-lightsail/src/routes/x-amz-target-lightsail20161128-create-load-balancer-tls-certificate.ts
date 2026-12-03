import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLoadBalancerTlsCertificateRequestSchema,
  CreateLoadBalancerTlsCertificateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateRouter = t.router({
  postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLoadBalancerTlsCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLoadBalancerTlsCertificateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
