import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDeleteUserRouter = t.router({
  postXAmzTargetAWSIdentityStoreDeleteUser: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
