import { os } from '@orpc/server'
import { StartMonitoringScheduleRequestSchema } from '../components'

export const postXAmzTargetSageMakerStartMonitoringSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StartMonitoringSchedule',
    description:
      '<p>Starts a previously stopped monitoring schedule.</p> <note> <p>By default, when you successfully create a new schedule, the status of a monitoring schedule is <code>scheduled</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(StartMonitoringScheduleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
