import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminDeleteUserRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUser: t.procedure
    .input(Schema.toStandardSchemaV1(AdminDeleteUserRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
