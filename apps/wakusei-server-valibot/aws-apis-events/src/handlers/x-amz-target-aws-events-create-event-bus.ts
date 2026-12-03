import { os } from '@orpc/server'
import { CreateEventBusRequestSchema, CreateEventBusResponseSchema } from '../components'

export const postXAmzTargetAWSEventsCreateEventBus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.CreateEventBus',
    description:
      'Creates a new event bus within your account. This can be a custom event bus which you can use to receive events from your custom applications and services, or it can be a partner event bus which can be matched to a partner event source.',
    successDescription: 'Success',
  })
  .input(CreateEventBusRequestSchema)
  .output(CreateEventBusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
