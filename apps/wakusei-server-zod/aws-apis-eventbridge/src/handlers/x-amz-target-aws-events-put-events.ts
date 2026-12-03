import { os } from '@orpc/server'
import { PutEventsRequestSchema, PutEventsResponseSchema } from '../components'

export const postXAmzTargetAWSEventsPutEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.PutEvents',
    description:
      '<p>Sends custom events to Amazon EventBridge so that they can be matched to rules.</p> <note> <p>PutEvents will only process nested JSON up to 1100 levels deep.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutEventsRequestSchema)
  .output(PutEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
