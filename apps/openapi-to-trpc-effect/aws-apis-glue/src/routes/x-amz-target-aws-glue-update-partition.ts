import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePartitionRequestSchema, UpdatePartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdatePartitionRouter = t.router({
  postXAmzTargetAWSGlueUpdatePartition: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
