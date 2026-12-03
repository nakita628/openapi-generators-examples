import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ForgotPasswordRequestSchema, ForgotPasswordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceForgotPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ForgotPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(ForgotPasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
