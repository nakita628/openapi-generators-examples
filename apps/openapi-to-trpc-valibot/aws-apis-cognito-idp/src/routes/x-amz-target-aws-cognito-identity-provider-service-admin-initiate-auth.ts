import { initTRPC, TRPCError } from '@trpc/server'
import { AdminInitiateAuthRequestSchema, AdminInitiateAuthResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuth: t.procedure
    .input(AdminInitiateAuthRequestSchema)
    .output(AdminInitiateAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
