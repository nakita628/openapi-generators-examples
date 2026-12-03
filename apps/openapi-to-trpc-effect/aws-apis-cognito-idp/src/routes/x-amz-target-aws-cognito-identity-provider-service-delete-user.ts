import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUserRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUser: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
