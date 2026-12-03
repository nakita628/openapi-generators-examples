import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeletePartitionIndexRequestSchema,
  DeletePartitionIndexResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeletePartitionIndexRouter = t.router({
  postXAmzTargetAWSGlueDeletePartitionIndex: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePartitionIndexRequestSchema))
    .output(Schema.toStandardSchemaV1(DeletePartitionIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
