import { os } from '@orpc/server'
import { DeleteConfigurationRecorderRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteConfigurationRecorder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder',
    description:
      '<p>Deletes the configuration recorder.</p> <p>After the configuration recorder is deleted, Config will not record resource configuration changes until you create a new configuration recorder.</p> <p>This action does not delete the configuration information that was previously recorded. You will be able to access the previously recorded information by using the <code>GetResourceConfigHistory</code> action, but you will not be able to access this information in the Config console until you create a new configuration recorder.</p>',
    successDescription: 'Success',
  })
  .input(DeleteConfigurationRecorderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
