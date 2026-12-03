import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminSetUserMFAPreferenceRequestSchema,
  AdminSetUserMFAPreferenceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreference: t.procedure
    .input(AdminSetUserMFAPreferenceRequestSchema)
    .output(AdminSetUserMFAPreferenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
