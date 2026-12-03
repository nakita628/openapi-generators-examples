import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetColumnStatisticsForPartitionRequestSchema,
  GetColumnStatisticsForPartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetColumnStatisticsForPartitionRouter = t.router({
  postXAmzTargetAWSGlueGetColumnStatisticsForPartition: t.procedure
    .input(Schema.toStandardSchemaV1(GetColumnStatisticsForPartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetColumnStatisticsForPartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
