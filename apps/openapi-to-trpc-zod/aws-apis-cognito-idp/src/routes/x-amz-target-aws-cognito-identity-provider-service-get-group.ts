import { initTRPC, TRPCError } from '@trpc/server'
import { GetGroupRequestSchema, GetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetGroup: t.procedure
    .input(GetGroupRequestSchema)
    .output(GetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
