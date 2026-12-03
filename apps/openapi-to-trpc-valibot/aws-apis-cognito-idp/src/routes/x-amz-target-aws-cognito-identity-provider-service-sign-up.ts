import { initTRPC, TRPCError } from '@trpc/server'
import { SignUpRequestSchema, SignUpResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSignUpRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSignUp: t.procedure
    .input(SignUpRequestSchema)
    .output(SignUpResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
