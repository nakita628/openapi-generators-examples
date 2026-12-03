import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachLoadBalancerTlsCertificateRequestSchema,
  AttachLoadBalancerTlsCertificateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateRouter = t.router({
  postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(AttachLoadBalancerTlsCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(AttachLoadBalancerTlsCertificateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
