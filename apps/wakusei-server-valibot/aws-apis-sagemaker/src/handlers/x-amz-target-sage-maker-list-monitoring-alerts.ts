import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListMonitoringAlertsResponseSchema, MonitoringScheduleNameSchema } from '../components'

export const postXAmzTargetSageMakerListMonitoringAlerts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListMonitoringAlerts',
    description: 'Gets the alerts for a single monitoring schedule.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
