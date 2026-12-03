import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCATagCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCATagCertificateAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(TagCertificateAuthorityRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
