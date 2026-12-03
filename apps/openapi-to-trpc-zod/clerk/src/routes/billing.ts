import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommerceDiscountRedemptionResponseSchema,
  CommercePriceTransitionResponseSchema,
  CommerceSubscriptionItemSchema,
} from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrial: t.procedure
    .input(
      z.object({
        subscription_item_id: z.string(),
        extend_to: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
            examples: ['2026-01-08T00:00:00Z'],
          }),
      }),
    )
    .output(CommerceSubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingSubscriptionItemsSubscriptionItemIdPriceTransition: t.procedure
    .input(
      z.object({
        subscription_item_id: z.string(),
        from_price_id: z
          .string()
          .meta({ description: 'The current price ID of the subscription item.' }),
        to_price_id: z.string().meta({ description: 'The target price ID to transition to.' }),
      }),
    )
    .output(CommercePriceTransitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingSubscriptionItemsSubscriptionItemIdDiscounts: t.procedure
    .input(
      z.object({
        subscription_item_id: z.string(),
        discount_id: z
          .string()
          .meta({ description: 'The ID of the discount to apply to the subscription item.' }),
      }),
    )
    .output(CommerceDiscountRedemptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountId: t.procedure
    .input(z.object({ subscription_item_id: z.string(), discount_id: z.string() }))
    .output(CommerceDiscountRedemptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
