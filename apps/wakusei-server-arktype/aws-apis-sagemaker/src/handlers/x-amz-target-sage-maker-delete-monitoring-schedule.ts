import { os } from '@orpc/server'
import { DeleteMonitoringScheduleRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteMonitoringSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteMonitoringSchedule',
    description:
      'Deletes a monitoring schedule. Also stops the schedule had not already been stopped. This does not delete the job execution history of the monitoring schedule. ',
    successDescription: 'Success',
  })
  .input(DeleteMonitoringScheduleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
