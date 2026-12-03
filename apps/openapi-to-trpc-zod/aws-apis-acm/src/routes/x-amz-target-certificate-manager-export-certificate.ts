import { initTRPC, TRPCError } from '@trpc/server'
import { ExportCertificateRequestSchema, ExportCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerExportCertificateRouter = t.router({
  postXAmzTargetCertificateManagerExportCertificate: t.procedure
    .input(ExportCertificateRequestSchema)
    .output(ExportCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
