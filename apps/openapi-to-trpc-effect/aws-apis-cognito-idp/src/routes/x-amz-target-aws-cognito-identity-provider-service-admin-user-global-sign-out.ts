import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminUserGlobalSignOutRequestSchema,
  AdminUserGlobalSignOutResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOut: t.procedure
    .input(Schema.toStandardSchemaV1(AdminUserGlobalSignOutRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminUserGlobalSignOutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
