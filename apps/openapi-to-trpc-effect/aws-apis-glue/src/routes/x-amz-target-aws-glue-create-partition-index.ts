import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePartitionIndexRequestSchema,
  CreatePartitionIndexResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreatePartitionIndexRouter = t.router({
  postXAmzTargetAWSGlueCreatePartitionIndex: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePartitionIndexRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePartitionIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
