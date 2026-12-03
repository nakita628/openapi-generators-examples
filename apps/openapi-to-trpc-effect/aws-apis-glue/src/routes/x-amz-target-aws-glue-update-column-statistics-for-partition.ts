import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateColumnStatisticsForPartitionRequestSchema,
  UpdateColumnStatisticsForPartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateColumnStatisticsForPartitionRouter = t.router({
  postXAmzTargetAWSGlueUpdateColumnStatisticsForPartition: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateColumnStatisticsForPartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateColumnStatisticsForPartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
