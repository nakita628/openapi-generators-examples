import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeMonitorRequestSchema, DescribeMonitorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeMonitorRouter = t.router({
  postXAmzTargetAmazonForecastDescribeMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeMonitorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeMonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
