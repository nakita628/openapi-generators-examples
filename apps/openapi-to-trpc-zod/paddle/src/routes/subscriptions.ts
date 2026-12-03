import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressIdSchema,
  BillingDetailsUpdateSchema,
  BusinessIdSchema,
  CollectionModeQuerySchema,
  CollectionModeSchema,
  CurrencyCodeSchema,
  CustomDataSchema,
  CustomerIdSchema,
  EffectiveFromSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ScheduledChangeActionQuerySchema,
  SubscriptionChargeItemsSchema,
  SubscriptionHistoryActionQuerySchema,
  SubscriptionHistoryActorTypeQuerySchema,
  SubscriptionHistoryReasonQuerySchema,
  SubscriptionHistorySchema,
  SubscriptionHistorySourceQuerySchema,
  SubscriptionIdSchema,
  SubscriptionIncludeEnumSchema,
  SubscriptionIncludesSchema,
  SubscriptionOnPaymentFailureSchema,
  SubscriptionOnResumeSchema,
  SubscriptionPreviewSchema,
  SubscriptionResumeSchema,
  SubscriptionSchema,
  SubscriptionStatusQuerySchema,
  SubscriptionTransactionIncludesSchema,
  SubscriptionUpdateDiscountSchema,
  SubscriptionUpdateItemsSchema,
  SubscriptionUpdateProrationBillingModeSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptionsSubscriptionIdHistory: t.procedure
    .input(
      z.object({
        subscription_id: SubscriptionIdSchema,
        action: z.array(SubscriptionHistoryActionQuerySchema).exactOptional(),
        source: z.array(SubscriptionHistorySourceQuerySchema).exactOptional(),
        actor_type: z.array(SubscriptionHistoryActorTypeQuerySchema).exactOptional(),
        actor_id: z.array(z.string()).exactOptional(),
        reason: z.array(SubscriptionHistoryReasonQuerySchema).exactOptional(),
        occurred_at: z.string().exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(SubscriptionHistorySchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptions: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        address_id: z.array(z.string()).exactOptional(),
        collection_mode: CollectionModeQuerySchema.exactOptional(),
        customer_id: z.array(z.string()).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        price_id: z.array(z.string()).exactOptional(),
        scheduled_change_action: z.array(ScheduledChangeActionQuerySchema).exactOptional(),
        next_billed_at: z.union([z.array(z.string()), z.null()]).exactOptional(),
        status: z.array(SubscriptionStatusQuerySchema).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(SubscriptionSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        include: z.array(SubscriptionIncludeEnumSchema).exactOptional(),
        subscription_id: z.string(),
      }),
    )
    .output(z.object({ data: SubscriptionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscription_id: z.string(),
        customer_id: CustomerIdSchema.meta({
          description:
            'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
        }).exactOptional(),
        address_id: AddressIdSchema.meta({
          description:
            'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
        }).exactOptional(),
        business_id: z
          .union([BusinessIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
          })
          .exactOptional(),
        currency_code: CurrencyCodeSchema.meta({
          description:
            'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
        }).exactOptional(),
        next_billed_at: TimestampSchema.meta({
          description:
            'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
        }).exactOptional(),
        discount: z
          .union([SubscriptionUpdateDiscountSchema, z.null()])
          .meta({
            description:
              'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
          })
          .exactOptional(),
        collection_mode: CollectionModeSchema.meta({
          description:
            'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
        }).exactOptional(),
        billing_details: z
          .union([BillingDetailsUpdateSchema, z.null()])
          .meta({
            description:
              'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
          })
          .exactOptional(),
        scheduled_change: z
          .null()
          .meta({
            description:
              "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
          })
          .exactOptional(),
        items: z
          .array(SubscriptionUpdateItemsSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
          })
          .exactOptional(),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
        proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.exactOptional(),
        on_payment_failure:
          SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      z.object({
        subscription_id: z.string(),
        effective_from: z
          .union([EffectiveFromSchema, z.null()])
          .default('next_billing_period')
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPause: t.procedure
    .input(
      z.object({
        subscription_id: z.string(),
        effective_from: z
          .union([EffectiveFromSchema, z.null()])
          .default('next_billing_period')
          .exactOptional(),
        resume_at: z
          .union([TimestampSchema, z.null()])
          .meta({
            description:
              'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
          })
          .exactOptional(),
        on_resume: SubscriptionOnResumeSchema.default('start_new_billing_period').exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResume: t.procedure
    .input(z.object({ subscription_id: z.string(), body: SubscriptionResumeSchema }))
    .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdActivate: t.procedure
    .input(z.object({ subscription_id: z.string() }))
    .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUpdatePaymentMethodTransaction: t.procedure
    .input(z.object({ subscription_id: z.string() }))
    .output(z.object({ data: SubscriptionTransactionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionIdPreview: t.procedure
    .input(
      z.object({
        subscription_id: z.string(),
        customer_id: CustomerIdSchema.meta({
          description:
            'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
        }).exactOptional(),
        address_id: AddressIdSchema.meta({
          description:
            'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
        }).exactOptional(),
        business_id: z
          .union([BusinessIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
          })
          .exactOptional(),
        currency_code: CurrencyCodeSchema.meta({
          description:
            'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
        }).exactOptional(),
        next_billed_at: TimestampSchema.meta({
          description:
            'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
        }).exactOptional(),
        discount: z
          .union([SubscriptionUpdateDiscountSchema, z.null()])
          .meta({
            description:
              'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
          })
          .exactOptional(),
        collection_mode: CollectionModeSchema.meta({
          description:
            'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
        }).exactOptional(),
        billing_details: z
          .union([BillingDetailsUpdateSchema, z.null()])
          .meta({
            description:
              'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
          })
          .exactOptional(),
        scheduled_change: z
          .null()
          .meta({
            description:
              "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
          })
          .exactOptional(),
        items: z
          .array(SubscriptionUpdateItemsSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
          })
          .exactOptional(),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
        proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.exactOptional(),
        on_payment_failure:
          SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriptionPreviewSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCharge: t.procedure
    .input(
      z.object({
        subscription_id: z.string(),
        effective_from: EffectiveFromSchema.meta({
          description: 'When one-time charges should be billed.',
        }),
        items: z
          .array(SubscriptionChargeItemsSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
          }),
        on_payment_failure:
          SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChargePreview: t.procedure
    .input(
      z.object({
        subscription_id: z.string(),
        effective_from: EffectiveFromSchema.meta({
          description: 'When one-time charges should be billed.',
        }),
        items: z
          .array(SubscriptionChargeItemsSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
          }),
        on_payment_failure:
          SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriptionPreviewSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
