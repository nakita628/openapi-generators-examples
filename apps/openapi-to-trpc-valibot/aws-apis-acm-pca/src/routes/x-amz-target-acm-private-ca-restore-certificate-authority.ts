import { initTRPC, TRPCError } from '@trpc/server'
import { RestoreCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCARestoreCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCARestoreCertificateAuthority: t.procedure
    .input(RestoreCertificateAuthorityRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
