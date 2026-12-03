import { os } from '@orpc/server'
import { CreateSubscriberRequestSchema, CreateSubscriberResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayCreateSubscriber = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber',
    description:
      'Creates a subscriber. You must create the associated budget and notification before you create the subscriber.',
    successDescription: 'Success',
  })
  .input(CreateSubscriberRequestSchema)
  .output(CreateSubscriberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
