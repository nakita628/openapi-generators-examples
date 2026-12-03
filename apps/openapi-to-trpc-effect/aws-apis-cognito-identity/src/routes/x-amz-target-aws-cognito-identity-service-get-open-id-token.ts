import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOpenIdTokenInputSchema, GetOpenIdTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetOpenIdToken: t.procedure
    .input(Schema.toStandardSchemaV1(GetOpenIdTokenInputSchema))
    .output(Schema.toStandardSchemaV1(GetOpenIdTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
