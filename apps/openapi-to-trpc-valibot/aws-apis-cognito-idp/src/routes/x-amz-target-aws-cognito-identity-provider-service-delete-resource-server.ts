import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteResourceServerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServer: t.procedure
    .input(DeleteResourceServerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
