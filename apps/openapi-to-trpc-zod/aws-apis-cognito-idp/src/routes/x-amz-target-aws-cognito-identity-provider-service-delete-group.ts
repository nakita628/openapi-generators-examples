import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroup: t.procedure
    .input(DeleteGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
