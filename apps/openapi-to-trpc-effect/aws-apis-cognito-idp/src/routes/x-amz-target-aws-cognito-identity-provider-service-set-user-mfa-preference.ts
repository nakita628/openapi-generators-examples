import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SetUserMFAPreferenceRequestSchema,
  SetUserMFAPreferenceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreference: t.procedure
    .input(Schema.toStandardSchemaV1(SetUserMFAPreferenceRequestSchema))
    .output(Schema.toStandardSchemaV1(SetUserMFAPreferenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
