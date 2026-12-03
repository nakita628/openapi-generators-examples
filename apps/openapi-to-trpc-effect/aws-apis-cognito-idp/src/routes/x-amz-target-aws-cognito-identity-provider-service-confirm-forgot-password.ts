import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConfirmForgotPasswordRequestSchema,
  ConfirmForgotPasswordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmForgotPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmForgotPasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
