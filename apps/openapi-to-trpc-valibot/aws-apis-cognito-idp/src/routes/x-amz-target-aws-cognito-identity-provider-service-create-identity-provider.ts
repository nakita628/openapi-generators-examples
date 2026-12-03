import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateIdentityProviderRequestSchema,
  CreateIdentityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProvider: t.procedure
    .input(CreateIdentityProviderRequestSchema)
    .output(CreateIdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
