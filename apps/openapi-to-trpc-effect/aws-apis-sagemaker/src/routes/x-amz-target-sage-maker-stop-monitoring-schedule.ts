import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopMonitoringScheduleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerStopMonitoringSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(StopMonitoringScheduleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
