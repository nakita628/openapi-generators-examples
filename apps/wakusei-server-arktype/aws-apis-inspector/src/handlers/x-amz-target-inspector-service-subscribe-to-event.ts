import { os } from '@orpc/server'
import { SubscribeToEventRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceSubscribeToEvent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.SubscribeToEvent',
    description:
      'Enables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic.',
    successDescription: 'Success',
  })
  .input(SubscribeToEventRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
