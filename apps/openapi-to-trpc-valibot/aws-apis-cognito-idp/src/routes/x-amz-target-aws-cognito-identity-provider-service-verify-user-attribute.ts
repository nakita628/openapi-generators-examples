import { initTRPC, TRPCError } from '@trpc/server'
import { VerifyUserAttributeRequestSchema, VerifyUserAttributeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttribute: t.procedure
    .input(VerifyUserAttributeRequestSchema)
    .output(VerifyUserAttributeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
