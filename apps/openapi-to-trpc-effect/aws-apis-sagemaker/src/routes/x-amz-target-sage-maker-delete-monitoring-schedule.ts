import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMonitoringScheduleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerDeleteMonitoringSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMonitoringScheduleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
