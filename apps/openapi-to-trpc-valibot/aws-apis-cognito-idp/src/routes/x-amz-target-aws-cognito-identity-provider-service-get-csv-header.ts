import { initTRPC, TRPCError } from '@trpc/server'
import { GetCSVHeaderRequestSchema, GetCSVHeaderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeader: t.procedure
    .input(GetCSVHeaderRequestSchema)
    .output(GetCSVHeaderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
