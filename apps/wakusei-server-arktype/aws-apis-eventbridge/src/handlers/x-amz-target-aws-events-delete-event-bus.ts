import { os } from '@orpc/server'
import { DeleteEventBusRequestSchema } from '../components'

export const postXAmzTargetAWSEventsDeleteEventBus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DeleteEventBus',
    description:
      "Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus.",
    successDescription: 'Success',
  })
  .input(DeleteEventBusRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
