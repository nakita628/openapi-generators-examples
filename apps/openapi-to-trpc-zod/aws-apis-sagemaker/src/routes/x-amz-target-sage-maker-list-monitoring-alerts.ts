import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMonitoringAlertsResponseSchema, MonitoringScheduleNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringAlertsRouter = t.router({
  postXAmzTargetSageMakerListMonitoringAlerts: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        MonitoringScheduleName: z.intersection(
          MonitoringScheduleNameSchema,
          z.any().meta({ description: 'The name of a monitoring schedule.' }),
        ),
      }),
    )
    .output(ListMonitoringAlertsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
