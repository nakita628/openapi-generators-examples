import { os } from '@orpc/server'
import { DeleteDestinationRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteDestination',
    description:
      'Deletes the specified destination, and eventually disables all the subscription filters that publish to it. This operation does not delete the physical resource encapsulated by the destination.',
    successDescription: 'Success',
  })
  .input(DeleteDestinationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
