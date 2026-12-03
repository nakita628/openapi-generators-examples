import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteCertificateRouter = t.router({
  postXAmzTargetTransferServiceDeleteCertificate: t.procedure
    .input(DeleteCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
