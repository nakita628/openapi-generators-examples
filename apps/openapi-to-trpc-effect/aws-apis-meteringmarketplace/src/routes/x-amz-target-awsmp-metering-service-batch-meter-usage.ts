import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchMeterUsageRequestSchema, BatchMeterUsageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPMeteringServiceBatchMeterUsageRouter = t.router({
  postXAmzTargetAWSMPMeteringServiceBatchMeterUsage: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMeterUsageRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchMeterUsageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
