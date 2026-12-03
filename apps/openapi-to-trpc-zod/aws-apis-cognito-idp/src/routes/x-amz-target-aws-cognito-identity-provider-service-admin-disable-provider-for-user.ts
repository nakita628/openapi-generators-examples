import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminDisableProviderForUserRequestSchema,
  AdminDisableProviderForUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUser: t.procedure
      .input(AdminDisableProviderForUserRequestSchema)
      .output(AdminDisableProviderForUserResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
