import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      paginated: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      payer_type: z.enum(['user', 'org']).exactOptional(),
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
    z.object({
      paginated: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      status: z.enum(['active', 'ended', 'past_due', 'upcoming', 'free_trial']).exactOptional(),
      payer_type: z.enum(['user', 'org']).exactOptional(),
      plan_id: z.string().exactOptional(),
      include_free: z.stringbool().default(false).exactOptional(),
      query: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      organization_id: z.string().exactOptional(),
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
    z.object({
      subscription_item_id: z.string(),
      end_now: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(CommerceSubscriptionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
