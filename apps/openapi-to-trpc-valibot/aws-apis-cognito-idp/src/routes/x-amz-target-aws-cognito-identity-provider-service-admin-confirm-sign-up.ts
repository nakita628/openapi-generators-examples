import { initTRPC, TRPCError } from '@trpc/server'
import { AdminConfirmSignUpRequestSchema, AdminConfirmSignUpResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUp: t.procedure
    .input(AdminConfirmSignUpRequestSchema)
    .output(AdminConfirmSignUpResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
