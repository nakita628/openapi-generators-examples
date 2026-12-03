import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      paginated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      payer_type: v.optional(v.picklist(['user', 'org'])),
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
    v.object({
      paginated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      status: v.optional(v.picklist(['active', 'ended', 'past_due', 'upcoming', 'free_trial'])),
      payer_type: v.optional(v.picklist(['user', 'org'])),
      plan_id: v.optional(v.string()),
      include_free: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(v.string()),
      user_id: v.optional(v.string()),
      organization_id: v.optional(v.string()),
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
    v.object({
      subscription_item_id: v.string(),
      end_now: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(CommerceSubscriptionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
