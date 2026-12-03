import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminEnableUserRequestSchema, AdminEnableUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUser: t.procedure
    .input(Schema.toStandardSchemaV1(AdminEnableUserRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminEnableUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
