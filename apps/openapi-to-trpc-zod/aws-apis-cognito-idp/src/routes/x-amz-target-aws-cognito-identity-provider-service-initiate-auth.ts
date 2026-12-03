import { initTRPC, TRPCError } from '@trpc/server'
import { InitiateAuthRequestSchema, InitiateAuthResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuth: t.procedure
    .input(InitiateAuthRequestSchema)
    .output(InitiateAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
