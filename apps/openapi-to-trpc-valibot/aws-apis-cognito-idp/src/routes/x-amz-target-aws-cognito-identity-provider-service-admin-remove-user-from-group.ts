import { initTRPC, TRPCError } from '@trpc/server'
import { AdminRemoveUserFromGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroup: t.procedure
    .input(AdminRemoveUserFromGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
