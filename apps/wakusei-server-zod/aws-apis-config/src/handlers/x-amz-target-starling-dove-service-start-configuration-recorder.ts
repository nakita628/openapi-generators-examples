import { os } from '@orpc/server'
import { StartConfigurationRecorderRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceStartConfigurationRecorder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder',
    description:
      '<p>Starts recording configurations of the Amazon Web Services resources you have selected to record in your Amazon Web Services account.</p> <p>You must have created at least one delivery channel to successfully start the configuration recorder.</p>',
    successDescription: 'Success',
  })
  .input(StartConfigurationRecorderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
