import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCertificateRequestSchema, GetCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAGetCertificateRouter = t.router({
  postXAmzTargetACMPrivateCAGetCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(GetCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
