import { initTRPC, TRPCError } from '@trpc/server'
import { ForgotPasswordRequestSchema, ForgotPasswordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceForgotPassword: t.procedure
    .input(ForgotPasswordRequestSchema)
    .output(ForgotPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
