import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminGetUserRequestSchema, AdminGetUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUser: t.procedure
    .input(Schema.toStandardSchemaV1(AdminGetUserRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminGetUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
