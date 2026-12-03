import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCredentialsForIdentityInputSchema,
  GetCredentialsForIdentityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(GetCredentialsForIdentityInputSchema))
    .output(Schema.toStandardSchemaV1(GetCredentialsForIdentityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
