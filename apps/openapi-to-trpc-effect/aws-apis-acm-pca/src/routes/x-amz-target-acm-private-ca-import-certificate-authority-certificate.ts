import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportCertificateAuthorityCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAImportCertificateAuthorityCertificateRouter = t.router({
  postXAmzTargetACMPrivateCAImportCertificateAuthorityCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(ImportCertificateAuthorityCertificateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
