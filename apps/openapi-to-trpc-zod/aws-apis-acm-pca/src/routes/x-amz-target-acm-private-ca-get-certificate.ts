import { initTRPC, TRPCError } from '@trpc/server'
import { GetCertificateRequestSchema, GetCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAGetCertificateRouter = t.router({
  postXAmzTargetACMPrivateCAGetCertificate: t.procedure
    .input(GetCertificateRequestSchema)
    .output(GetCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
