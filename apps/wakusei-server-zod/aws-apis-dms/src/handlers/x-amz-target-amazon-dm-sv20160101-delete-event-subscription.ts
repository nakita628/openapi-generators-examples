import { os } from '@orpc/server'
import {
  DeleteEventSubscriptionMessageSchema,
  DeleteEventSubscriptionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteEventSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription',
    description: ' Deletes an DMS event subscription. ',
    successDescription: 'Success',
  })
  .input(DeleteEventSubscriptionMessageSchema)
  .output(DeleteEventSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
