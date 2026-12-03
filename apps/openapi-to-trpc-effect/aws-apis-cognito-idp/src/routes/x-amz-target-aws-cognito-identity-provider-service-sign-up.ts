import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SignUpRequestSchema, SignUpResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSignUpRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSignUp: t.procedure
    .input(Schema.toStandardSchemaV1(SignUpRequestSchema))
    .output(Schema.toStandardSchemaV1(SignUpResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
