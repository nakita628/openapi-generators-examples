import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestoreCertificateAuthorityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCARestoreCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCARestoreCertificateAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreCertificateAuthorityRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
