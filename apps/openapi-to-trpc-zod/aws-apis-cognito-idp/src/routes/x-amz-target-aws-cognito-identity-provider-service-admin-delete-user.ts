import { initTRPC, TRPCError } from '@trpc/server'
import { AdminDeleteUserRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUser: t.procedure
    .input(AdminDeleteUserRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
