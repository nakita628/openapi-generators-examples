import { os } from '@orpc/server'
import { DeleteSubscriberRequestSchema, DeleteSubscriberResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriber = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber',
    description:
      '<p>Deletes a subscriber.</p> <important> <p>Deleting the last subscriber to a notification also deletes the notification.</p> </important>',
    successDescription: 'Success',
  })
  .input(DeleteSubscriberRequestSchema)
  .output(DeleteSubscriberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
