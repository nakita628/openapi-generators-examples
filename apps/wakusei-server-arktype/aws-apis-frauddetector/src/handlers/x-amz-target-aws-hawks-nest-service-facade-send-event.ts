import { os } from '@orpc/server'
import { SendEventRequestSchema, SendEventResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeSendEvent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.SendEvent',
    description:
      'Stores events in Amazon Fraud Detector without generating fraud predictions for those events. For example, you can use <code>SendEvent</code> to upload a historical dataset, which you can then later use to train a model.',
    successDescription: 'Success',
  })
  .input(SendEventRequestSchema)
  .output(SendEventResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
