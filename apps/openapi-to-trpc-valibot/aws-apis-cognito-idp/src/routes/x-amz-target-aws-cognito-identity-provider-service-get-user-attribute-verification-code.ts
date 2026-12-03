import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetUserAttributeVerificationCodeRequestSchema,
  GetUserAttributeVerificationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCode: t.procedure
      .input(GetUserAttributeVerificationCodeRequestSchema)
      .output(GetUserAttributeVerificationCodeResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
