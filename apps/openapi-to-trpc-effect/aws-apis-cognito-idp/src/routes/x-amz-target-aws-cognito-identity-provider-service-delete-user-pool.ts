import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUserPoolRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPool: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserPoolRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
