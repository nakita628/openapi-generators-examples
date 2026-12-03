import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriptionSchema, UsageRecordSchema, UsageRecordsListSchema } from '../components'

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}',
    tags: ['AppStore'],
    summary: 'Retrieves a subscription for a given subscriptionId',
    successDescription: 'Success - return response of unique Subscription object',
  })
  .input(type({ subscriptionId: type('string.uuid') }))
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
    type({
      subscriptionId: type('string.uuid'),
      subscriptionItemId: type('string.uuid'),
      quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
      ),
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('DateTime in UTC of when the the product was consumed/used'),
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
    type({
      subscriptionId: type('string.uuid'),
      subscriptionItemId: type('string.uuid'),
      usageRecordId: type('string.uuid'),
      quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
      ),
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
  .input(type({ subscriptionId: type('string.uuid') }))
  .output(UsageRecordsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
