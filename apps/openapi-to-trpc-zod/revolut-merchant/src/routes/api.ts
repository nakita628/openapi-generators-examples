import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        customer_id: z.uuid().exactOptional(),
        merchant_order_data_reference: MerchantOrderExternalReferenceSchema.exactOptional(),
        state: z.array(OrderStateSchema).exactOptional(),
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' })
          .exactOptional(),
      }),
    )
    .output(OrdersV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrders: t.procedure
    .input(OrderCreationV4Schema)
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersOrderId: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(OrderV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOrdersOrderId: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        amount: OrderAmountV2Schema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        settlement_currency: SettlementCurrencySchema.exactOptional(),
        description: OrderDescriptionSchema.exactOptional(),
        customer: CustomerV2Schema.exactOptional(),
        shipping: ShippingSchema.exactOptional(),
        enforce_challenge: EnforceChallengeV2Schema.exactOptional(),
        line_items: LineItemsSchema.exactOptional(),
        capture_mode: CaptureModeV2Schema.exactOptional(),
        cancel_authorised_after: CancelAuthorisedAfterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        industry_data: IndustryDataSchema.exactOptional(),
        merchant_order_data: MerchantOrderDataSchema.exactOptional(),
        upcoming_payment_data: UpcomingPaymentSchema.exactOptional(),
        redirect_url: RedirectUrlSchema.exactOptional(),
        statement_descriptor_suffix: StatementDescriptorSuffixSchema.exactOptional(),
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdIncrementAuthorisation: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        amount: IncrementAmountSchema,
        reference: IncrementReferenceSchema.exactOptional(),
        line_items: LineItemsSchema.exactOptional(),
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdCapture: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        amount: OrderCaptureAmountSchema.exactOptional(),
        line_items: LineItemsSchema.exactOptional(),
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdCancel: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdRefund: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        amount: RefundAmountSchema,
        currency: RefundCurrencySchema,
        merchant_order_data: z
          .object({ reference: MerchantOrderExternalReferenceSchema.exactOptional() })
          .meta({
            description:
              "Object for providing additional information stored in the merchant's order management system.",
          })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'An optional, user-facing description for the refund. This may be displayed to the customer.',
            examples: ['Refund for returned item.'],
          })
          .exactOptional(),
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersOrderIdPayments: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(z.array(PaymentRetrievalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdPayments: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        saved_payment_method: z
          .object({
            type: z
              .enum(['card', 'revolut_pay'])
              .meta({ description: 'Type of saved payment method.', examples: ['card'] }),
            id: z.string().meta({ description: 'Saved payment method ID.' }),
            initiator: z
              .enum(['customer', 'merchant'])
              .meta({
                description: 'Indicates who is allowed to initiate the payment. ',
                examples: ['customer'],
              }),
            environment: EnvironmentSchema,
          })
          .meta({
            description:
              'Object containing information about the saved payment method used to pay for the order.',
          }),
      }),
    )
    .output(PaymentRetrievalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomers: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        page_token: z.uuid().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(CustomersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomers: t.procedure
    .input(CustomerCreationV2Schema)
    .output(CustomerCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerId: t.procedure
    .input(
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(CustomerV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCustomersCustomerId: t.procedure
    .input(
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomersCustomerId: t.procedure
    .input(
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        full_name: FullNameSchema.exactOptional(),
        email: EmailSchema.exactOptional(),
        phone: PhoneSchema.exactOptional(),
        date_of_birth: DateOfBirthSchema.exactOptional(),
      }),
    )
    .output(CustomerV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerIdPaymentMethods: t.procedure
    .input(
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        only_merchant: z.boolean().exactOptional(),
      }),
    )
    .output(CustomerPaymentMethodsV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        payment_method_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(PaymentMethodV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        payment_method_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        payment_method_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        saved_for: z
          .literal('customer')
          .meta({
            description:
              'Update the value of `saved_for` from `merchant` to `customer`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT). It can only be used when the customer is present on the checkout page.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | Restrict this payment method to customer-initiated transactions only. |',
          })
          .exactOptional(),
      }),
    )
    .output(PaymentMethodV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisputes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        from_created_date: z.iso.datetime({ offset: true }).exactOptional(),
        to_created_date: z.iso.datetime({ offset: true }).exactOptional(),
        state: z.array(z.enum(['needs_response', 'under_review', 'won', 'lost'])).exactOptional(),
        payment_id: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(DisputesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisputesDisputeId: t.procedure
    .input(
      z.object({
        dispute_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdAccept: t.procedure
    .input(
      z.object({
        dispute_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdEvidences: t.procedure
    .input(
      z.object({
        dispute_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(DisputeEvidenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdChallenge: t.procedure
    .input(
      z.object({
        dispute_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        reason: DisputeChallengeReasonSchema,
        comment: DisputeChallengeCommentSchema.exactOptional(),
        evidences: DisputeChallengeEvidencesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentsPaymentId: t.procedure
    .input(
      z.object({
        payment_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(PaymentRetrievalV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionPlans: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        page_token: z.uuid().exactOptional(),
      }),
    )
    .output(SubscriptionPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionPlans: t.procedure
    .input(SubscriptionPlanCreationSchema)
    .output(SubscriptionPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionPlansSubscriptionPlanId: t.procedure
    .input(
      z.object({
        subscription_plan_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(SubscriptionPlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptions: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        external_reference: z.string().exactOptional(),
        page_token: z.uuid().exactOptional(),
      }),
    )
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptions: t.procedure
    .input(SubscriptionCreationSchema)
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        external_reference: SubscriptionExternalReferenceSchema.exactOptional(),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdChangePlan: t.procedure
    .input(
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        plan_variation_id: SubscriptionPlanVariationIdSchema,
        plan_variation_phase_id: SubscriptionPlanPhaseIdSchema.exactOptional(),
        scheduled: z
          .literal('at_cycle_end')
          .meta({
            description:
              'When the plan change should take effect.\n\n| Value | Description |\n| ----- | ----------- |\n| `at_cycle_end` | The change is applied at the end of the current billing cycle. |',
            examples: ['at_cycle_end'],
          }),
        reason: SubscriptionChangePlanReasonSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdChangeRenewalDate: t.procedure
    .input(
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        renewal_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The new renewal date for the subscription, expressed as a UTC date-time value.\n\nMust be set to a date later than the current renewal date; earlier dates are rejected.',
            examples: ['2026-07-01T00:00:00Z'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionIdCycles: t.procedure
    .input(
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        page_token: z.uuid().exactOptional(),
      }),
    )
    .output(SubscriptionCyclesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionIdCyclesCycleId: t.procedure
    .input(
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        cycle_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(SubscriptionCycleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionUsages: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        from_usage_date: z.iso.datetime({ offset: true }).exactOptional(),
        to_usage_date: z.iso.datetime({ offset: true }).exactOptional(),
        subscription_id: z.uuid().exactOptional(),
        subscription_cycle_id: z.uuid().exactOptional(),
        page_token: z.uuid().exactOptional(),
      }),
    )
    .output(SubscriptionUsagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionUsages: t.procedure
    .input(SubscriptionUsageCreationSchema)
    .output(SubscriptionUsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionUsagesUsageId: t.procedure
    .input(
      z.object({
        usage_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(SubscriptionUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSubscriptionUsagesUsageId: t.procedure
    .input(
      z.object({
        usage_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSubscriptionUsagesUsageId: t.procedure
    .input(
      z.object({
        usage_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        quantity: SubscriptionUsageQuantitySchema.exactOptional(),
        metadata: SubscriptionUsageMetadataSchema.exactOptional(),
      }),
    )
    .output(SubscriptionUsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPayouts: t.procedure
    .input(
      z.object({
        currency: z.string().length(3).exactOptional(),
        limit: z.int().min(1).max(500).exactOptional(),
        from_created_date: z.iso.datetime({ offset: true }).exactOptional(),
        to_created_date: z.iso.datetime({ offset: true }).exactOptional(),
        state: z.array(PayoutStateSchema).exactOptional(),
      }),
    )
    .output(z.array(PayoutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPayoutsPayoutId: t.procedure
    .input(
      z.object({
        payout_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(PayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReportRuns: t.procedure
    .input(
      z.xor([
        z.intersection(
          ReportRunSettlementReportSchema,
          z.object({ type: z.literal('settlement_report') }),
        ),
        z.intersection(ReportRunCustomReportSchema, z.object({ type: z.literal('custom_report') })),
        z.intersection(
          ReportRunPaymentsReportSchema,
          z.object({ type: z.literal('payments_report') }),
        ),
        z.intersection(
          ReportRunPayoutReportSchema,
          z.object({ type: z.literal('payout_statement_report') }),
        ),
        z.intersection(
          ReportRunIcppReportSchema,
          z.object({ type: z.literal('icpp_fee_breakdown_report') }),
        ),
      ]),
    )
    .output(ReportRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRunsReportRunId: t.procedure
    .input(
      z.object({
        report_run_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(ReportRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRunsReportRunIdFile: t.procedure
    .input(
      z.object({
        report_run_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooks: t.procedure.output(WebhooksSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebhooks: t.procedure
    .input(WebhookCreationSchema)
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(WebhookV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        url: WebhookUrlSchema.exactOptional(),
        events: WebhookEventsSchema.exactOptional(),
      }),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksWebhookIdRotateSigningSecret: t.procedure
    .input(
      z.object({
        webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        expiration_period: z.iso
          .duration()
          .meta({
            description:
              'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
            examples: ['PT5H30M'],
          })
          .exactOptional(),
      }),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplePayDomainsRegister: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .meta({
            description:
              'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
            examples: ['revolut.com'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplePayDomainsUnregister: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .meta({
            description:
              'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
            examples: ['revolut.com'],
          }),
        reason: z
          .string()
          .max(1024)
          .meta({ description: 'A short explanation why you remove the domain.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSynchronousWebhooks: t.procedure.output(z.array(SynchronousWebhookSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSynchronousWebhooks: t.procedure
    .input(SynchronousWebhookCreationSchema)
    .output(SynchronousWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSynchronousWebhooksSynchronousWebhookId: t.procedure
    .input(
      z.object({
        synchronous_webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocations: t.procedure
    .input(z.object({ type: z.enum(['online', 'physical']).exactOptional() }))
    .output(z.array(LocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLocations: t.procedure
    .input(LocationCreationSchema)
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationsLocationId: t.procedure
    .input(
      z.object({
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLocationsLocationId: t.procedure
    .input(
      z.object({
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLocationsLocationId: t.procedure
    .input(
      z.object({
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        body: LocationUpdateSchema,
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTerminals: t.procedure
    .input(
      z.object({
        operation_mode: TerminalOperationModeSchema.exactOptional(),
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' })
          .exactOptional(),
      }),
    )
    .output(TerminalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdPaymentIntents: t.procedure
    .input(
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        amount: PaymentIntentAmountSchema,
        terminal_id: TerminalIdSchema,
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentIntentsPaymentIntentId: t.procedure
    .input(z.object({ payment_intent_id: PaymentIntentIdSchema }))
    .output(PaymentIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentIntentsPaymentIntentIdCancel: t.procedure
    .input(z.object({ payment_intent_id: PaymentIntentIdSchema }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
