import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ResendConfirmationCodeRequestSchema,
  ResendConfirmationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCode: t.procedure
    .input(Schema.toStandardSchemaV1(ResendConfirmationCodeRequestSchema))
    .output(Schema.toStandardSchemaV1(ResendConfirmationCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
