import { initTRPC, TRPCError } from '@trpc/server'
import { RenewCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerRenewCertificateRouter = t.router({
  postXAmzTargetCertificateManagerRenewCertificate: t.procedure
    .input(RenewCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
