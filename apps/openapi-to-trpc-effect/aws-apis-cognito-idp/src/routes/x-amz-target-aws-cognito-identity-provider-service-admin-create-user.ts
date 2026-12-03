import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminCreateUserRequestSchema, AdminCreateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUser: t.procedure
    .input(Schema.toStandardSchemaV1(AdminCreateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminCreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
