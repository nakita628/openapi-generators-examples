import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserPoolRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPool: t.procedure
    .input(DeleteUserPoolRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
