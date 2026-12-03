import { initTRPC, TRPCError } from '@trpc/server'
import { GetUserRequestSchema, GetUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUser: t.procedure
    .input(GetUserRequestSchema)
    .output(GetUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
