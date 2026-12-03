import { initTRPC, TRPCError } from '@trpc/server'
import {
  ConfirmForgotPasswordRequestSchema,
  ConfirmForgotPasswordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPassword: t.procedure
    .input(ConfirmForgotPasswordRequestSchema)
    .output(ConfirmForgotPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
