import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSigningCertificateRequestSchema,
  GetSigningCertificateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(GetSigningCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSigningCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
