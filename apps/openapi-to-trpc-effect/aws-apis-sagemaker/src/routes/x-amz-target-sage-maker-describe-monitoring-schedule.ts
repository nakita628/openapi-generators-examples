import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeMonitoringScheduleRequestSchema,
  DescribeMonitoringScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerDescribeMonitoringSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeMonitoringScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeMonitoringScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
