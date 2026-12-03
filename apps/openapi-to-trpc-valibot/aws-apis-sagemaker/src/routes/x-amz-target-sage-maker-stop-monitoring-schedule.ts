import { initTRPC, TRPCError } from '@trpc/server'
import { StopMonitoringScheduleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerStopMonitoringSchedule: t.procedure
    .input(StopMonitoringScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
