import { os } from '@orpc/server'
import * as z from 'zod'
import { SubscriptionSchema, UsageRecordSchema, UsageRecordsListSchema } from '../components'

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}',
    tags: ['AppStore'],
    summary: 'Retrieves a subscription for a given subscriptionId',
    successDescription: 'Success - return response of unique Subscription object',
  })
  .input(z.object({ subscriptionId: z.uuid() }))
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecords = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscriptionId}/items/{subscriptionItemId}/usage-records',
    tags: ['AppStore'],
    summary: 'Send metered usage belonging to this subscription and subscription item',
    successDescription: 'Success - return response of the record submitted',
  })
  .input(
    z.object({
      subscriptionId: z.uuid(),
      subscriptionItemId: z.uuid(),
      quantity: z
        .int32()
        .meta({
          description:
            'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
        }),
      timestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: 'DateTime in UTC of when the the product was consumed/used' }),
    }),
  )
  .output(UsageRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordId = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{subscriptionId}/items/{subscriptionItemId}/usage-records/{usageRecordId}',
    tags: ['AppStore'],
    summary:
      'Update and existing metered usage belonging to this subscription and subscription item',
    successDescription: 'Success - return response of the modified record',
  })
  .input(
    z.object({
      subscriptionId: z.uuid(),
      subscriptionItemId: z.uuid(),
      usageRecordId: z.uuid(),
      quantity: z
        .int32()
        .meta({
          description:
            'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
        }),
    }),
  )
  .output(UsageRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdUsageRecords = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/usage-records',
    tags: ['AppStore'],
    summary: 'Gets all usage records related to the subscription',
    successDescription:
      'Success - return a list of all usage record submitted against this subscription for this subscription period',
  })
  .input(z.object({ subscriptionId: z.uuid() }))
  .output(UsageRecordsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
