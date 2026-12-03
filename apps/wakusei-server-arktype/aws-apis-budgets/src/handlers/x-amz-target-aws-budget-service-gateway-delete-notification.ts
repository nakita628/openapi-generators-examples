import { os } from '@orpc/server'
import { DeleteNotificationRequestSchema, DeleteNotificationResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDeleteNotification = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification',
    description:
      '<p>Deletes a notification.</p> <important> <p>Deleting a notification also deletes the subscribers that are associated with the notification.</p> </important>',
    successDescription: 'Success',
  })
  .input(DeleteNotificationRequestSchema)
  .output(DeleteNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
