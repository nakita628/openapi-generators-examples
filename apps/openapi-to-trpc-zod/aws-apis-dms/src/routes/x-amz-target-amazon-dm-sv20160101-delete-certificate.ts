import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCertificateMessageSchema, DeleteCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteCertificateRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteCertificate: t.procedure
    .input(DeleteCertificateMessageSchema)
    .output(DeleteCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
