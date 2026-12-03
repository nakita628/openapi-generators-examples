import { initTRPC, TRPCError } from '@trpc/server'
import { AdminAddUserToGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroup: t.procedure
    .input(AdminAddUserToGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
