import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RequestCertificateRequestSchema, RequestCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerRequestCertificateRouter = t.router({
  postXAmzTargetCertificateManagerRequestCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(RequestCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(RequestCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
