import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCertificateAuthorityRequestSchema,
  DescribeCertificateAuthorityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADescribeCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCADescribeCertificateAuthority: t.procedure
    .input(DescribeCertificateAuthorityRequestSchema)
    .output(DescribeCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
