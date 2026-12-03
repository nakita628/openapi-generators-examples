import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMonitoringScheduleRequestSchema,
  UpdateMonitoringScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerUpdateMonitoringSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMonitoringScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMonitoringScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
