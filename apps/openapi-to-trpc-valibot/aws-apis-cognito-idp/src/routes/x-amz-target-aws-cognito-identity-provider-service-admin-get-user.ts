import { initTRPC, TRPCError } from '@trpc/server'
import { AdminGetUserRequestSchema, AdminGetUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUser: t.procedure
    .input(AdminGetUserRequestSchema)
    .output(AdminGetUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
