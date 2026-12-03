import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
