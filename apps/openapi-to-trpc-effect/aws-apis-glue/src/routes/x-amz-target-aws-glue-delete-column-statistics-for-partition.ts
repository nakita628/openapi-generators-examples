import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteColumnStatisticsForPartitionRequestSchema,
  DeleteColumnStatisticsForPartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteColumnStatisticsForPartitionRouter = t.router({
  postXAmzTargetAWSGlueDeleteColumnStatisticsForPartition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteColumnStatisticsForPartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteColumnStatisticsForPartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
