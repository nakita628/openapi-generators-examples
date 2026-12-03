import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 6, {
                expected: 'a string of at least 6 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          total_required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlans: t.procedure
    .input(Schema.toStandardSchemaV1(PlanRequestPOSTSchema))
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingPlansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BillingPlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: PatchRequestSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlansIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlansIdDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlansIdUpdatePricingSchemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, pricing_schemes: UpdatePricingSchemeRequestListSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionRequestPostSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BillingSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: PatchRequestSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdRevise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          plan_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^P-[A-Z0-9]*$/),
              Schema.makeFilter((input) => [...input].length === 26, {
                expected: 'a string of 26 characters',
              }),
            ).annotate({ description: 'The unique PayPal-generated ID for the plan.' }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description: 'The quantity of the product or service in the subscription.',
            }),
          ),
          shipping_amount: Schema.optionalKey(
            MoneySchema.annotate({ description: 'The shipping charges.' }),
          ),
          shipping_address: Schema.optionalKey(
            ShippingDetailSchema.annotate({
              description: 'The shipping address of the subscriber.',
            }),
          ),
          application_context: Schema.Struct({
            brand_name: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^.*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 127, {
                  expected: 'a string of at most 127 characters',
                }),
              ).annotate({
                description:
                  'The label that overrides the business name in the PayPal account on the PayPal site.',
              }),
            ),
            locale: Schema.optionalKey(
              LanguageSchema.annotate({
                description:
                  'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
              }),
            ),
            shipping_preference: Schema.Literals([
              'GET_FROM_FILE',
              'NO_SHIPPING',
              'SET_PROVIDED_ADDRESS',
            ])
              .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
              .annotate({
                description: 'The location from which the shipping address is derived.',
              }),
            payment_method: Schema.optionalKey(
              Schema.Struct({
                payee_preferred: Schema.optionalKey(PayeePaymentMethodPreferenceSchema),
              }).annotate({ description: 'The customer and merchant payment preferences.' }),
            ),
            return_url: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 10, {
                expected: 'a string of at least 10 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description:
                'The URL where the customer is redirected after the customer approves the payment.',
            }),
            cancel_url: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 10, {
                expected: 'a string of at least 10 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description:
                'The URL where the customer is redirected after the customer cancels the payment.',
            }),
          }).annotate({
            description:
              'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
          }),
          plan: Schema.optionalKey(
            PlanOverrideSchema.annotate({
              description:
                'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionReviseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdSuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          reason: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The reason for suspension of the Subscription.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          reason: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The reason for the cancellation of a subscription.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          reason: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'The reason for activation of a subscription. Required to reactivate the subscription.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdCapture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          note: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The reason or note for the subscription charge.' }),
          capture_type: Schema.Literal('OUTSTANDING_BALANCE').annotate({
            description: 'The type of capture.',
          }),
          amount: MoneySchema.annotate({
            description:
              'The amount of the outstanding balance. This value cannot be greater than the current outstanding balance amount.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSubscriptionsIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          start_time: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
