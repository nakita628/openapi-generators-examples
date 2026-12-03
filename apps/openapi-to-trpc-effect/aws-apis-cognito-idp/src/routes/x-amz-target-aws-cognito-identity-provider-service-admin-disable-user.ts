import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminDisableUserRequestSchema, AdminDisableUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUser: t.procedure
    .input(Schema.toStandardSchemaV1(AdminDisableUserRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminDisableUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
