import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeMonitorRequestSchema, DescribeMonitorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeMonitorRouter = t.router({
  postXAmzTargetAmazonForecastDescribeMonitor: t.procedure
    .input(DescribeMonitorRequestSchema)
    .output(DescribeMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
