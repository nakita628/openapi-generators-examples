import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetOpenIdTokenForDeveloperIdentityInputSchema,
  GetOpenIdTokenForDeveloperIdentityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityRouter = t.router(
  {
    postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentity: t.procedure
      .input(Schema.toStandardSchemaV1(GetOpenIdTokenForDeveloperIdentityInputSchema))
      .output(Schema.toStandardSchemaV1(GetOpenIdTokenForDeveloperIdentityResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
