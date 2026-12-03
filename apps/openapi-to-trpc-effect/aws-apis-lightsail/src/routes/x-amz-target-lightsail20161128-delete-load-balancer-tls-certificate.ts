import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteLoadBalancerTlsCertificateRequestSchema,
  DeleteLoadBalancerTlsCertificateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateRouter = t.router({
  postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLoadBalancerTlsCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLoadBalancerTlsCertificateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
