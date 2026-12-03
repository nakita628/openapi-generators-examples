import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMonitoringScheduleRequestSchema,
  UpdateMonitoringScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerUpdateMonitoringSchedule: t.procedure
    .input(UpdateMonitoringScheduleRequestSchema)
    .output(UpdateMonitoringScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
