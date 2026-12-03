import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommerceSubscriptionItemSchema,
  PaginatedCommercePlanResponseSchema,
  PaginatedCommerceSubscriptionItemResponseSchema,
} from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePlans: t.procedure
    .input(
      z.object({
        paginated: z.boolean().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        payer_type: z.enum(['user', 'org']).exactOptional(),
      }),
    )
    .output(PaginatedCommercePlanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommerceSubscriptionItems: t.procedure
    .input(
      z.object({
        paginated: z.boolean().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        status: z.enum(['active', 'ended', 'past_due', 'upcoming', 'free_trial']).exactOptional(),
        payer_type: z.enum(['user', 'org']).exactOptional(),
        plan_id: z.string().exactOptional(),
        include_free: z.boolean().default(false).exactOptional(),
        query: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        organization_id: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCommerceSubscriptionItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommerceSubscriptionItemsSubscriptionItemId: t.procedure
    .input(
      z.object({
        subscription_item_id: z.string(),
        end_now: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CommerceSubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
