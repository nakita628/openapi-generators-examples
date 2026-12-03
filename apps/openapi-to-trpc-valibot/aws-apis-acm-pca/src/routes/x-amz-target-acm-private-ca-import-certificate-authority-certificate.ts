import { initTRPC, TRPCError } from '@trpc/server'
import { ImportCertificateAuthorityCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAImportCertificateAuthorityCertificateRouter = t.router({
  postXAmzTargetACMPrivateCAImportCertificateAuthorityCertificate: t.procedure
    .input(ImportCertificateAuthorityCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
