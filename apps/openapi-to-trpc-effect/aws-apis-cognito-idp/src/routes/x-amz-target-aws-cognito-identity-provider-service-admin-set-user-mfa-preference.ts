import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminSetUserMFAPreferenceRequestSchema,
  AdminSetUserMFAPreferenceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreference: t.procedure
    .input(Schema.toStandardSchemaV1(AdminSetUserMFAPreferenceRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminSetUserMFAPreferenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
