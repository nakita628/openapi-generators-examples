import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPartitionRequestSchema, GetPartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetPartitionRouter = t.router({
  postXAmzTargetAWSGlueGetPartition: t.procedure
    .input(Schema.toStandardSchemaV1(GetPartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
