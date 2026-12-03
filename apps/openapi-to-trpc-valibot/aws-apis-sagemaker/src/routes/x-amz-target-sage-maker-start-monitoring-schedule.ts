import { initTRPC, TRPCError } from '@trpc/server'
import { StartMonitoringScheduleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerStartMonitoringSchedule: t.procedure
    .input(StartMonitoringScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
