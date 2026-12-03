import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePartitionRequestSchema, CreatePartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreatePartitionRouter = t.router({
  postXAmzTargetAWSGlueCreatePartition: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
