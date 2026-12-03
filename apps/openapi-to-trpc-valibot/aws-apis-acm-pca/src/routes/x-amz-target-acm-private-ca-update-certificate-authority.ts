import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAUpdateCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCAUpdateCertificateAuthority: t.procedure
    .input(UpdateCertificateAuthorityRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
