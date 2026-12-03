import { initTRPC, TRPCError } from '@trpc/server'
import { AdminDisableUserRequestSchema, AdminDisableUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUser: t.procedure
    .input(AdminDisableUserRequestSchema)
    .output(AdminDisableUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
