import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LookupDeveloperIdentityInputSchema,
  LookupDeveloperIdentityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(LookupDeveloperIdentityInputSchema))
    .output(Schema.toStandardSchemaV1(LookupDeveloperIdentityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
