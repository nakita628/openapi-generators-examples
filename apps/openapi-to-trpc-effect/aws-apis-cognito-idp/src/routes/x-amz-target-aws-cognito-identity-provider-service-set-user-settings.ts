import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetUserSettingsRequestSchema, SetUserSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings: t.procedure
    .input(Schema.toStandardSchemaV1(SetUserSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(SetUserSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
