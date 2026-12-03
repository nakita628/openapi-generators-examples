import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteUserAttributesRequestSchema,
  DeleteUserAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributes: t.procedure
    .input(DeleteUserAttributesRequestSchema)
    .output(DeleteUserAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
