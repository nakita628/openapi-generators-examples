import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetColumnStatisticsForPartitionRequestSchema,
  GetColumnStatisticsForPartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetColumnStatisticsForPartitionRouter = t.router({
  postXAmzTargetAWSGlueGetColumnStatisticsForPartition: t.procedure
    .input(GetColumnStatisticsForPartitionRequestSchema)
    .output(GetColumnStatisticsForPartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
