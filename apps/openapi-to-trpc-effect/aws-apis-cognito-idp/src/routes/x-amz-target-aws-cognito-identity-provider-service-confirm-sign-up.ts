import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfirmSignUpRequestSchema, ConfirmSignUpResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUp: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmSignUpRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmSignUpResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
