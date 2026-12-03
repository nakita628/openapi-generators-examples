import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VerifyUserAttributeRequestSchema, VerifyUserAttributeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttribute: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyUserAttributeRequestSchema))
    .output(Schema.toStandardSchemaV1(VerifyUserAttributeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
