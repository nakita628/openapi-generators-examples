import { os } from '@orpc/server'
import { UpdateSubscriberRequestSchema, UpdateSubscriberResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriber = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber',
    description: 'Updates a subscriber.',
    successDescription: 'Success',
  })
  .input(UpdateSubscriberRequestSchema)
  .output(UpdateSubscriberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
