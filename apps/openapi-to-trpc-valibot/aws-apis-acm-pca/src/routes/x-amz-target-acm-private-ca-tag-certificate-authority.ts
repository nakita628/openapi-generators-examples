import { initTRPC, TRPCError } from '@trpc/server'
import { TagCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCATagCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCATagCertificateAuthority: t.procedure
    .input(TagCertificateAuthorityRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
