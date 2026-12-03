import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        product_id: z.string().min(6).max(50).exactOptional(),
        page_size: z.int().min(1).max(20).default(10).exactOptional(),
        page: z.int().min(1).max(100000).default(1).exactOptional(),
        total_required: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BillingPlansId: t.procedure
    .input(z.object({ id: z.string(), body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlansIdActivate: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingPlansIdDeactivate: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingPlansIdUpdatePricingSchemes: t.procedure
    .input(z.object({ id: z.string(), pricing_schemes: UpdatePricingSchemeRequestListSchema }))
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
    .input(z.object({ id: z.string(), fields: z.string().min(1).max(100).exactOptional() }))
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BillingSubscriptionsId: t.procedure
    .input(z.object({ id: z.string(), body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdRevise: t.procedure
    .input(
      z.object({
        id: z.string(),
        plan_id: z
          .string()
          .regex(/^P-[A-Z0-9]*$/)
          .length(26)
          .meta({ description: 'The unique PayPal-generated ID for the plan.' })
          .exactOptional(),
        quantity: z
          .string()
          .regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
          .min(1)
          .max(32)
          .meta({ description: 'The quantity of the product or service in the subscription.' })
          .exactOptional(),
        shipping_amount: MoneySchema.meta({ description: 'The shipping charges.' }).exactOptional(),
        shipping_address: ShippingDetailSchema.meta({
          description: 'The shipping address of the subscriber.',
        }).exactOptional(),
        application_context: z
          .object({
            brand_name: z
              .string()
              .regex(/^.*$/)
              .min(1)
              .max(127)
              .meta({
                description:
                  'The label that overrides the business name in the PayPal account on the PayPal site.',
              })
              .exactOptional(),
            locale: LanguageSchema.meta({
              description:
                'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
            }).exactOptional(),
            shipping_preference: z
              .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
              .default('GET_FROM_FILE')
              .meta({ description: 'The location from which the shipping address is derived.' })
              .exactOptional(),
            payment_method: z
              .object({ payee_preferred: PayeePaymentMethodPreferenceSchema.exactOptional() })
              .meta({ description: 'The customer and merchant payment preferences.' })
              .exactOptional(),
            return_url: z
              .url()
              .min(10)
              .max(4000)
              .meta({
                description:
                  'The URL where the customer is redirected after the customer approves the payment.',
              }),
            cancel_url: z
              .url()
              .min(10)
              .max(4000)
              .meta({
                description:
                  'The URL where the customer is redirected after the customer cancels the payment.',
              }),
          })
          .meta({
            description:
              'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
          })
          .exactOptional(),
        plan: PlanOverrideSchema.meta({
          description:
            'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
        }).exactOptional(),
      }),
    )
    .output(SubscriptionReviseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdSuspend: t.procedure
    .input(
      z.object({
        id: z.string(),
        reason: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(128)
          .meta({ description: 'The reason for suspension of the Subscription.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdCancel: t.procedure
    .input(
      z.object({
        id: z.string(),
        reason: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(128)
          .meta({ description: 'The reason for the cancellation of a subscription.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdActivate: t.procedure
    .input(
      z.object({
        id: z.string(),
        reason: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(128)
          .meta({
            description:
              'The reason for activation of a subscription. Required to reactivate the subscription.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdCapture: t.procedure
    .input(
      z.object({
        id: z.string(),
        note: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(128)
          .meta({ description: 'The reason or note for the subscription charge.' }),
        capture_type: z
          .literal('OUTSTANDING_BALANCE')
          .meta({ description: 'The type of capture.' }),
        amount: MoneySchema.meta({
          description:
            'The amount of the outstanding balance. This value cannot be greater than the current outstanding balance amount.',
        }),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSubscriptionsIdTransactions: t.procedure
    .input(
      z.object({
        id: z.string(),
        start_time: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64),
        end_time: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64),
      }),
    )
    .output(TransactionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
