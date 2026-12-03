import { initTRPC, TRPCError } from '@trpc/server'
import { RevokeTokenRequestSchema, RevokeTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceRevokeToken: t.procedure
    .input(RevokeTokenRequestSchema)
    .output(RevokeTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
