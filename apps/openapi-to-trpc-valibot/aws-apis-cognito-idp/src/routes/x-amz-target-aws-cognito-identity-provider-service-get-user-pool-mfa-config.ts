import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetUserPoolMfaConfigRequestSchema,
  GetUserPoolMfaConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfig: t.procedure
    .input(GetUserPoolMfaConfigRequestSchema)
    .output(GetUserPoolMfaConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
