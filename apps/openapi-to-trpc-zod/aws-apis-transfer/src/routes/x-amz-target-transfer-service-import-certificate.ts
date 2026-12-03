import { initTRPC, TRPCError } from '@trpc/server'
import { ImportCertificateRequestSchema, ImportCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceImportCertificateRouter = t.router({
  postXAmzTargetTransferServiceImportCertificate: t.procedure
    .input(ImportCertificateRequestSchema)
    .output(ImportCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
