import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAUpdateCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCAUpdateCertificateAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCertificateAuthorityRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
