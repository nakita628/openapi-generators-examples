import { os } from '@orpc/server'
import { PutConfigurationRecorderRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServicePutConfigurationRecorder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder',
    description:
      '<p>Creates a new configuration recorder to record the selected resource configurations.</p> <p>You can use this action to change the role <code>roleARN</code> or the <code>recordingGroup</code> of an existing recorder. To change the role, call the action on the existing configuration recorder and specify a role.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account.</p> <p>If <code>ConfigurationRecorder</code> does not have the <b>recordingGroup</b> parameter specified, the default is to record all supported resource types.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutConfigurationRecorderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
