import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateUserAttributesRequestSchema,
  UpdateUserAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributes: t.procedure
    .input(UpdateUserAttributesRequestSchema)
    .output(UpdateUserAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
