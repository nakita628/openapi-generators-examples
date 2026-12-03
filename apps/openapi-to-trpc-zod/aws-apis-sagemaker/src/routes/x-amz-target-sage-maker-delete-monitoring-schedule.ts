import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMonitoringScheduleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerDeleteMonitoringSchedule: t.procedure
    .input(DeleteMonitoringScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
