import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMonitoringScheduleRequestSchema,
  CreateMonitoringScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerCreateMonitoringSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMonitoringScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMonitoringScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
