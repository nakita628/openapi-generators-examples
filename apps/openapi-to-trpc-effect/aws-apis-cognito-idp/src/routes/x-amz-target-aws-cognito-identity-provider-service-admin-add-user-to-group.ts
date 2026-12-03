import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminAddUserToGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroup: t.procedure
    .input(Schema.toStandardSchemaV1(AdminAddUserToGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
