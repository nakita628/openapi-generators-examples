import { os } from '@orpc/server'
import { StopMonitoringScheduleRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopMonitoringSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopMonitoringSchedule',
    description: 'Stops a previously started monitoring schedule.',
    successDescription: 'Success',
  })
  .input(StopMonitoringScheduleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
