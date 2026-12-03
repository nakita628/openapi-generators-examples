import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const pdfRouter = t.router({
  postPdfCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(CertificateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
