import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminUpdateUserAttributesRequestSchema,
  AdminUpdateUserAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributes: t.procedure
    .input(AdminUpdateUserAttributesRequestSchema)
    .output(AdminUpdateUserAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
