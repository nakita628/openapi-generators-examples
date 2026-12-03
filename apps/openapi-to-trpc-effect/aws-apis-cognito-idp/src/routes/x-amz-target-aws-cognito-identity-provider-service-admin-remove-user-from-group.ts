import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminRemoveUserFromGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroup: t.procedure
    .input(Schema.toStandardSchemaV1(AdminRemoveUserFromGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
