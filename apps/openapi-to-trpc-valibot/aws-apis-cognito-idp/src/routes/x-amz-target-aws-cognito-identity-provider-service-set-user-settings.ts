import { initTRPC, TRPCError } from '@trpc/server'
import { SetUserSettingsRequestSchema, SetUserSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings: t.procedure
    .input(SetUserSettingsRequestSchema)
    .output(SetUserSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
