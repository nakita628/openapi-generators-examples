import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListMonitoringAlertsResponseSchema, MonitoringScheduleNameSchema } from '../components'

export const postXAmzTargetSageMakerListMonitoringAlerts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListMonitoringAlerts',
    description: 'Gets the alerts for a single monitoring schedule.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      MonitoringScheduleName: type(MonitoringScheduleNameSchema).and(
        type('unknown').describe('The name of a monitoring schedule.'),
      ),
    }),
  )
  .output(ListMonitoringAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
