import { os } from '@orpc/server'
import { PutEventsRequestSchema, PutEventsResponseSchema } from '../components'

export const postXAmzTargetAWSEventsPutEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.PutEvents',
    description: 'Sends custom events to Amazon EventBridge so that they can be matched to rules.',
    successDescription: 'Success',
  })
  .input(PutEventsRequestSchema)
  .output(PutEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
