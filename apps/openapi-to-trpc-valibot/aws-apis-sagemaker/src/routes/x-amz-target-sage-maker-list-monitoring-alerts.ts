import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListMonitoringAlertsResponseSchema, MonitoringScheduleNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringAlertsRouter = t.router({
  postXAmzTargetSageMakerListMonitoringAlerts: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        MonitoringScheduleName: v.intersect([
          MonitoringScheduleNameSchema,
          v.pipe(v.any(), v.description('The name of a monitoring schedule.')),
        ]),
      }),
    )
    .output(ListMonitoringAlertsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
