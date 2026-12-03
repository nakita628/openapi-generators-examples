import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CommerceDiscountRedemptionResponseSchema,
  CommercePriceTransitionResponseSchema,
  CommerceSubscriptionItemSchema,
} from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_item_id: Schema.String,
          extend_to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
            jsonSchemaExamples: ['2026-01-08T00:00:00Z'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommerceSubscriptionItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingSubscriptionItemsSubscriptionItemIdPriceTransition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_item_id: Schema.String,
          from_price_id: Schema.String.annotate({
            description: 'The current price ID of the subscription item.',
          }),
          to_price_id: Schema.String.annotate({
            description: 'The target price ID to transition to.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommercePriceTransitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingSubscriptionItemsSubscriptionItemIdDiscounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_item_id: Schema.String,
          discount_id: Schema.String.annotate({
            description: 'The ID of the discount to apply to the subscription item.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommerceDiscountRedemptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_item_id: Schema.String, discount_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommerceDiscountRedemptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
