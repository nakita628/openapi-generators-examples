import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RevokeTokenRequestSchema, RevokeTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceRevokeToken: t.procedure
    .input(Schema.toStandardSchemaV1(RevokeTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(RevokeTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
