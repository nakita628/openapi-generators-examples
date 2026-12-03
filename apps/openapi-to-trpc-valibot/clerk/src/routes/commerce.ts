import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommerceSubscriptionItemSchema,
  PaginatedCommercePlanResponseSchema,
  PaginatedCommerceSubscriptionItemResponseSchema,
} from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePlans: t.procedure
    .input(
      v.object({
        paginated: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        payer_type: v.optional(v.picklist(['user', 'org'])),
      }),
    )
    .output(PaginatedCommercePlanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommerceSubscriptionItems: t.procedure
    .input(
      v.object({
        paginated: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        status: v.optional(v.picklist(['active', 'ended', 'past_due', 'upcoming', 'free_trial'])),
        payer_type: v.optional(v.picklist(['user', 'org'])),
        plan_id: v.optional(v.string()),
        include_free: v.optional(v.boolean(), false),
        query: v.optional(v.string()),
        user_id: v.optional(v.string()),
        organization_id: v.optional(v.string()),
      }),
    )
    .output(PaginatedCommerceSubscriptionItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommerceSubscriptionItemsSubscriptionItemId: t.procedure
    .input(v.object({ subscription_item_id: v.string(), end_now: v.optional(v.boolean(), false) }))
    .output(CommerceSubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
