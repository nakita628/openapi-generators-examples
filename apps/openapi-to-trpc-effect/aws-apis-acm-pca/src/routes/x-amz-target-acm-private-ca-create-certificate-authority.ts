import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCertificateAuthorityRequestSchema,
  CreateCertificateAuthorityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCACreateCertificateAuthorityRouter = t.router({
  postXAmzTargetACMPrivateCACreateCertificateAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCertificateAuthorityRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCertificateAuthorityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
