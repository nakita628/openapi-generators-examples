import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VerifySoftwareTokenRequestSchema, VerifySoftwareTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareToken: t.procedure
    .input(Schema.toStandardSchemaV1(VerifySoftwareTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(VerifySoftwareTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
