import { os } from '@orpc/server'
import { StopConfigurationRecorderRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceStopConfigurationRecorder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder',
    description:
      'Stops recording configurations of the Amazon Web Services resources you have selected to record in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(StopConfigurationRecorderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
