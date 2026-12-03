import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IssueCertificateRequestSchema, IssueCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAIssueCertificateRouter = t.router({
  postXAmzTargetACMPrivateCAIssueCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(IssueCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(IssueCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
