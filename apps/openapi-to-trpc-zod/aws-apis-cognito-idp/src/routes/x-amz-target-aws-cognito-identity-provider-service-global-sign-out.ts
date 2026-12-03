import { initTRPC, TRPCError } from '@trpc/server'
import { GlobalSignOutRequestSchema, GlobalSignOutResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOut: t.procedure
    .input(GlobalSignOutRequestSchema)
    .output(GlobalSignOutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
