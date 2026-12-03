import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetUserAttributeVerificationCodeRequestSchema,
  GetUserAttributeVerificationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCode: t.procedure
      .input(Schema.toStandardSchemaV1(GetUserAttributeVerificationCodeRequestSchema))
      .output(Schema.toStandardSchemaV1(GetUserAttributeVerificationCodeResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
