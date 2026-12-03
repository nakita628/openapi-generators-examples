import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommerceDiscountRedemptionResponseSchema,
  CommercePriceTransitionResponseSchema,
  CommerceSubscriptionItemSchema,
} from '../components'

export const postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrial = os
  .route({
    method: 'POST',
    path: '/billing/subscription_items/{subscription_item_id}/extend_free_trial',
    tags: ['Billing'],
    summary: 'Extend free trial for a subscription item',
    description:
      'Extends the free trial period for a specific subscription item to the specified timestamp.\nThe subscription item must be currently in a free trial period, and the plan must support free trials.\nThe timestamp must be in the future and not more than 365 days from the end of the current trial period\nThis operation is idempotent - repeated requests with the same timestamp will not change the trial period.',
    successDescription: 'A commerce subscription item.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingSubscriptionItemsSubscriptionItemIdPriceTransition = os
  .route({
    method: 'POST',
    path: '/billing/subscription_items/{subscription_item_id}/price_transition',
    tags: ['Billing'],
    summary: 'Create a price transition for a subscription item',
    description:
      'Creates a price transition for the specified subscription item.\nThis may create an upcoming subscription item or activate immediately depending on plan and payer rules.',
    successDescription: 'A commerce price transition.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingSubscriptionItemsSubscriptionItemIdDiscounts = os
  .route({
    method: 'POST',
    path: '/billing/subscription_items/{subscription_item_id}/discounts',
    tags: ['Billing'],
    summary: 'Apply a discount to a subscription item',
    description:
      'Applies an existing discount to a subscription item.\nManual application is an override path: self-serve distribution rules are not enforced.\nAt most one active discount is allowed per subscription item; applying a different\ndiscount replaces the currently active one. Re-applying the same active discount returns a conflict.',
    successDescription: 'A commerce discount redemption.',
  })
  .input(
    z.object({
      subscription_item_id: z.string(),
      discount_id: z
        .string()
        .meta({ description: 'The ID of the discount to apply to the subscription item.' }),
    }),
  )
  .output(CommerceDiscountRedemptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountId = os
  .route({
    method: 'DELETE',
    path: '/billing/subscription_items/{subscription_item_id}/discounts/{discount_id}',
    tags: ['Billing'],
    summary: 'Remove a discount from a subscription item',
    description:
      "Removes the active discount from a subscription item.\nThe discount_id must match the subscription item's currently active discount.",
    successDescription: 'A commerce discount redemption.',
  })
  .input(z.object({ subscription_item_id: z.string(), discount_id: z.string() }))
  .output(CommerceDiscountRedemptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
