import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminLinkProviderForUserRequestSchema,
  AdminLinkProviderForUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUser: t.procedure
    .input(AdminLinkProviderForUserRequestSchema)
    .output(AdminLinkProviderForUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
