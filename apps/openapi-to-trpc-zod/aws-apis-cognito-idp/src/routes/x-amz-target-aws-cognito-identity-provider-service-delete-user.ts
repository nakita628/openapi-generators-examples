import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUser: t.procedure
    .input(DeleteUserRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
