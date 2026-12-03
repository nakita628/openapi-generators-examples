import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAUntagCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCAUntagCertificateAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(UntagCertificateAuthorityRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
