import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePartitionRequestSchema, DeletePartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeletePartitionRouter = t.router({
  postXAmzTargetAWSGlueDeletePartition: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeletePartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
