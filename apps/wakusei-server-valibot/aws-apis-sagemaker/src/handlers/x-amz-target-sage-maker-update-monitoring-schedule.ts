import { os } from '@orpc/server'
import {
  UpdateMonitoringScheduleRequestSchema,
  UpdateMonitoringScheduleResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdateMonitoringSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
    description: 'Updates a previously created schedule.',
    successDescription: 'Success',
  })
  .input(UpdateMonitoringScheduleRequestSchema)
  .output(UpdateMonitoringScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
