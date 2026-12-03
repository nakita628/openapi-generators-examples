import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminResetUserPasswordRequestSchema,
  AdminResetUserPasswordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPassword: t.procedure
    .input(AdminResetUserPasswordRequestSchema)
    .output(AdminResetUserPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
