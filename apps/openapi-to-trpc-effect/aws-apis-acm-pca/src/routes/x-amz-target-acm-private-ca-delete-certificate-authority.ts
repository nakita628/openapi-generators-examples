import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADeleteCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCADeleteCertificateAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCertificateAuthorityRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
