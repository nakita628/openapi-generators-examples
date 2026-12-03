import { initTRPC, TRPCError } from '@trpc/server'
import { BatchMeterUsageRequestSchema, BatchMeterUsageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPMeteringServiceBatchMeterUsageRouter = t.router({
  postXAmzTargetAWSMPMeteringServiceBatchMeterUsage: t.procedure
    .input(BatchMeterUsageRequestSchema)
    .output(BatchMeterUsageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
