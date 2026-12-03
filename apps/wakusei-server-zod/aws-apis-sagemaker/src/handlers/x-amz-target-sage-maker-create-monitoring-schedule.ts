import { os } from '@orpc/server'
import {
  CreateMonitoringScheduleRequestSchema,
  CreateMonitoringScheduleResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateMonitoringSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateMonitoringSchedule',
    description:
      'Creates a schedule that regularly starts Amazon SageMaker Processing Jobs to monitor the data captured for an Amazon SageMaker Endpoint.',
    successDescription: 'Success',
  })
  .input(CreateMonitoringScheduleRequestSchema)
  .output(CreateMonitoringScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
