import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminConfirmSignUpRequestSchema, AdminConfirmSignUpResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUp: t.procedure
    .input(Schema.toStandardSchemaV1(AdminConfirmSignUpRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminConfirmSignUpResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
