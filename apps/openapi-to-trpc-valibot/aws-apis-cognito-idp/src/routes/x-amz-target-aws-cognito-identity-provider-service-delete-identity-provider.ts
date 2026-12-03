import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteIdentityProviderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProvider: t.procedure
    .input(DeleteIdentityProviderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
