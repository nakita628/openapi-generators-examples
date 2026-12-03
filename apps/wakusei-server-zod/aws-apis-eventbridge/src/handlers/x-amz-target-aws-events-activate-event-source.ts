import { os } from '@orpc/server'
import { ActivateEventSourceRequestSchema } from '../components'

export const postXAmzTargetAWSEventsActivateEventSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ActivateEventSource',
    description:
      'Activates a partner event source that has been deactivated. Once activated, your matching event bus will start receiving events from the event source.',
    successDescription: 'Success',
  })
  .input(ActivateEventSourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
