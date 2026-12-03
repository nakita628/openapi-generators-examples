import { initTRPC, TRPCError } from '@trpc/server'
import { VerifySoftwareTokenRequestSchema, VerifySoftwareTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareToken: t.procedure
    .input(VerifySoftwareTokenRequestSchema)
    .output(VerifySoftwareTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
