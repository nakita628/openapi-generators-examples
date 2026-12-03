import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGroupRequestSchema, DeleteGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDeleteGroupRouter = t.router({
  postXAmzTargetAWSIdentityStoreDeleteGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
