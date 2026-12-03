import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateIdentityProviderRequestSchema,
  UpdateIdentityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProvider: t.procedure
    .input(UpdateIdentityProviderRequestSchema)
    .output(UpdateIdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
