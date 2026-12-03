import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CommerceSubscriptionItemSchema,
  PaginatedCommercePlanResponseSchema,
  PaginatedCommerceSubscriptionItemResponseSchema,
} from '../components'

export const getCommercePlans = os
  .route({
    method: 'GET',
    path: '/commerce/plans',
    tags: ['Commerce'],
    summary: 'List all commerce plans',
    description:
      'Returns a list of all commerce plans for the instance. The plans are returned sorted by creation date,\nwith the newest plans appearing first. This includes both free and paid plans. Pagination is supported.',
    successDescription: 'A list of commerce plans.',
  })
  .input(
    type({
      'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'payer_type?': type("'user' | 'org'"),
    }),
  )
  .output(PaginatedCommercePlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommerceSubscriptionItems = os
  .route({
    method: 'GET',
    path: '/commerce/subscription_items',
    tags: ['Commerce'],
    summary: 'List all subscription items',
    description:
      'Returns a list of all subscription items for the instance. The subscription items are returned sorted by creation date,\nwith the newest appearing first. This includes subscriptions for both users and organizations. Pagination is supported.',
    successDescription: 'A list of commerce subscription items.',
  })
  .input(
    type({
      'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'status?': type("'active' | 'ended' | 'past_due' | 'upcoming' | 'free_trial'"),
      'payer_type?': type("'user' | 'org'"),
      'plan_id?': type('string'),
      'include_free?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'query?': type('string'),
      'user_id?': type('string'),
      'organization_id?': type('string'),
    }),
  )
  .output(PaginatedCommerceSubscriptionItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommerceSubscriptionItemsSubscriptionItemId = os
  .route({
    method: 'DELETE',
    path: '/commerce/subscription_items/{subscription_item_id}',
    tags: ['Commerce'],
    summary: 'Cancel a subscription item',
    description:
      'Cancel a specific subscription item. The subscription item can be canceled immediately or at the end of the current billing period.',
    successDescription: 'A commerce subscription item.',
  })
  .input(
    type({
      subscription_item_id: type('string'),
      'end_now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CommerceSubscriptionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
