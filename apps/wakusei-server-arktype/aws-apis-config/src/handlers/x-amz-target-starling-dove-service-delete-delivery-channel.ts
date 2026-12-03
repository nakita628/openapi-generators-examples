import { os } from '@orpc/server'
import { DeleteDeliveryChannelRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteDeliveryChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel',
    description:
      '<p>Deletes the delivery channel.</p> <p>Before you can delete the delivery channel, you must stop the configuration recorder by using the <a>StopConfigurationRecorder</a> action.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDeliveryChannelRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
