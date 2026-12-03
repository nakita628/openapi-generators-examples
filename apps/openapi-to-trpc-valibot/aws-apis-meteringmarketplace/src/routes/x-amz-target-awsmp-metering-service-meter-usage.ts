import { initTRPC, TRPCError } from '@trpc/server'
import { MeterUsageRequestSchema, MeterUsageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPMeteringServiceMeterUsageRouter = t.router({
  postXAmzTargetAWSMPMeteringServiceMeterUsage: t.procedure
    .input(MeterUsageRequestSchema)
    .output(MeterUsageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
