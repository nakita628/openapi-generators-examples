import { initTRPC, TRPCError } from '@trpc/server'
import { ChangePasswordRequestSchema, ChangePasswordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceChangePasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceChangePassword: t.procedure
    .input(ChangePasswordRequestSchema)
    .output(ChangePasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
