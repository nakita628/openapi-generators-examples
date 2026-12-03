import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetUserPoolMfaConfigRequestSchema,
  GetUserPoolMfaConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetUserPoolMfaConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUserPoolMfaConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
