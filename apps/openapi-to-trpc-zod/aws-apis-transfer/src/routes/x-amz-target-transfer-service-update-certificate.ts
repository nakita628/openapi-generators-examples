import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateCertificateRequestSchema, UpdateCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateCertificateRouter = t.router({
  postXAmzTargetTransferServiceUpdateCertificate: t.procedure
    .input(UpdateCertificateRequestSchema)
    .output(UpdateCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
