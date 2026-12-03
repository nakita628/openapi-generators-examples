import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserPoolClientRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClient: t.procedure
    .input(DeleteUserPoolClientRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
