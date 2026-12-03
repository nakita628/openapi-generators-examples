import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCredentialsForIdentityInputSchema,
  GetCredentialsForIdentityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentity: t.procedure
    .input(GetCredentialsForIdentityInputSchema)
    .output(GetCredentialsForIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
