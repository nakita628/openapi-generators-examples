import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportCertificateRequestSchema, ImportCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerImportCertificateRouter = t.router({
  postXAmzTargetCertificateManagerImportCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(ImportCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
