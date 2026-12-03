import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCertificateAuthorityRequestSchema,
  CreateCertificateAuthorityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCACreateCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCACreateCertificateAuthority: t.procedure
    .input(CreateCertificateAuthorityRequestSchema)
    .output(CreateCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
