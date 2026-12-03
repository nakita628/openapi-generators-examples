import { initTRPC, TRPCError } from '@trpc/server'
import { CertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const pdfRouter = t.router({
  postPdfCertificate: t.procedure.input(CertificateRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
