import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExportCertificateRequestSchema, ExportCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerExportCertificateRouter = t.router({
  postXAmzTargetCertificateManagerExportCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(ExportCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
