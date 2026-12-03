import { os } from '@orpc/server'
import {
  ModifyEventSubscriptionMessageSchema,
  ModifyEventSubscriptionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101ModifyEventSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription',
    description: 'Modifies an existing DMS event notification subscription. ',
    successDescription: 'Success',
  })
  .input(ModifyEventSubscriptionMessageSchema)
  .output(ModifyEventSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
