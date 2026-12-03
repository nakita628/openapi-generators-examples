import { os } from '@orpc/server'
import { UnsubscribeFromEventRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceUnsubscribeFromEvent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.UnsubscribeFromEvent',
    description:
      'Disables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic.',
    successDescription: 'Success',
  })
  .input(UnsubscribeFromEventRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
