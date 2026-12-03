import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CancelAuthorisedAfterSchema,
  CaptureModeV2Schema,
  CurrencySchema,
  CustomerCreatedSchema,
  CustomerCreationV2Schema,
  CustomerPaymentMethodsV2Schema,
  CustomerV2Schema,
  CustomerV3Schema,
  CustomersSchema,
  DateOfBirthSchema,
  DisputeChallengeCommentSchema,
  DisputeChallengeEvidencesSchema,
  DisputeChallengeReasonSchema,
  DisputeEvidenceSchema,
  DisputeSchema,
  DisputesSchema,
  EmailSchema,
  EnforceChallengeV2Schema,
  EnvironmentSchema,
  FullNameSchema,
  IncrementAmountSchema,
  IncrementReferenceSchema,
  IndustryDataSchema,
  LineItemsSchema,
  LocationCreationSchema,
  LocationSchema,
  LocationUpdateSchema,
  MerchantOrderDataSchema,
  MerchantOrderExternalReferenceSchema,
  MetadataSchema,
  OrderAmountV2Schema,
  OrderCaptureAmountSchema,
  OrderCreationV4Schema,
  OrderDescriptionSchema,
  OrderStateSchema,
  OrderV4Schema,
  OrdersV2Schema,
  PaymentIntentAmountSchema,
  PaymentIntentIdSchema,
  PaymentIntentSchema,
  PaymentMethodV4Schema,
  PaymentRetrievalSchema,
  PaymentRetrievalV2Schema,
  PayoutSchema,
  PayoutStateSchema,
  PhoneSchema,
  RedirectUrlSchema,
  RefundAmountSchema,
  RefundCurrencySchema,
  ReportRunCustomReportSchema,
  ReportRunIcppReportSchema,
  ReportRunPaymentsReportSchema,
  ReportRunPayoutReportSchema,
  ReportRunSchema,
  ReportRunSettlementReportSchema,
  SettlementCurrencySchema,
  ShippingSchema,
  StatementDescriptorSuffixSchema,
  SubscriptionChangePlanReasonSchema,
  SubscriptionCreationSchema,
  SubscriptionCycleSchema,
  SubscriptionCyclesSchema,
  SubscriptionExternalReferenceSchema,
  SubscriptionPlanCreationSchema,
  SubscriptionPlanPhaseIdSchema,
  SubscriptionPlanSchema,
  SubscriptionPlanVariationIdSchema,
  SubscriptionPlansSchema,
  SubscriptionSchema,
  SubscriptionUsageCreationSchema,
  SubscriptionUsageMetadataSchema,
  SubscriptionUsageQuantitySchema,
  SubscriptionUsageSchema,
  SubscriptionUsagesSchema,
  SubscriptionsSchema,
  SynchronousWebhookCreationSchema,
  SynchronousWebhookSchema,
  TerminalIdSchema,
  TerminalOperationModeSchema,
  TerminalsResponseSchema,
  UpcomingPaymentSchema,
  WebhookCreationSchema,
  WebhookEventsSchema,
  WebhookUrlSchema,
  WebhookV2Schema,
  WebhooksSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          customer_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          merchant_order_data_reference: Schema.optionalKey(MerchantOrderExternalReferenceSchema),
          state: Schema.optionalKey(Schema.Array(OrderStateSchema)),
          location_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'A UUID string, typically used to identify resources.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrders: t.procedure
    .input(Schema.toStandardSchemaV1(OrderCreationV4Schema))
    .output(Schema.toStandardSchemaV1(OrderV4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          amount: Schema.optionalKey(OrderAmountV2Schema),
          currency: Schema.optionalKey(CurrencySchema),
          settlement_currency: Schema.optionalKey(SettlementCurrencySchema),
          description: Schema.optionalKey(OrderDescriptionSchema),
          customer: Schema.optionalKey(CustomerV2Schema),
          shipping: Schema.optionalKey(ShippingSchema),
          enforce_challenge: Schema.optionalKey(EnforceChallengeV2Schema),
          line_items: Schema.optionalKey(LineItemsSchema),
          capture_mode: Schema.optionalKey(CaptureModeV2Schema),
          cancel_authorised_after: Schema.optionalKey(CancelAuthorisedAfterSchema),
          metadata: Schema.optionalKey(MetadataSchema),
          industry_data: Schema.optionalKey(IndustryDataSchema),
          merchant_order_data: Schema.optionalKey(MerchantOrderDataSchema),
          upcoming_payment_data: Schema.optionalKey(UpcomingPaymentSchema),
          redirect_url: Schema.optionalKey(RedirectUrlSchema),
          statement_descriptor_suffix: Schema.optionalKey(StatementDescriptorSuffixSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderV4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdIncrementAuthorisation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          amount: IncrementAmountSchema,
          reference: Schema.optionalKey(IncrementReferenceSchema),
          line_items: Schema.optionalKey(LineItemsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderV4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdCapture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          amount: Schema.optionalKey(OrderCaptureAmountSchema),
          line_items: Schema.optionalKey(LineItemsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderV4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderV4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          amount: RefundAmountSchema,
          currency: RefundCurrencySchema,
          merchant_order_data: Schema.optionalKey(
            Schema.Struct({
              reference: Schema.optionalKey(MerchantOrderExternalReferenceSchema),
            }).annotate({
              description:
                "Object for providing additional information stored in the merchant's order management system.",
            }),
          ),
          metadata: Schema.optionalKey(MetadataSchema),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional, user-facing description for the refund. This may be displayed to the customer.',
              jsonSchemaExamples: ['Refund for returned item.'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderV4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersOrderIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentRetrievalSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          saved_payment_method: Schema.Struct({
            type: Schema.Literals(['card', 'revolut_pay']).annotate({
              description: 'Type of saved payment method.',
              jsonSchemaExamples: ['card'],
            }),
            id: Schema.String.annotate({ description: 'Saved payment method ID.' }),
            initiator: Schema.Literals(['customer', 'merchant']).annotate({
              description: 'Indicates who is allowed to initiate the payment. ',
              jsonSchemaExamples: ['customer'],
            }),
            environment: EnvironmentSchema,
          }).annotate({
            description:
              'Object containing information about the saved payment method used to pay for the order.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentRetrievalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomers: t.procedure
    .input(Schema.toStandardSchemaV1(CustomerCreationV2Schema))
    .output(Schema.toStandardSchemaV1(CustomerCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          full_name: Schema.optionalKey(FullNameSchema),
          email: Schema.optionalKey(EmailSchema),
          phone: Schema.optionalKey(PhoneSchema),
          date_of_birth: Schema.optionalKey(DateOfBirthSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerIdPaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          only_merchant: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerPaymentMethodsV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          payment_method_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          payment_method_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          payment_method_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          saved_for: Schema.optionalKey(
            Schema.Literal('customer').annotate({
              description:
                'Update the value of `saved_for` from `merchant` to `customer`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT). It can only be used when the customer is present on the checkout page.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | Restrict this payment method to customer-initiated transactions only. |',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodV4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisputes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          from_created_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_created_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: Schema.optionalKey(
            Schema.Array(Schema.Literals(['needs_response', 'under_review', 'won', 'lost'])),
          ),
          payment_id: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisputesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisputesDisputeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisputeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdEvidences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisputeEvidenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdChallenge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          reason: DisputeChallengeReasonSchema,
          comment: Schema.optionalKey(DisputeChallengeCommentSchema),
          evidences: DisputeChallengeEvidencesSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentRetrievalV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionPlansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionPlans: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionPlanCreationSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionPlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionPlansSubscriptionPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_plan_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionPlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          external_reference: Schema.optionalKey(Schema.String),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionCreationSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          external_reference: Schema.optionalKey(SubscriptionExternalReferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdChangePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          plan_variation_id: SubscriptionPlanVariationIdSchema,
          plan_variation_phase_id: Schema.optionalKey(SubscriptionPlanPhaseIdSchema),
          scheduled: Schema.Literal('at_cycle_end').annotate({
            description:
              'When the plan change should take effect.\n\n| Value | Description |\n| ----- | ----------- |\n| `at_cycle_end` | The change is applied at the end of the current billing cycle. |',
            jsonSchemaExamples: ['at_cycle_end'],
          }),
          reason: Schema.optionalKey(SubscriptionChangePlanReasonSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdChangeRenewalDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          renewal_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The new renewal date for the subscription, expressed as a UTC date-time value.\n\nMust be set to a date later than the current renewal date; earlier dates are rejected.',
            jsonSchemaExamples: ['2026-07-01T00:00:00Z'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionIdCycles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionCyclesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionIdCyclesCycleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          cycle_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionCycleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          from_usage_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_usage_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          subscription_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          subscription_cycle_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionUsagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionUsages: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionUsageCreationSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionUsageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionUsagesUsageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSubscriptionUsagesUsageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSubscriptionUsagesUsageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          quantity: Schema.optionalKey(SubscriptionUsageQuantitySchema),
          metadata: Schema.optionalKey(SubscriptionUsageMetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionUsageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPayouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 3, {
                expected: 'a string of 3 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          from_created_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_created_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: Schema.optionalKey(Schema.Array(PayoutStateSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PayoutSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPayoutsPayoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payout_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayoutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReportRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = ReportRunSettlementReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('settlement_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ReportRunCustomReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('custom_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ReportRunPaymentsReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('payments_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ReportRunPayoutReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('payout_statement_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ReportRunIcppReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('icpp_fee_breakdown_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRunsReportRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_run_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRunsReportRunIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_run_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooks: t.procedure.output(Schema.toStandardSchemaV1(WebhooksSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookCreationSchema))
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          url: Schema.optionalKey(WebhookUrlSchema),
          events: Schema.optionalKey(WebhookEventsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksWebhookIdRotateSigningSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          expiration_period: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ).annotate({
              description:
                'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
              jsonSchemaExamples: ['PT5H30M'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplePayDomainsRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description:
              'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
            jsonSchemaExamples: ['revolut.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplePayDomainsUnregister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description:
              'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
            jsonSchemaExamples: ['revolut.com'],
          }),
          reason: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'A short explanation why you remove the domain.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSynchronousWebhooks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SynchronousWebhookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSynchronousWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(SynchronousWebhookCreationSchema))
    .output(Schema.toStandardSchemaV1(SynchronousWebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSynchronousWebhooksSynchronousWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          synchronous_webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['online', 'physical'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LocationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLocations: t.procedure
    .input(Schema.toStandardSchemaV1(LocationCreationSchema))
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          body: LocationUpdateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTerminals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation_mode: Schema.optionalKey(TerminalOperationModeSchema),
          location_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'A UUID string, typically used to identify resources.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdPaymentIntents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          amount: PaymentIntentAmountSchema,
          terminal_id: TerminalIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentIntentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentIntentsPaymentIntentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_intent_id: PaymentIntentIdSchema })))
    .output(Schema.toStandardSchemaV1(PaymentIntentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentIntentsPaymentIntentIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_intent_id: PaymentIntentIdSchema })))
    .output(Schema.toStandardSchemaV1(PaymentIntentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
