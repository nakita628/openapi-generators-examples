import { initTRPC, TRPCError } from '@trpc/server'
import { ConfirmSignUpRequestSchema, ConfirmSignUpResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUp: t.procedure
    .input(ConfirmSignUpRequestSchema)
    .output(ConfirmSignUpResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
