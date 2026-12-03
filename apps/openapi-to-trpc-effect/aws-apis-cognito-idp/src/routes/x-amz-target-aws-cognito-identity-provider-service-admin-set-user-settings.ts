import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminSetUserSettingsRequestSchema,
  AdminSetUserSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettings: t.procedure
    .input(Schema.toStandardSchemaV1(AdminSetUserSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminSetUserSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
