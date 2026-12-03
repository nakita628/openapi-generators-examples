import { initTRPC, TRPCError } from '@trpc/server'
import { RequestCertificateRequestSchema, RequestCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerRequestCertificateRouter = t.router({
  postXAmzTargetCertificateManagerRequestCertificate: t.procedure
    .input(RequestCertificateRequestSchema)
    .output(RequestCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
