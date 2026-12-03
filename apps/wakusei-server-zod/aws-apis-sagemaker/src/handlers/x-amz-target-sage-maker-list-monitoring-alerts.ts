import { os } from '@orpc/server'
import * as z from 'zod'
import { ListMonitoringAlertsResponseSchema, MonitoringScheduleNameSchema } from '../components'

export const postXAmzTargetSageMakerListMonitoringAlerts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListMonitoringAlerts',
    description: 'Gets the alerts for a single monitoring schedule.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
