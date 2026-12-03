import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartMonitoringScheduleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerStartMonitoringSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(StartMonitoringScheduleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
