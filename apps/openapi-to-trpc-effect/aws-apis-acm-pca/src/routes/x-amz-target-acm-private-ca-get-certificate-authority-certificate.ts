import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCertificateAuthorityCertificateRequestSchema,
  GetCertificateAuthorityCertificateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAGetCertificateAuthorityCertificateRouter = t.router({
  postXAmzTargetACMPrivateCAGetCertificateAuthorityCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(GetCertificateAuthorityCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCertificateAuthorityCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
