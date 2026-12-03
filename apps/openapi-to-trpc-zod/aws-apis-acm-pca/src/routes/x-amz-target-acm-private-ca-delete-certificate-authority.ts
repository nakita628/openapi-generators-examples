import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADeleteCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCADeleteCertificateAuthority: t.procedure
    .input(DeleteCertificateAuthorityRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
