import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCertificateAuthorityRequestSchema,
  DescribeCertificateAuthorityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADescribeCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCADescribeCertificateAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCertificateAuthorityRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCertificateAuthorityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
