import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SetUserPoolMfaConfigRequestSchema,
  SetUserPoolMfaConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfig: t.procedure
    .input(Schema.toStandardSchemaV1(SetUserPoolMfaConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(SetUserPoolMfaConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
