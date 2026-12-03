import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminSetUserSettingsRequestSchema,
  AdminSetUserSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettings: t.procedure
    .input(AdminSetUserSettingsRequestSchema)
    .output(AdminSetUserSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
