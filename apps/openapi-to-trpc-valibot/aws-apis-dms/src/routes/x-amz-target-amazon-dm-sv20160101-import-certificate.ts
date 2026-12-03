import { initTRPC, TRPCError } from '@trpc/server'
import { ImportCertificateMessageSchema, ImportCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ImportCertificateRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ImportCertificate: t.procedure
    .input(ImportCertificateMessageSchema)
    .output(ImportCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
