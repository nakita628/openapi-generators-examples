import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ChangePasswordRequestSchema, ChangePasswordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceChangePasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(ChangePasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(ChangePasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
