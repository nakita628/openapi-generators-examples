import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LanguageSchema,
  MoneySchema,
  PatchRequestSchema,
  PayeePaymentMethodPreferenceSchema,
  PlanCollectionSchema,
  PlanOverrideSchema,
  PlanRequestPOSTSchema,
  PlanSchema,
  ShippingDetailSchema,
  SubscriptionRequestPostSchema,
  SubscriptionReviseResponseSchema,
  SubscriptionSchema,
  TransactionSchema,
  TransactionsListSchema,
  UpdatePricingSchemeRequestListSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BillingPlans: t.procedure
    .input(
      v.object({
        product_id: v.optional(v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(50))),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 10),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100000)), 1),
        total_required: v.optional(v.boolean(), false),
      }),
    )
    .output(PlanCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlans: t.procedure
    .input(PlanRequestPOSTSchema)
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingPlansId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BillingPlansId: t.procedure
    .input(v.object({ id: v.string(), body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlansIdActivate: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingPlansIdDeactivate: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingPlansIdUpdatePricingSchemes: t.procedure
    .input(v.object({ id: v.string(), pricing_schemes: UpdatePricingSchemeRequestListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptions: t.procedure
    .input(SubscriptionRequestPostSchema)
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSubscriptionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BillingSubscriptionsId: t.procedure
    .input(v.object({ id: v.string(), body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdRevise: t.procedure
    .input(
      v.object({
        id: v.string(),
        plan_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^P-[A-Z0-9]*$/), v.codePoints(26)),
            v.description('The unique PayPal-generated ID for the plan.'),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(32),
            ),
            v.description('The quantity of the product or service in the subscription.'),
          ),
        ),
        shipping_amount: v.optional(v.pipe(MoneySchema, v.description('The shipping charges.'))),
        shipping_address: v.optional(
          v.pipe(ShippingDetailSchema, v.description('The shipping address of the subscriber.')),
        ),
        application_context: v.optional(
          v.pipe(
            v.object({
              brand_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
                  v.description(
                    'The label that overrides the business name in the PayPal account on the PayPal site.',
                  ),
                ),
              ),
              locale: v.optional(
                v.pipe(
                  LanguageSchema,
                  v.description(
                    'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
                  ),
                ),
              ),
              shipping_preference: v.pipe(
                v.optional(
                  v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
                  'GET_FROM_FILE',
                ),
                v.description('The location from which the shipping address is derived.'),
              ),
              payment_method: v.optional(
                v.pipe(
                  v.partial(v.object({ payee_preferred: PayeePaymentMethodPreferenceSchema })),
                  v.description('The customer and merchant payment preferences.'),
                ),
              ),
              return_url: v.pipe(
                v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
                v.description(
                  'The URL where the customer is redirected after the customer approves the payment.',
                ),
              ),
              cancel_url: v.pipe(
                v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
                v.description(
                  'The URL where the customer is redirected after the customer cancels the payment.',
                ),
              ),
            }),
            v.description(
              'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
            ),
          ),
        ),
        plan: v.optional(
          v.pipe(
            PlanOverrideSchema,
            v.description(
              'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
            ),
          ),
        ),
      }),
    )
    .output(SubscriptionReviseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdSuspend: t.procedure
    .input(
      v.object({
        id: v.string(),
        reason: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The reason for suspension of the Subscription.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdCancel: t.procedure
    .input(
      v.object({
        id: v.string(),
        reason: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The reason for the cancellation of a subscription.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdActivate: t.procedure
    .input(
      v.object({
        id: v.string(),
        reason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The reason for activation of a subscription. Required to reactivate the subscription.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdCapture: t.procedure
    .input(
      v.object({
        id: v.string(),
        note: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The reason or note for the subscription charge.'),
        ),
        capture_type: v.pipe(
          v.literal('OUTSTANDING_BALANCE'),
          v.description('The type of capture.'),
        ),
        amount: v.pipe(
          MoneySchema,
          v.description(
            'The amount of the outstanding balance. This value cannot be greater than the current outstanding balance amount.',
          ),
        ),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSubscriptionsIdTransactions: t.procedure
    .input(
      v.object({
        id: v.string(),
        start_time: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(TransactionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
