import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminSetUserPasswordRequestSchema,
  AdminSetUserPasswordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPassword: t.procedure
    .input(AdminSetUserPasswordRequestSchema)
    .output(AdminSetUserPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
