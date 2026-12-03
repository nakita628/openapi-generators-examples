import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUserPoolClientRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClient: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserPoolClientRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
