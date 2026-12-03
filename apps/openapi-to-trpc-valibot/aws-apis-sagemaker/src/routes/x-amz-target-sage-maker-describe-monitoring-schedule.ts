import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeMonitoringScheduleRequestSchema,
  DescribeMonitoringScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerDescribeMonitoringSchedule: t.procedure
    .input(DescribeMonitoringScheduleRequestSchema)
    .output(DescribeMonitoringScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
