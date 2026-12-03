import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
  WebhookDisbursementEventSchema,
  WebhookDisbursementRefundEventSchema,
  WebhookDisputeEventSchema,
  WebhookEventsSchema,
  WebhookOrderEventSchema,
  WebhookPayoutEventSchema,
  WebhookSubscriptionEventSchema,
  WebhookUrlSchema,
  WebhookV2Schema,
  WebhooksSchema,
} from './components'

export const contract = {
  getApiOrders: oc
    .route({
      method: 'GET',
      path: '/api/orders',
      tags: ['Orders'],
      summary: 'Retrieve an order list',
      description:
        'Get a paginated list of your orders, returned as a wrapped `orders` array.\n\nThe response contains simplified `Order` objects. To get the full details of a specific order, use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-order) endpoint.  ',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        merchant_order_data_reference: v.optional(MerchantOrderExternalReferenceSchema),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OrderStateSchema),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('A UUID string, typically used to identify resources.'),
          ),
        ),
      }),
    )
    .output(OrdersV2Schema),
  postApiOrders: oc
    .route({
      method: 'POST',
      path: '/api/orders',
      tags: ['Orders'],
      summary: 'Create an order',
      description:
        'Create an `Order` object.\n\nCreating orders is one of the basic operations of the Merchant API. Most of the other operations are related to creating orders. Furthermore, the payment methods merchants can use to take payments for their orders are also built on order creation.\n\nTo learn more about how you can accept payments, see:\n  - [Revolut Pay](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-pay/introduction)\n  - [Card payments](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/card-payments/introduction)\n  - [Apple Pay and Google Pay](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/apple-pay-google-pay/introduction)\n  - [Pay by Bank](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/pay-by-bank/introduction)\n  - [Revolut Checkout](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-checkout/introduction)\n  - [Hosted Checkout Page](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/hosted-checkout-page/introduction)\n\n\n### Pre-authorisation and incremental authorisation\n\nOrders can be created with `authorisation_type: pre_authorisation` to enable incremental authorisation. This allows you to increase the authorised amount after the initial authorisation.\n\n**Requirements:**\n- `capture_mode` must be set to `manual`\n- `authorisation_type` must be set to `pre_authorisation`\n- Only supported for card payments currently\n\n**Example use cases:**\n- Hotels: authorise deposit, then increment for room service and minibar\n- Car rentals: authorise deposit, then increment for damages or fuel\n\n:::info\nFor more information, see:\n- [Pre-authorisation guide](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/pre-authorisation)\n- [Incremental authorisation guide](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/incremental-authorisation)\n- [Increment authorisation endpoint](https://developer.revolut.com/docs/api/merchant/2024-09-01#increment-authorisation)\n:::\n\n<details>\n<summary>Industry-specific requirements</summary>\n\nIf you operate in any of the industries listed below, sharing industry-specific data is mandatory. Not providing the necessary information will result in further scrutiny from Revolut and/or the imposition of risk mitigation actions.\n\n| Industry | Related fields |\n| ------- | --------------- |\n| Retail merchants | `line_items`, `shipping` |\n| Airlines | `industry_data` with `type: airline` |\n| Car rentals | `industry_data` with `type: car_rental` |\n| Hotels & accommodation | `industry_data` with `type: lodging` |\n| Travel agencies (OTAs) | `industry_data` with `type: airline` or `industry_data` with `type: lodging` |\n| Crypto merchants | `industry_data` with `type: crypto`; `customer.full_name`, `customer.date_of_birth` |\n| Financial institutions | `customer.full_name`, `customer.date_of_birth` |\n| Stored value / Wallets | `customer.full_name`, `customer.date_of_birth` |\n| Event ticket sellers | `industry_data` with `type: event` |\n| Marketplace merchants | `industry_data` with `type: marketplace` |\n\n</details>',
      successStatus: 201,
      successDescription: 'Order created',
    })
    .input(OrderCreationV4Schema)
    .output(OrderV4Schema),
  getApiOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/api/orders/{order_id}',
      tags: ['Orders'],
      summary: 'Retrieve an order',
      description:
        'Retrieve the details of an order that has been created. Provide the unique\norder ID, and the corresponding order information is returned.',
      successDescription: 'Order retrieved',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(OrderV4Schema),
  patchApiOrdersOrderId: oc
    .route({
      method: 'PATCH',
      path: '/api/orders/{order_id}',
      tags: ['Orders'],
      summary: 'Update an order',
      description:
        'Update the details of an order.\n\nYou can update an order and specific parameters based on the value of the `state` parameter:\n  \n| State parameter value | Modifiable parameters |\n| --------------------- | --------------------- |\n| `pending` | You can modify all listed parameters. |\n| `authorised` | You can modify the following parameters: <br /><br /> <ul><li>`merchant_order_data.reference`</li><li>`description`</li><li>`metadata`</li><li>`shipping`</li><li>`industry_data`</li><li>`cancel_authorised_after`</li></ul> |\n| `completed` | You can modify the following parameters: <br /><br /> <ul><li>`merchant_order_data.reference`</li><li>`description`</li><li>`metadata`</li><li>`shipping`</li><li>`industry_data`</li></ul> |\n| `processing` | You cannot modify parameters. |\n\n:::info\nFor more information about the order lifecycle, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle).\n:::',
      successDescription: 'Order updated',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        amount: v.optional(OrderAmountV2Schema),
        currency: v.optional(CurrencySchema),
        settlement_currency: v.optional(SettlementCurrencySchema),
        description: v.optional(OrderDescriptionSchema),
        customer: v.optional(CustomerV2Schema),
        shipping: v.optional(ShippingSchema),
        enforce_challenge: v.optional(EnforceChallengeV2Schema),
        line_items: v.optional(LineItemsSchema),
        capture_mode: v.optional(CaptureModeV2Schema),
        cancel_authorised_after: v.optional(CancelAuthorisedAfterSchema),
        metadata: v.optional(MetadataSchema),
        industry_data: v.optional(IndustryDataSchema),
        merchant_order_data: v.optional(MerchantOrderDataSchema),
        upcoming_payment_data: v.optional(UpcomingPaymentSchema),
        redirect_url: v.optional(RedirectUrlSchema),
        statement_descriptor_suffix: v.optional(StatementDescriptorSuffixSchema),
      }),
    )
    .output(OrderV4Schema),
  postApiOrdersOrderIdIncrementAuthorisation: oc
    .route({
      method: 'POST',
      path: '/api/orders/{order_id}/increment-authorisation',
      tags: ['Orders'],
      summary: 'Increment authorisation',
      description:
        'Increase the authorised amount on a pre-authorised order.\n\nThis operation allows you to increment the authorised amount for orders created with `authorisation_type: pre_authorisation` and `capture_mode: manual`.\n\n:::note\nCurrently, only card payments are supported.\n:::\n\n### Common use-cases\n\n- Hotel additional charges (e.g., minibar, room service)\n- Car rental damage or fuel charges\n- Equipment rental extensions\n\n### How it works\n\n1. Create an order with `capture_mode: manual` and `authorisation_type: pre_authorisation`\n1. Take payment using one of our card payment solutions\n1. When payment/order reaches `authorised` state, you can increment authorised amount\n1. When no more increments are expected, [capture the order](https://developer.revolut.com/docs/api/merchant/2024-09-01#capture-order) to complete the transaction\n\n:::warning\n- Can only increment orders in `authorised` state\n- Must have `authorisation_type: pre_authorisation` and `capture_mode: manual`\n- Sum of all increment amounts cannot exceed 5x the initial amount\n- Maximum 10 increments per order\n- Process increments sequentially to avoid declines\n- Currently only supported for card payments\n:::\n\n:::info\nFor more information, see: [Incremental authorisation guide](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/incremental-authorisation)\n:::',
      successDescription: 'Authorization increment initiated successfully',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        amount: IncrementAmountSchema,
        reference: v.optional(IncrementReferenceSchema),
        line_items: v.optional(LineItemsSchema),
      }),
    )
    .output(OrderV4Schema),
  postApiOrdersOrderIdCapture: oc
    .route({
      method: 'POST',
      path: '/api/orders/{order_id}/capture',
      tags: ['Orders'],
      summary: 'Capture an order',
      description:
        "This endpoint is used to capture the funds of an existing, uncaptured order. When the payment for an order is authorised, you can capture the order to send it to the processing stage.\n\n:::info\nFor more information about the order and payment lifecycle, see: [Order and payment\nlifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle).\n:::\n\n## Capture modes\n\nWhen you [create an order](https://developer.revolut.com/docs/api/merchant/2024-09-01#create-order), you can choose one of the following capture modes:\n\n  | **Capture mode** | **Description** |\n  | ---------------- | --------------- |\n  | `automatic` | The order is captured automatically after payment authorisation. No further actions are needed. |\n  | `manual` | The order is not captured automatically and stays in `authorised` state. You must manually capture the order using the steps outlined below. |\n\n:::warning\nBy default, uncaptured orders with **final authorisation** (`authorisation_type: final`) remain in `authorised` state for **7 days**. If not captured within this period, the funds are returned to the customer's original payment method.\n\nThe capture deadline can be customised:\n- Use `cancel_authorised_after` parameter when creating an order to set a custom expiry period\n- The effective deadline is the earlier of `cancel_authorised_after` and the card/network clearing window\n- `capture_deadline` is set when the order becomes `authorised` and doesn't change afterwards\n- Use **pre-authorisation** (`authorisation_type: pre_authorisation`) for extended clearing windows (up to 30 days) and incremental authorisation support (see tip below)\n:::\n\n:::tip [Extended clearing windows]\nIf your business requires longer authorisation hold periods (up to 30 days depending on card scheme and MCC), use [pre-authorisation](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/pre-authorisation) instead of standard authorisation. Pre-authorisation also supports [incremental authorisation](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/incremental-authorisation) for variable-amount scenarios.\n:::\n\n### Manual capture\n  \nTo capture an order manually, use one of the following methods:\n  \n| **Web UI** | **Merchant API** |\n| ---------- | ------------ |\n| <ol><li>Log in to your [Revolut Business portal](https://business.revolut.com).</li><li>Navigate to the **Merchant** tab on the dashboard, and click the **See all** button in the **Transactions** section.</li><li>Select an uncaptured payment, and click **Capture**.</li></ol> | Use the `/capture` endpoint. |\n\n:::info\nFor more information about manually capturing an order, see: [Authorise an amount to capture\nlater](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/capture-later).\n:::\n\n#### Partial capture\n\nYou have the option to capture only a fraction of the full amount. In such cases, the uncaptured portion of the amount will be voided.\n\n:::warning\nThe following limitations apply to manual captures:\n  - An order can only be captured once\n  - Captured amount can't exceed the authorised amount\n  - On Web UI, only capturing full amount is possible\n  - `0` amount captures are not allowed\n  - For partial captures, you can only resend the request with the initial amount\n:::\n\n#### Updating line items at capture\n\nYou can optionally provide `line_items` when capturing an order. This allows you to adjust the final order details at the time of capture, which is useful for scenarios such as:\n- **Partial captures:** Specify which items are being captured when capturing less than the full amount. Line items help accurately reflect which items were captured versus voided (see [Partial capture](#partial-capture) above).\n- **Final adjustments:** Update order details when the delivered items differ from the initial authorisation (e.g., out-of-stock items, substitutions, quantity changes).\n\n:::warning\nIf you provide `line_items` when capturing, they will **overwrite** the original line items provided during order creation or update. Ensure you include all items you want associated with the captured order.\n:::\n\n:::info\nFor a comprehensive guide including use cases and examples, see: [Authorise a payment to capture later](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/capture-later#4-capture-the-payment).\n:::\n\n## Idempotency and repeated requests\n\nThe capture operation is idempotent. This means that an order can only be captured once. If you send a capture request more than once:\n\n- The first valid request captures the order and moves it to the processing stage.\n- Any subsequent request with the same capture amount will not recapture funds and behaves like a [Retrieve an order](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-order) request, returning the current order state.\n- A subsequent request with a different capture amount returns an error.\n\n:::note\nUtilising the idempotent nature of this endpoint helps maintain data consistency and prevents duplicate processing of the same order.\n:::",
      successDescription: 'Order captured',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        amount: v.optional(OrderCaptureAmountSchema),
        line_items: v.optional(LineItemsSchema),
      }),
    )
    .output(OrderV4Schema),
  postApiOrdersOrderIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/orders/{order_id}/cancel',
      tags: ['Orders'],
      summary: 'Cancel an order',
      description:
        'Cancel an existing uncaptured order.\n\nYou can only cancel an order that is in one of the following states:\n  \n  | Order state | Description |\n  | ----------- | ----------- |\n  | `pending` | The order does not have any successful payment. |\n  | `authorised` | The `capture_mode` of an order is set to `manual` and the customer has made a successful payment. |\n\n:::info\nFor more information about the order lifecycle, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle).\n:::',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(OrderV4Schema),
  postApiOrdersOrderIdRefund: oc
    .route({
      method: 'POST',
      path: '/api/orders/{order_id}/refund',
      tags: ['Orders'],
      summary: 'Refund an order',
      description:
        "Issue a refund for a completed order. This operation allows for either a full or partial refund, which will be processed back to the customer's original payment method.\n\n- The refund operation generates a new order with `type: refund`. This new order represents a full or partial refund of the original amount paid.\n- Multiple partial refunds can be issued for a single order, given the total refunded amount does not exceed the original order amount.\n- Refund orders will contain `related_order_id` which links to the original order that was refunded.\n- Refunds can only be initiated for orders that are in a `completed` state. Orders in any other state are not eligible for refunds to ensure transaction integrity and to prevent errors.\n- Refunds are processed asynchronously: the refund order can take up to 2 days to reach a final state (`completed`, or declined/failed). Monitor the refund order — via webhooks or [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) — for at least that window before finalising the refund on your side.\n\n:::note\nConsider using the `Idempotency-Key` header to make the refund operation idempotent, preventing duplicate refund processing in cases of multiple submissions.\n:::\n\n:::info\nFor more information see our [Refund payments](https://developer.revolut.com/docs/guides/merchant/operations/refunds) guide.\n:::",
      successStatus: 201,
      successDescription: 'Refund order successfully created',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        amount: RefundAmountSchema,
        currency: RefundCurrencySchema,
        merchant_order_data: v.optional(
          v.pipe(
            v.partial(v.object({ reference: MerchantOrderExternalReferenceSchema })),
            v.description(
              "Object for providing additional information stored in the merchant's order management system.",
            ),
          ),
        ),
        metadata: v.optional(MetadataSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional, user-facing description for the refund. This may be displayed to the customer.',
            ),
            v.metadata({ examples: ['Refund for returned item.'] }),
          ),
        ),
      }),
    )
    .output(OrderV4Schema),
  getApiOrdersOrderIdPayments: oc
    .route({
      method: 'GET',
      path: '/api/orders/{order_id}/payments',
      tags: ['Orders', 'Payments'],
      summary: 'Retrieve payment list of an order',
      description:
        "Retrieve a list of payments for a specific order, based on the order's ID.\n\n:::note\nThis endpoint is part of a new API, pay attention to the different endpoint URL.\n:::\n\nUse this endpoint to retrieve payment details for saved payment methods to make merchant and customer initiated transactions. For more information, see: \n  - [Speed up customer checkout by using saved card details](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/checkout-with-saved-card)\n  - [Manage subscriptions](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/subscription-management)",
      successDescription: 'List of payments',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(v.array(PaymentRetrievalSchema)),
  postApiOrdersOrderIdPayments: oc
    .route({
      method: 'POST',
      path: '/api/orders/{order_id}/payments',
      tags: ['Orders', 'Payments'],
      summary: 'Pay for an order',
      description:
        "Initiate a payment to pay full amount for an order using a customer's saved payment method.\n\n:::note\nThe `/orders/{order_id}/confirm` endpoint has been deprecated. It will be only supported for already existing implementations.\n:::\n\n:::warning\nThis endpoint is part of a new API, pay attention to the different endpoint URL. \n:::\n\nFor more information about how to save and charge payment methods, see: [Charge a customer's saved payment method](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/charge-saved-payment-method).\n\nThe following table shows who can initiate payments on saved payment methods (`initiator` parameter), depending on if the payment method was saved for the customer or the merchant (`savedPaymentMethodFor` parameter):\n\n  |                           | `savePaymentMethodFor: customer` | `savePaymentMethodFor: merchant` |\n  | ------------------------- | -------------------------------- | -------------------------------- |\n  | **`initiator: customer`** | Allowed                          | Allowed                          |\n  | **`initiator: merchant`** | Not allowed                      | Allowed                          |\n          \nFor more information about customers' payment methods, see the [Retrieve payment method list of a customer](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method-list) operation.",
      successDescription: 'Payment initiated',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        saved_payment_method: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['card', 'revolut_pay']),
              v.description('Type of saved payment method.'),
              v.metadata({ examples: ['card'] }),
            ),
            id: v.pipe(v.string(), v.description('Saved payment method ID.')),
            initiator: v.pipe(
              v.picklist(['customer', 'merchant']),
              v.description('Indicates who is allowed to initiate the payment. '),
              v.metadata({ examples: ['customer'] }),
            ),
            environment: EnvironmentSchema,
          }),
          v.description(
            'Object containing information about the saved payment method used to pay for the order.',
          ),
        ),
      }),
    )
    .output(PaymentRetrievalSchema),
  getApiCustomers: oc
    .route({
      method: 'GET',
      path: '/api/customers',
      tags: ['Customers'],
      summary: 'Retrieve a customer list',
      description:
        'Get a paginated list of your customer profiles.\n\n| Filtering | Pagination |\n| --------- | ---------- |\n| Filter the customers that you want to retrieve, for example, only retrieve customers created within a specific date range. <br/><br/>Parameters used for filtering:<br/><ul><li>`from`</li><li>`to`</li></ul> | View customers without loading all of them at once, for example, return a specified number of customers per page. <br/><br/>Parameters used for pagination:<br/><ul><li>`limit`</li><li>`page_token`</li></ul> |\n\nTo paginate through all results:\n\n1. Make an initial request with the desired `limit` and any filter parameters.\n1. If more results are available, the response includes a `next_page_token`.\n1. Pass `next_page_token` as `page_token` in your next request, keeping all other parameters unchanged.\n1. Repeat until `next_page_token` is no longer present in the response.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(CustomersSchema),
  postApiCustomers: oc
    .route({
      method: 'POST',
      path: '/api/customers',
      tags: ['Customers'],
      summary: 'Create a customer',
      description:
        "Create a `customer` object.\n\n:::note [No automatic deduplication]\nThe API does not prevent creating multiple customers with the same email address or phone number.\n\nThis can be intentional, for example, to maintain separate customer records per storefront or brand under the same account.\n\nTo avoid unintentional duplicates, search for existing customers by email or phone using the [List customers](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-customer-list) endpoint before creating a new one.\n:::\n\n### Save payment methods\n\nIf you wish to save a customer's payment details using any of the available payment methods on the Revolut Checkout Widget ([Revolut Pay](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-pay/introduction), [Card payments](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/card-payments/introduction)), you need to meet one of the following requirements:\n\n  - [ ] Have a customer object with `email` and assign it to the order by providing `customer.id`\n  - [ ] Create a new customer with, at least, `customer.email` during [order creation](https://developer.revolut.com/docs/api/merchant/2024-09-01#create-order)\n\nFor more information, see: [Charge a customer's saved payment method](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/charge-saved-payment-method).\n\n<details>\n<summary>AFT processing requirements</summary>\n\nFor merchants in the following industries, `full_name` and `date_of_birth` are required for Account Funding Transaction (AFT) processing:\n\n| Industry | Required fields |\n| -------- | --------------- |\n| Crypto | `full_name`, `date_of_birth` |\n| Financial Institutions | `full_name`, `date_of_birth` |\n| Stored Value / Wallets | `full_name`, `date_of_birth` |\n\n</details>",
      successStatus: 201,
    })
    .input(CustomerCreationV2Schema)
    .output(CustomerCreatedSchema),
  getApiCustomersCustomerId: oc
    .route({
      method: 'GET',
      path: '/api/customers/{customer_id}',
      tags: ['Customers'],
      summary: 'Retrieve a customer',
      description:
        'Get the information about a specific customer, including their saved payment methods.',
    })
    .input(
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(CustomerV3Schema),
  deleteApiCustomersCustomerId: oc
    .route({
      method: 'DELETE',
      path: '/api/customers/{customer_id}',
      tags: ['Customers'],
      summary: 'Delete a customer',
      description: 'Delete the profile of a specific customer.',
      successStatus: 204,
    })
    .input(
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  patchApiCustomersCustomerId: oc
    .route({
      method: 'PATCH',
      path: '/api/customers/{customer_id}',
      tags: ['Customers'],
      summary: 'Update a customer',
      description:
        'Update the attributes of a specific customer.\n\nAll request body fields are optional. Only the fields provided will be updated.\n\n<details>\n<summary>AFT processing requirements</summary>\n\nFor merchants in the following industries, `full_name` and `date_of_birth` are required for Account Funding Transaction (AFT) processing:\n\n| Industry | Required fields |\n| -------- | --------------- |\n| Crypto | `full_name`, `date_of_birth` |\n| Financial Institutions | `full_name`, `date_of_birth` |\n| Stored Value / Wallets | `full_name`, `date_of_birth` |\n\n</details>',
    })
    .input(
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        full_name: v.optional(FullNameSchema),
        email: v.optional(EmailSchema),
        phone: v.optional(PhoneSchema),
        date_of_birth: v.optional(DateOfBirthSchema),
      }),
    )
    .output(CustomerV3Schema),
  getApiCustomersCustomerIdPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/api/customers/{customer_id}/payment-methods',
      tags: ['Customers'],
      summary: 'Retrieve payment method list of a customer',
      description:
        'Retrieve all the saved payment methods for a specific customer.\nThis can be useful in the following example cases:\n\n- To show what payment information is stored for the customer.\n- To try a different payment method if the first payment method fails when a recurring transaction occurs.',
    })
    .input(
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        only_merchant: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(CustomerPaymentMethodsV2Schema),
  getApiCustomersCustomerIdPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
      tags: ['Customers'],
      summary: "Retrieve a customer's payment method",
      description: 'Retrieve the information of a specific saved payment method for a customer.  ',
    })
    .input(
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        payment_method_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(PaymentMethodV4Schema),
  deleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'DELETE',
      path: '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
      tags: ['Customers'],
      summary: "Delete a customer's payment method",
      description:
        "Delete a specific saved payment method. The payment method is completely removed from the customer's saved payment methods.\n\nTo reuse a deleted payment method, direct your customer to the checkout page to save their card details again.",
      successStatus: 204,
    })
    .input(
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        payment_method_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  patchApiCustomersCustomerIdPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'PATCH',
      path: '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
      tags: ['Customers'],
      summary: "Update a customer's payment method",
      description:
        "Update the attributes of a specific saved payment method for a customer.\n\n:::info\nUpdating `saved_for` to `customer` is a one-way operation — you can't change it back to `merchant`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT), for example, to charge recurring payments. It can only be used when the customer is on the checkout page.\n\nFor more information, see:\n- [Pay for an order](https://developer.revolut.com/docs/api/merchant/2024-09-01#pay-order)\n- [Charge a customer's saved payment method](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/charge-saved-payment-method)\n:::",
    })
    .input(
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        payment_method_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        saved_for: v.optional(
          v.pipe(
            v.literal('customer'),
            v.description(
              'Update the value of `saved_for` from `merchant` to `customer`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT). It can only be used when the customer is present on the checkout page.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | Restrict this payment method to customer-initiated transactions only. |',
            ),
          ),
        ),
      }),
    )
    .output(PaymentMethodV4Schema),
  getApiDisputes: oc
    .route({
      method: 'GET',
      path: '/api/disputes',
      tags: ['Disputes'],
      summary: 'Retrieve a dispute list',
      description:
        'Retrieve a list of disputes associated with your merchant account. \n\n:::note\nThis endpoint is only available in **Production** environment.\n:::\n\nYou can also use the query parameters for:\n  \n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the diputes that you want to retrieve, for example, only retrieve the disputes that have a specific state. <br/><br/>Parameters used for filtering:<br/><ul><li>`from_created_date`</li><li>`to_created_date`</li><li>`payment_id`</li><li>`state`</li></ul> | View the disputes without loading all of them at once, for example, return a specified number of disputes per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li><li>`from_created_date` or `to_created_date`</li></ul> |',
      successDescription: 'List of disputes retrieved',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        from_created_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to_created_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['needs_response', 'under_review', 'won', 'lost'])),
          ),
        ),
        payment_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
      }),
    )
    .output(DisputesSchema),
  getApiDisputesDisputeId: oc
    .route({
      method: 'GET',
      path: '/api/disputes/{dispute_id}',
      tags: ['Disputes'],
      summary: 'Retrieve a dispute',
      description:
        'Retrieve the details of a specific dispute by its ID.\n\n:::note\nThis endpoint is only available in **Production** environment.\n:::',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        dispute_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(DisputeSchema),
  postApiDisputesDisputeIdAccept: oc
    .route({
      method: 'POST',
      path: '/api/disputes/{dispute_id}/accept',
      tags: ['Disputes'],
      summary: 'Accept a dispute',
      description:
        'Marks a specific dispute as accepted.\n\nAfter accepting a dispute, you cannot challenge it.\n\n:::note\nThis endpoint is only available in **Production** environment.\n:::',
      successStatus: 204,
      successDescription: 'Dispute accepted successfully',
    })
    .input(
      v.object({
        dispute_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  postApiDisputesDisputeIdEvidences: oc
    .route({
      method: 'POST',
      path: '/api/disputes/{dispute_id}/evidences',
      tags: ['Disputes'],
      summary: 'Upload evidence for a dispute',
      description:
        'Allows uploading a single evidence file for a specific dispute.\n\nUse these evidences to provide proof for claims when challenging a dispute.\n\n:::warning\n**Limitations:**\n  - Maximum `100` uploaded files are allowed per dispute.\n  - Maximum file size: `10MB`.\n  - Allowed file types: `PDF`, `PNG`, `JPEG`.\n:::\n\n:::note\nThis endpoint is only available in **Production** environment.\n:::',
      successDescription: 'Evidence uploaded successfully',
    })
    .input(
      v.object({
        dispute_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(DisputeEvidenceSchema),
  postApiDisputesDisputeIdChallenge: oc
    .route({
      method: 'POST',
      path: '/api/disputes/{dispute_id}/challenge',
      tags: ['Disputes'],
      summary: 'Challenge a dispute',
      description:
        'Allows challenging a dispute with a reason, comment and associated evidences.\n\nUse the uploaded evidences to provide proof for the challenge.\n\nA dispute previously accepted, cannot be challenged.\n\n:::note\nThis endpoint is only available in **Production** environment.\n:::',
      successStatus: 204,
      successDescription: 'Dispute challenged successfully',
    })
    .input(
      v.object({
        dispute_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        reason: DisputeChallengeReasonSchema,
        comment: v.optional(DisputeChallengeCommentSchema),
        evidences: DisputeChallengeEvidencesSchema,
      }),
    ),
  getApiPaymentsPaymentId: oc
    .route({
      method: 'GET',
      path: '/api/payments/{payment_id}',
      tags: ['Payments'],
      summary: 'Retrieve payment details',
      description:
        "Retrieve information about a specific payment, based on the payment's ID.\n\nUse this endpoint to track a payment's lifecycle, for example:\n  - When you develop a [1-click checkout process](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/checkout-with-saved-card)\n  - When you build a [subscription management system](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/subscription-management)",
      successDescription: 'Payment details',
    })
    .input(
      v.object({
        payment_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(PaymentRetrievalV2Schema),
  getApiSubscriptionPlans: oc
    .route({
      method: 'GET',
      path: '/api/subscription-plans',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription plan list',
      description:
        'Retrieve all subscription plans configured for your merchant account. You can use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the subscription plans that you want to retrieve, for example, only retrieve plans created within a specific date range. <br/><br/>Parameters used for filtering:<br/><ul><li>`from`</li><li>`to`</li></ul> | View the subscription plans without loading all of them at once, for example, return a specified number of plans per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li><li>`page_token`</li></ul> |',
      successDescription: 'List of subscription plans retrieved successfully',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(SubscriptionPlansSchema),
  postApiSubscriptionPlans: oc
    .route({
      method: 'POST',
      path: '/api/subscription-plans',
      tags: ['Subscriptions'],
      summary: 'Create a subscription plan',
      description:
        'Create a new subscription plan with one or more pricing variations.\n\nA subscription plan defines the billing structure for subscriptions. Each plan can have multiple variations (e.g., monthly vs. yearly), and each variation can have multiple billing phases (e.g., trial period followed by regular billing). These plans are designed for flexibility, allowing you to combine fixed recurring fees with unit-based or usage-based charges into a single, unified subscription.\n\n## How subscription plans work\n\nA subscription plan consists of four hierarchical levels:\n\n1. **Plan**: The top-level container (e.g., "Standard Plan")\n1. **Variations**: Different pricing options (e.g., monthly vs. yearly)\n1. **Phases**: Sequential billing stages within each variation\n1. **Subscription items**: Individual line items within a phase that define **how** to charge (e.g., a base fee plus per-unit charges)\n\n### Phases and billing items\n\nIf a `trial_duration` is defined at the variation level, billing phases begin immediately after the trial ends. Phases execute in sequence based on their `ordinal` value (1, 2, 3, etc.):\n\n| Concept | Behaviour |\n| ------- | --------- |\n| **Cycle control** | Each phase has a `cycle_duration` (e.g., `P1M` for monthly). Use `cycle_count` to limit how many cycles occur; if `null` or omitted, the phase runs indefinitely. |\n| **Sequential transition** | When a phase completes its cycles, the subscription advances to the next `ordinal`. If no next phase exists, the subscription stops automatically. |\n| **Item composition** | Each phase contains one or more `subscription_items` defining how charges are calculated: **flat** items apply a fixed cost multiplied by `quantity`; **usage** items are metered at the end of the cycle based on reported consumption. |\n\n:::tip [Example: Multi-item billing]\nA plan combining a **base platform fee** and **monthly user licenses**:\n\n**Variation:** `Monthly Team`\n\n**Phase 1** — `ordinal: 1`, `cycle_duration: P1M`\n\n| Item | Type | `amount` | `quantity` |\n| ---- | ---- | -------- | ---------- |\n| **Base platform fee** | `flat` | `4900` (£49.00) | `1` |\n| **User licenses** | `flat` | `1000` (£10.00 per unit) | `5` |\n\nThe customer is billed a fixed platform fee plus £10.00 for each of their 5 active licenses every month.\n:::',
      successStatus: 201,
      successDescription: 'Subscription plan created successfully',
    })
    .input(SubscriptionPlanCreationSchema)
    .output(SubscriptionPlanSchema),
  getApiSubscriptionPlansSubscriptionPlanId: oc
    .route({
      method: 'GET',
      path: '/api/subscription-plans/{subscription_plan_id}',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription plan',
      description:
        'Retrieve a specific subscription plan by its unique identifier.\n\nA subscription plan contains **variations** (different pricing options like monthly vs. yearly), and each variation contains **phases** (sequential billing stages).\n\nPhases execute based on their `ordinal` value. When a phase completes its `cycle_count`, the subscription moves to the next phase. If `cycle_count` is `null` or omitted, the phase continues indefinitely.\n\n:::note\nIf a `trial_duration` is defined, phases begin immediately after the trial ends.\n:::',
      successDescription: 'Subscription plan retrieved successfully',
    })
    .input(
      v.object({
        subscription_plan_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(SubscriptionPlanSchema),
  getApiSubscriptions: oc
    .route({
      method: 'GET',
      path: '/api/subscriptions',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription list',
      description:
        'Retrieve all subscriptions for the merchant account. You can use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the subscriptions that you want to retrieve, for example, only retrieve subscriptions created within a specific date range or with a specific external reference. <br/><br/>Parameters used for filtering:<br/><ul><li>`from`</li><li>`to`</li><li>`external_reference`</li></ul> | View the subscriptions without loading all of them at once, for example, return a specified number of subscriptions per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li><li>`page_token`</li></ul> |',
      successDescription: 'List of subscriptions retrieved successfully',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        external_reference: v.optional(v.string()),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(SubscriptionsSchema),
  postApiSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/subscriptions',
      tags: ['Subscriptions'],
      summary: 'Create a subscription',
      description:
        "Create a new subscription for a customer using a subscription plan variation.\n\nThere are several supported flows for creating and activating subscriptions, depending on your integration needs.\n\n:::note\nThe customer must already exist in the API. The `customer_id` is required for all subscription flows.\n:::\n\n<details>\n<summary>\n\n#### Flow 1: Hosted Payment Page (HPP)\n\n</summary>\n\nUse this flow to redirect the customer to Revolut's Hosted Payment Page to complete the first payment and save their payment method.\n\n**Backend flow:**\n1. Create a subscription with optional `setup_order_redirect_url`:\n\n   | `setup_order_redirect_url` | Behaviour |\n   | -------------------------- | --------- |\n   | **Provided** | The setup order's `redirect_url` field is set to this value. |\n   | **Omitted** | The setup order uses Revolut's default redirect behaviour. |\n\n1. The subscription is created in a `pending` state with a `setup_order_id` in the response.\n1. [Retrieve the order](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-order) using `setup_order_id` as the `order_id` in the path to get the `checkout_url`.\n1. Redirect the customer to the `checkout_url` for the Hosted Payment Page.\n\n**Customer flow:**\n1. Customer is redirected to Revolut's Hosted Payment Page.\n1. Customer completes payment on the HPP, and their payment method is saved.\n1. Customer redirect after payment depends on your setup:\n\n   | `setup_order_redirect_url` | Customer redirect |\n   | -------------------------- | ----------------- |\n   | **Provided** | Customer is redirected to your custom URL. |\n   | **Omitted** | Customer sees the default Revolut completion screen. |\n\n**Key characteristics:**\n- Customer completes payment on Revolut's hosted page\n- Payment method is automatically saved for future billing cycles\n- Optional custom redirect after payment\n- Best for web-based integrations\n\n</details>\n\n<details>\n\n<summary>\n\n#### Flow 2: Widget or card-not-present (CNP) payment\n\n</summary>\n\nUse this flow when you want to embed the payment experience directly on your website using one of Revolut's payment widgets or handle card-not-present payments.\n\n**Backend flow:**\n1. Create a subscription with minimal required parameters.\n1. The subscription is created in a `pending` state with a `setup_order_id` in the response.\n1. [Retrieve the order](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-order) using `setup_order_id` as the `order_id` in the path to get order details for your integration.\n1. Integrate your payment solution (widget, SDK, or CNP method) on your frontend, ensuring it's configured to save the customer's payment method for recurring billing.\n\n**Customer flow:**\n1. Customer stays on your website/application.\n1. Customer completes payment, and their payment method is saved for future billing cycles.\n\n**Key characteristics:**\n- Payment experience embedded directly in your application\n- Customer never leaves your website\n- Payment method is saved for future billing cycles\n- Best for native mobile apps or fully custom web experiences\n\n</details>",
      successStatus: 201,
      successDescription: 'Subscription created successfully',
    })
    .input(SubscriptionCreationSchema)
    .output(SubscriptionSchema),
  getApiSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/api/subscriptions/{subscription_id}',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription',
      description:
        'Retrieve a subscription by its unique identifier.\n\nUse this endpoint to get the current state and details of a specific subscription.',
      successDescription: 'Subscription retrieved successfully',
    })
    .input(
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(SubscriptionSchema),
  patchApiSubscriptionsSubscriptionId: oc
    .route({
      method: 'PATCH',
      path: '/api/subscriptions/{subscription_id}',
      tags: ['Subscriptions'],
      summary: 'Update a subscription',
      description:
        "Update a subscription's details.\n\nYou can update a subscription and specific parameters based on the value of the `state` parameter:\n\n| State parameter value | Modifiable parameters |\n| --------------------- | --------------------- |\n| `pending`, `active`, `overdue`, `paused` | You can modify all listed parameters. |\n| `cancelled`, `finished` | You cannot modify parameters. These are final states. |\n\n**Common use cases:**\n- **Update external reference**: When you need to sync with updated customer records in your system, correct an initial reference value, or re-map the subscription to a different internal tracking ID to maintain consistency with your database.",
      successDescription: 'Subscription updated successfully',
    })
    .input(
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        external_reference: v.optional(SubscriptionExternalReferenceSchema),
      }),
    )
    .output(SubscriptionSchema),
  postApiSubscriptionsSubscriptionIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/subscriptions/{subscription_id}/cancel',
      tags: ['Subscriptions'],
      summary: 'Cancel a subscription',
      description:
        'Cancel a subscription.\n\nYou can cancel a subscription in any state except `cancelled` or `finished`. When you cancel a subscription, it will be marked as `cancelled` and no further billing cycles will be created. Any pending orders will be cancelled.',
      successStatus: 204,
      successDescription: 'Subscription cancelled successfully',
    })
    .input(
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  postApiSubscriptionsSubscriptionIdChangePlan: oc
    .route({
      method: 'POST',
      path: '/api/subscriptions/{subscription_id}/change-plan',
      tags: ['Subscriptions'],
      summary: 'Change a subscription plan',
      description:
        "Schedule a plan change for a subscription. The change is applied at the end of the current billing cycle.\n\n### Use cases\n\n- **Plan upgrades:** Moving a customer to a higher-tier plan with more features or capacity.\n- **Plan downgrades:** Moving a customer to a lower-tier plan that better fits their usage and budget.\n- **Customer requests:** Accommodating a customer's request to switch to a different plan variation.\n\n### How it works\n\nWhen you schedule a plan change, the subscription continues operating under its current plan variation until the current billing cycle ends. At that point, the next cycle is created under the new plan variation.\n\n- **Scheduled change:** The plan change is scheduled to take effect `at_cycle_end`. The current cycle completes normally, and the new plan variation applies starting from the next cycle.\n- **Plan variation phases:** Some plan variations are divided into phases - distinct pricing or duration periods within a single variation. If the target plan variation has multiple phases, use `plan_variation_phase_id` to specify which phase to start from. If omitted, the change starts from the first phase.\n- **Trial periods:** If the target plan variation includes a trial period, it is skipped when changing plans. Trial periods only apply when a subscription is first created.\n- **Subsequent cycles:** After the transition, future cycles follow the cadence and pricing defined by the new plan variation.",
      successStatus: 204,
      successDescription: 'Plan change scheduled successfully',
    })
    .input(
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        plan_variation_id: SubscriptionPlanVariationIdSchema,
        plan_variation_phase_id: v.optional(SubscriptionPlanPhaseIdSchema),
        scheduled: v.pipe(
          v.literal('at_cycle_end'),
          v.description(
            'When the plan change should take effect.\n\n| Value | Description |\n| ----- | ----------- |\n| `at_cycle_end` | The change is applied at the end of the current billing cycle. |',
          ),
          v.metadata({ examples: ['at_cycle_end'] }),
        ),
        reason: v.optional(SubscriptionChangePlanReasonSchema),
      }),
    ),
  postApiSubscriptionsSubscriptionIdChangeRenewalDate: oc
    .route({
      method: 'POST',
      path: '/api/subscriptions/{subscription_id}/change-renewal-date',
      tags: ['Subscriptions'],
      summary: 'Update a subscription renewal date',
      description:
        "Reschedule the upcoming payment date for an active subscription cycle. This is a command endpoint — the renewal date is not a direct field on the Subscription resource, but is derived from the current active cycle's `end_date`.\n\n### Use cases\n\n- **Payment extensions:** Granting a customer more time to pay.\n- **Service delays:** Adjusting the billing date if service delivery is delayed.\n- **Billing alignment:** Moving a payment date to better suit a customer's financial schedule.\n\n### How it works\n\nExtending the current cycle's `end_date` naturally postpones the start of the next cycle and its associated payment trigger, providing flexibility for both the merchant and the customer.\n\nThe relationship between the cycle end and the billing execution depends on the plan type:\n\n- **Non-usage plans:** The next cycle's start date is the same as the billing date. The moment the current cycle ends, the next cycle begins and the payment is attempted.\n- **Usage-based plans (buffer & overlap):** To allow merchants time to finalize usage data, the billing date is scheduled after the cycle `end_date`.\n    - Usage continues to be aggregated until the updated `end_date`.\n    - When the current cycle (Cycle 1) reaches its updated `end_date`, **Cycle 2 starts immediately** to ensure no service interruption.\n    - The billing for Cycle 1 occurs a few hours later (12-hour buffer). This window allows you to upload or edit usages for the period that just ended while the customer is already technically in their next cycle.\n    - Rescheduling the `renewal_date` pushes this entire sequence—the end of Cycle 1, the start of Cycle 2, and the delayed billing trigger—further into the future.\n\nSubsequent cycles resume the original plan cadence (e.g., monthly) from the new date.",
      successStatus: 204,
      successDescription: 'Renewal date updated successfully',
    })
    .input(
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        renewal_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The new renewal date for the subscription, expressed as a UTC date-time value.\n\nMust be set to a date later than the current renewal date; earlier dates are rejected.',
          ),
          v.metadata({ examples: ['2026-07-01T00:00:00Z'] }),
        ),
      }),
    ),
  getApiSubscriptionsSubscriptionIdCycles: oc
    .route({
      method: 'GET',
      path: '/api/subscriptions/{subscription_id}/cycles',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription cycle list',
      description:
        'Retrieve all billing cycles for a specific subscription. \n\nYou can use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the subscription cycles that you want to retrieve, for example, only retrieve cycles that started within a specific date range. <br/><br/>Parameters used for filtering:<br/><ul><li>`from`</li><li>`to`</li></ul> | View the subscription cycles without loading all of them at once, for example, return a specified number of cycles per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li><li>`page_token`</li></ul> |',
      successDescription: 'List of subscription cycles retrieved successfully',
    })
    .input(
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(SubscriptionCyclesSchema),
  getApiSubscriptionsSubscriptionIdCyclesCycleId: oc
    .route({
      method: 'GET',
      path: '/api/subscriptions/{subscription_id}/cycles/{cycle_id}',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription cycle',
      description:
        'Retrieve a specific billing cycle for a subscription by its unique identifier.\n\nUse this endpoint to get the details and current state of a particular billing cycle.',
      successDescription: 'Subscription cycle retrieved successfully',
    })
    .input(
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        cycle_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(SubscriptionCycleSchema),
  getApiSubscriptionUsages: oc
    .route({
      method: 'GET',
      path: '/api/subscription-usages',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription usage list',
      description:
        'Retrieve all usage records for the merchant account. Results are ordered by `usage_date`, unlike other list endpoints which order by `created_at`. You can use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the usage records that you want to retrieve, for example, only retrieve records for a specific subscription or billing cycle. <br/><br/>Parameters used for filtering:<br/><ul><li>`subscription_id`</li><li>`subscription_cycle_id`</li><li>`from_usage_date`</li><li>`to_usage_date`</li></ul> | View usage records without loading all of them at once, for example, return a specified number of records per page. <br/><br/>Parameters used for pagination:<br/><ul><li>`limit`</li><li>`page_token`</li></ul> |',
      successDescription: 'List of subscription usages retrieved successfully',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        from_usage_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to_usage_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        subscription_cycle_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(SubscriptionUsagesSchema),
  postApiSubscriptionUsages: oc
    .route({
      method: 'POST',
      path: '/api/subscription-usages',
      tags: ['Subscriptions'],
      summary: 'Create a subscription usage',
      description:
        "Report a unit of consumption against a usage-based subscription item. Revolut accumulates reported records throughout the billing cycle and processes the charge after the cycle's `usage_cutoff_date`.\n\n### Resolve the billing cycle\n\nRevolut automatically identifies the applicable billing cycle from the `usage_date` you provide. The following submission windows are accepted:\n\n| Window | Rule |\n| ------ | ---- |\n| Active cycle | `usage_date` falls within the current cycle (`start_date ≤ usage_date < end_date`). |\n| Past cycle correction | `usage_date` falls within a recently ended cycle, and the request is made before that cycle's `usage_cutoff_date` (12 hours after `end_date` by default). |\n| Next upcoming cycle | `usage_date` falls within the one next future cycle. Revolut creates a `pending` cycle to hold the record until it becomes active. |\n\nAny `usage_date` outside these windows causes the request to be rejected.\n\n### How Revolut calculates the charge\n\nAfter the `usage_cutoff_date` passes, all records for each usage item are aggregated using the method defined on the subscription plan:\n\n| Method | Behaviour |\n| ------ | --------- |\n| `sum` | Totals all reported values during the cycle. Use for cumulative metrics (e.g., total GB transferred). |\n| `latest` | Uses the most recently reported value at the `usage_cutoff_date`. If no usages are reported during the cycle, the charge is 0. Use for gauge-style metrics (e.g., active seat count at month-end). |\n| `max` | Uses the highest value reported during the cycle. Use for capacity-based billing (e.g., peak concurrent connections). |\n\nThe aggregated total is multiplied by the unit price to produce the final charge.\n\n:::warning\nThe `Idempotency-Key` header is **required** for this endpoint. Providing a unique idempotency key ensures that duplicate requests due to retries or network issues do not result in duplicate usage records.\n:::",
      successStatus: 201,
      successDescription: 'Usage reported successfully',
    })
    .input(SubscriptionUsageCreationSchema)
    .output(SubscriptionUsageSchema),
  getApiSubscriptionUsagesUsageId: oc
    .route({
      method: 'GET',
      path: '/api/subscription-usages/{usage_id}',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription usage',
      description:
        'Retrieve a usage record by its unique identifier.\n\nUse this endpoint to get the details of a specific usage that was reported or updated.',
      successDescription: 'Usage record retrieved successfully',
    })
    .input(
      v.object({
        usage_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(SubscriptionUsageSchema),
  deleteApiSubscriptionUsagesUsageId: oc
    .route({
      method: 'DELETE',
      path: '/api/subscription-usages/{usage_id}',
      tags: ['Subscriptions'],
      summary: 'Delete a subscription usage',
      description:
        'Delete a subscription usage record. This operation is only permitted while the billing cycle is still open.',
      successStatus: 204,
      successDescription: 'Usage deleted successfully',
    })
    .input(
      v.object({
        usage_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  patchApiSubscriptionUsagesUsageId: oc
    .route({
      method: 'PATCH',
      path: '/api/subscription-usages/{usage_id}',
      tags: ['Subscriptions'],
      summary: 'Update a subscription usage',
      description: 'Update the quantity or metadata of a subscription usage record.',
      successDescription: 'Usage updated successfully',
    })
    .input(
      v.object({
        usage_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        quantity: v.optional(SubscriptionUsageQuantitySchema),
        metadata: v.optional(SubscriptionUsageMetadataSchema),
      }),
    )
    .output(SubscriptionUsageSchema),
  getApiPayouts: oc
    .route({
      method: 'GET',
      path: '/api/payouts',
      tags: ['Payouts'],
      summary: 'Retrieve a payout list',
      description:
        'Retrieve all the payouts you made from your Merchant account. You can also use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the orders that you want to retrieve, for example, only retrieve the orders that have a specific email. <br/><br/>Parameters used for filtering:<br/><ul><li>`from_created_date`</li><li>`to_created_date`</li><li>`currency`</li><li>`state`</li></ul> | View the orders without loading all of them at once, for example, return a specified number of orders per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li></ul> |',
      successStatus: 201,
      successDescription: 'Payouts retrieved',
    })
    .input(
      v.object({
        currency: v.optional(v.pipe(v.string(), v.codePoints(3))),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        from_created_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to_created_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PayoutStateSchema),
          ),
        ),
      }),
    )
    .output(v.array(PayoutSchema)),
  getApiPayoutsPayoutId: oc
    .route({
      method: 'GET',
      path: '/api/payouts/{payout_id}',
      tags: ['Payouts'],
      summary: 'Retrieve a payout',
      description:
        'Retrieve the details of a payout. Provide the unique payout ID, and the corresponding payout information is returned.',
      successDescription: 'Payout retrieved',
    })
    .input(
      v.object({
        payout_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(PayoutSchema),
  postApiReportRuns: oc
    .route({
      method: 'POST',
      path: '/api/report-runs',
      tags: ['Report runs'],
      summary: 'Create a report run',
      description:
        'Start generating a report of all transactions that match the filter and options specified in the request body.\n\nUse the returned `report_run_id` and the [Retrieve report run details](https://developer.revolut.com/docs/api/merchant#retrieve-report-run) operation to check the status of the generation.\n\nAfter generation is done, use the [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file) operation to retrieve the CSV. The `file_url` in the completed report run object is the request URL for that endpoint and requires the same authorisation as any other Merchant API request. \n\n### Report types\n\nThe table below helps to choose the right report type for your use case:\n\n| Report type | What it covers |\n| ----------- | -------------- |\n| `custom_report` | Settled and processing transactions with configurable columns |\n| `settlement_report` | All settled transactions, with a configurable set of columns |\n| `payments_report` | All payments including failed and declined ones |\n| `payout_statement_report` | All transactions contributing to a specific payout |\n| `icpp_fee_breakdown_report` | IC++ fees per transaction for a specific IC++ charge |\n\n### IDs across report types\n\nEach report type uses a different primary ID, depending on which system the data comes from:\n\n| ID column | System | Report types |\n| --------- | ------ | ------------ |\n| `payment_id`, `id` | **Acquiring system** - identifies a payment attempt | `payments_report`, `icpp_fee_breakdown_report` |\n| `transaction_id` | **Core ledger** - identifies the settlement entry created when a payment is captured | `settlement_report`, `payout_statement_report`, `custom_report` |\n| `order_id` | **Both systems** - bridges the acquiring and ledger perspectives | `settlement_report`, `payments_report`, `payout_statement_report`, `custom_report` |',
      successStatus: 201,
      successDescription: 'Report run created, report started generating',
    })
    .input(
      v.union([
        v.intersect([
          ReportRunSettlementReportSchema,
          v.object({ type: v.literal('settlement_report') }),
        ]),
        v.intersect([ReportRunCustomReportSchema, v.object({ type: v.literal('custom_report') })]),
        v.intersect([
          ReportRunPaymentsReportSchema,
          v.object({ type: v.literal('payments_report') }),
        ]),
        v.intersect([
          ReportRunPayoutReportSchema,
          v.object({ type: v.literal('payout_statement_report') }),
        ]),
        v.intersect([
          ReportRunIcppReportSchema,
          v.object({ type: v.literal('icpp_fee_breakdown_report') }),
        ]),
      ]),
    )
    .output(ReportRunSchema),
  getApiReportRunsReportRunId: oc
    .route({
      method: 'GET',
      path: '/api/report-runs/{report_run_id}',
      tags: ['Report runs'],
      summary: 'Retrieve a report run',
      description:
        "Retrieve details of a report run, based on the `report_run_id`. \n\nUse this method to check the status of a report run.\n\nIf a report run's `status` is `completed`, the report file can be downloaded using the `file_url` for 24 hours after report generation finishes.\n\nOnce that 24-hour window elapses, the report run remains retrievable but transitions to `expired`, and the file can no longer be downloaded.",
      successDescription: 'Report run found',
    })
    .input(
      v.object({
        report_run_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(ReportRunSchema),
  getApiReportRunsReportRunIdFile: oc
    .route({
      method: 'GET',
      path: '/api/report-runs/{report_run_id}/file',
      tags: ['Report runs'],
      summary: 'Download report file',
      description:
        'Use this endpoint to download the generated report file.\n\nA generated report file is available for 24 hours after report generation finishes. After that, the report run becomes `expired` and the file can no longer be downloaded.\n\nThe response is a raw `text/csv` file. The first row contains the column headers. The columns included depend on the report type used when creating the report run, and the `options.columns` list if specified.\n\n### IDs across report types\n\nRevolut uses two separate ID systems across report types:\n\n| ID column | System | Report types |\n| --------- | ------ | ------------ |\n| `payment_id`, `id` | **Acquiring system** - identifies a payment attempt | `payments_report`, `icpp_fee_breakdown_report` |\n| `transaction_id` | **Core ledger** - identifies the settlement entry created when a payment is captured | `settlement_report`, `payout_statement_report`, `custom_report` |\n| `order_id` | **Both systems** - bridges the acquiring and ledger perspectives | `settlement_report`, `payments_report`, `payout_statement_report`, `custom_report` |\n\n:::tip\nA payment and its resulting ledger transaction represent the same event but have **different UUIDs**. To reconcile `payments_report` data against `settlement_report` data, join on `order_id`.\n:::\n\nUse the schema selector below to see the available columns for each report type.',
    })
    .input(
      v.object({
        report_run_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  getApiWebhooks: oc
    .route({
      method: 'GET',
      path: '/api/webhooks',
      tags: ['Webhooks'],
      summary: 'Retrieve a webhook list',
      description: 'Get a list of webhooks that you are currently subscribed to.',
    })
    .output(WebhooksSchema),
  postApiWebhooks: oc
    .route({
      method: 'POST',
      path: '/api/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description:
        'Set up a webhook URL so that the Merchant API can push event notifications to the specified URL.\n\nEvents are delivered to the `url` provided in the request body - see the [Webhook event](https://developer.revolut.com/docs/api/merchant#webhook-webhook-event) operation for the payload schema.\n\n:::warning\nMerchants can register a **maximum of 10 webhook URLs**. If you attempt to register more than 10, the API will return a `422 - Unprocessable Content` error.\n\nEnsure your webhook registrations are necessary and within the allowed limit.\n:::',
    })
    .input(WebhookCreationSchema)
    .output(WebhookV2Schema),
  getApiWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/api/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Retrieve a webhook',
      description: 'Get the details of a specific webhook, including its `signing_secret`.  ',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(WebhookV2Schema),
  deleteApiWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/api/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description: 'Delete a webhook so that events are no longer sent to the specified URL.',
      successStatus: 204,
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  patchApiWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/api/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description:
        'Update the URL or events for a specific webhook.\n\nAll request body fields are optional. Only the fields provided will be updated.  ',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        url: v.optional(WebhookUrlSchema),
        events: v.optional(WebhookEventsSchema),
      }),
    )
    .output(WebhookV2Schema),
  postApiWebhooksWebhookIdRotateSigningSecret: oc
    .route({
      method: 'POST',
      path: '/api/webhooks/{webhook_id}/rotate-signing-secret',
      tags: ['Webhooks'],
      summary: 'Rotate a webhook signing secret',
      description:
        'Rotate the `signing_secret` for a specific webhook.\n\nThe updated signing secret is returned in the response as part of the full webhook object.\n\n:::info\nFor more information, see [Tutorials: Verify the payload signature](https://developer.revolut.com/docs/guides/merchant/monitor-and-observe/webhooks/verify-the-payload-signature).\n:::',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        expiration_period: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ),
            v.description(
              'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
            ),
            v.metadata({ examples: ['PT5H30M'] }),
          ),
        ),
      }),
    )
    .output(WebhookV2Schema),
  postApiApplePayDomainsRegister: oc
    .route({
      method: 'POST',
      path: '/api/apple-pay/domains/register',
      tags: ['Apple Pay merchant registration'],
      summary: 'Register domain for Apple Pay',
      description:
        "Register your website's domain to accept payments via Apple Pay. \n\nBefore you call this endpoint, make sure that you have completed the following steps:\n\n1. Download the latest [domain validation file](https://assets.revolut.com/api-docs/merchant-api/files/apple-developer-merchantid-domain-association).\n1. Upload the domain validation file to your website in the following folder `/.well-known/`. For example, if your website is `example.com`, the file should be available on `example.com/.well-known/apple-developer-merchantid-domain-association`, where `apple-developer-merchantid-domain-association` indicates the name of the file.",
      successStatus: 204,
      successDescription: 'Domain registered successfully',
    })
    .input(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description(
            'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
          ),
          v.metadata({ examples: ['revolut.com'] }),
        ),
      }),
    ),
  postApiApplePayDomainsUnregister: oc
    .route({
      method: 'POST',
      path: '/api/apple-pay/domains/unregister',
      tags: ['Apple Pay merchant registration'],
      summary: 'Unregister domain for Apple Pay',
      description: "Unregister your website from Apple Pay's registered domains. ",
      successStatus: 204,
      successDescription: 'Domain unregistered successfully',
    })
    .input(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description(
            'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
          ),
          v.metadata({ examples: ['revolut.com'] }),
        ),
        reason: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('A short explanation why you remove the domain.'),
        ),
      }),
    ),
  getApiSynchronousWebhooks: oc
    .route({
      method: 'GET',
      path: '/api/synchronous-webhooks',
      tags: ['Other'],
      summary: 'Retrieve a synchronous webhook list',
      description:
        'Retrieve a list of synchronous webhook objects.\n\nYou can use this endpoint to see your different address validation endpoints registered to different locations.\n\n:::info\nFor more information about locations, see: [Merchant API: Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::',
      successDescription: 'Synchronous webhook list returned',
    })
    .output(v.array(SynchronousWebhookSchema)),
  postApiSynchronousWebhooks: oc
    .route({
      method: 'POST',
      path: '/api/synchronous-webhooks',
      tags: ['Other'],
      summary: 'Register address validation endpoint for Fast checkout',
      description:
        "Use this endpoint to register a URL where Revolut can send shipping address(es) from a Revolut Pay customer for validation during the [Fast checkout\nprocess](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/fast-checkout).\n\nRevolut Pay can support Fast checkout for delivering goods. Once your customer selects a shipping address, Revolut needs to validate if the merchant (or their shipping partner) delivers to the address provided. This is done by contacting the merchant's backend and asking for such validation and information.\n\nIn order for your backend to support Fast checkout, you need to:\n\n1. Register an URL to handle address validation\n1. Validate the shipping address sent to your backend\n1. Respond with a JSON object containing the result of the validation\n\nAdditionally, Revolut Pay can support multiple webhooks if you have multiple stores. For more information, see:\n  - [Manage multiple stores with Fast checkout](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/fast-checkout#manage-multiple-stores-with-fast-checkout)\n  - [Merchant API: Locations](https://developer.revolut.com/docs/api/merchant#tag-locations)\n\n:::info\nTo set up a webhook for tracking order completion, failure, error, etc. events, use the [Webhooks endpoints](https://developer.revolut.com/docs/api/merchant#tag-webhooks).\n:::",
    })
    .input(SynchronousWebhookCreationSchema)
    .output(SynchronousWebhookSchema),
  deleteApiSynchronousWebhooksSynchronousWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/api/synchronous-webhooks/{synchronous_webhook_id}',
      tags: ['Other'],
      summary: 'Delete a synchronous webhook',
      description: 'Delete a specific synchronous webhook registration, based on its ID.',
      successStatus: 204,
      successDescription: 'Synchronous webhook deleted',
    })
    .input(
      v.object({
        synchronous_webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  getApiLocations: oc
    .route({
      method: 'GET',
      path: '/api/locations',
      tags: ['Locations'],
      summary: 'Retrieve location list',
      description:
        'Retrieve a list of locations registered for the merchant.\n\n:::note [Default behavior]\nWithout the `type` query parameter, this endpoint returns only **online** locations by default. To retrieve physical locations, you must explicitly specify `type=physical` in the query parameters.\n:::',
    })
    .input(v.object({ type: v.optional(v.picklist(['online', 'physical'])) }))
    .output(v.array(LocationSchema)),
  postApiLocations: oc
    .route({
      method: 'POST',
      path: '/api/locations',
      tags: ['Locations'],
      summary: 'Create a location',
      description:
        'Create a `Location` object. Supports `online` and `physical` location types.\n\n:::note [Duplicate handling]\nLocation names, addresses, and geolocations must be unique across all locations. If the request duplicates an existing location, the API returns a `400` error with one of the following error codes: `duplicated_location_name`, `duplicated_location_address`, or `duplicated_location_geolocation` (physical locations).\n\nIf two identical requests are processed concurrently, one of them creates the location, and the other returns `201` with the already-created location.\n:::',
      successStatus: 201,
      successDescription: 'Location created',
    })
    .input(LocationCreationSchema)
    .output(LocationSchema),
  getApiLocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/api/locations/{location_id}',
      tags: ['Locations'],
      summary: 'Retrieve a location',
      description: 'Retrieve details of a specific location, based on its ID.',
    })
    .input(
      v.object({
        location_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(LocationSchema),
  deleteApiLocationsLocationId: oc
    .route({
      method: 'DELETE',
      path: '/api/locations/{location_id}',
      tags: ['Locations'],
      summary: 'Delete a location',
      description: 'Delete a specific location, based on its ID.',
      successStatus: 204,
      successDescription: 'Location deleted',
    })
    .input(
      v.object({
        location_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
  patchApiLocationsLocationId: oc
    .route({
      method: 'PATCH',
      path: '/api/locations/{location_id}',
      tags: ['Locations'],
      summary: 'Update a location',
      description:
        'Update details of a specific location, based on its ID. \n\nOnly the fields provided in the request will be updated. Any omitted fields will retain their current values.\n\n:::note\nThe value of the location\'s `type` parameter cannot be updated. If the `type` in the request body doesn\'t match the location\'s current `type`, the request fails.\n:::\n\n:::warning [Updating physical location details]\nWhen updating a physical location, always specify `"type": "physical"` in the request body. If the `type` parameter is omitted, the request is processed as an online location update, and the physical `details` fields in the request body are silently ignored.\n:::',
      successDescription: 'Location updated',
    })
    .input(
      v.object({
        location_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    )
    .output(LocationSchema),
  getApiTerminals: oc
    .route({
      method: 'GET',
      path: '/api/terminals',
      tags: ['Terminals'],
      summary: 'Retrieve terminal list',
      description:
        'Retrieve a list of Revolut Terminal devices available to the merchant.\n\nThis endpoint is primarily used for push payments to Revolut Terminal integration, allowing POS systems to discover available terminals at a specific location and in the correct operation mode.\n\n:::tip\nFor push payments integration, use the `operation_mode=pos` query parameter to filter only terminals in **Pay at Counter** mode that are ready to receive payment intents.\n:::\n\n:::info\nFor more information about integration, see: [Push payments to Revolut Terminal](https://developer.revolut.com/docs/guides/merchant/accept-payments/in-person-payments/terminal/push-payments).\n:::',
    })
    .input(
      v.object({
        operation_mode: v.optional(TerminalOperationModeSchema),
        location_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('A UUID string, typically used to identify resources.'),
          ),
        ),
      }),
    )
    .output(TerminalsResponseSchema),
  postApiOrdersOrderIdPaymentIntents: oc
    .route({
      method: 'POST',
      path: '/api/orders/{order_id}/payment-intents',
      tags: ['Payment intents'],
      summary: 'Create a payment intent',
      description:
        'Create a payment intent to push a payment request to a specific Revolut Terminal device.\n\nThis endpoint is used in push payments to Revolut Terminal integration, where a POS system sends payment requests to physical terminal devices. The terminal must be in Pay at Counter mode and assigned to the same location as the order.\n\n**Requirements:**\n- Order must be created with `channel: "pos"` and include a `location_id`\n- Terminal must be online, in `pos` operation mode, and assigned to the same location\n- Amount must match the order amount\n\n**What happens next:**\n- The payment request appears on the Revolut Terminal screen\n- Customer presents their card or device to complete payment\n- You should poll the payment intent status until it reaches a final state (`completed`, `cancelled`, or `failed`)\n- When the payment intent reaches `completed` state, use the returned `payment_id` to retrieve the final payment status\n\n:::info\nFor the complete push payments flow, see: [Push payments to Revolut Terminal](https://developer.revolut.com/docs/guides/merchant/accept-payments/in-person-payments/terminal/push-payments).\n:::',
      successStatus: 201,
      successDescription: 'Payment intent created',
    })
    .input(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        amount: PaymentIntentAmountSchema,
        terminal_id: TerminalIdSchema,
      }),
    )
    .output(PaymentIntentSchema),
  getApiPaymentIntentsPaymentIntentId: oc
    .route({
      method: 'GET',
      path: '/api/payment-intents/{payment_intent_id}',
      tags: ['Payment intents'],
      summary: 'Retrieve a payment intent',
      description:
        'Retrieve the current state and details of a payment intent.\n\nThis endpoint is used to poll the payment intent status after pushing a payment request to a Revolut Terminal. You should poll this endpoint repeatedly until the payment intent reaches a final state.\n\n**Payment intent states:**\n\n| State | Description |\n|-------|-------------|\n| `pending` | Payment intent created and sent to terminal, customer has not yet started interacting |\n| `processing` | Customer is actively interacting with the terminal (e.g., inserting card, entering PIN) |\n| `completed` | Payment authorisation is complete, response includes a `payment_id` that you should use to [retrieve the final payment status](https://developer.revolut.com/docs/api/merchant#retrieve-payment-details) |\n| `cancelled` | Payment intent was cancelled (by your system or by the customer on the terminal) |\n| `failed` | Payment intent failed due to technical issues (e.g., timeout, terminal became unavailable) |\n\n:::tip [Polling strategy]\n- Poll every second while the state is `pending` or `processing`\n- Set a reasonable timeout (e.g., 60 seconds) to handle cases where the customer abandons the payment\n:::\n\n:::info\nFor the complete push payments flow, see: [Push payments to Revolut Terminal](https://developer.revolut.com/docs/guides/merchant/accept-payments/in-person-payments/terminal/push-payments).\n:::',
    })
    .input(v.object({ payment_intent_id: PaymentIntentIdSchema }))
    .output(PaymentIntentSchema),
  postApiPaymentIntentsPaymentIntentIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/payment-intents/{payment_intent_id}/cancel',
      tags: ['Payment intents'],
      summary: 'Cancel a payment intent',
      description:
        "Cancel a payment intent while it's still in `pending` state, before the customer has completed the payment.\n\nThis is useful if the customer changes their mind or if there's an issue with the order before payment is completed.\n\n:::warning\n**Requirements:**\n- Payment intent must be in `pending` state\n- Cannot cancel payment intents that are already `completed`, `cancelled`, or `failed`\n:::\n\n:::info\nFor the complete push payments flow, see: [Push payments to Revolut Terminal](https://developer.revolut.com/docs/guides/merchant/accept-payments/in-person-payments/terminal/push-payments).\n:::",
      successDescription: 'Payment intent cancelled',
    })
    .input(v.object({ payment_intent_id: PaymentIntentIdSchema }))
    .output(PaymentIntentSchema),
  postWebhookEvent: oc
    .route({
      method: 'POST',
      path: '/webhookEvent',
      tags: ['Webhooks'],
      summary: 'Webhook event',
      description:
        'The following webhook event payload is sent as an HTTP POST request to the `url` registered via the [Create a webhook](https://developer.revolut.com/docs/api/merchant#create-webhook) operation.\n\nThe delivery of the webhook events happen asynchronously, based on the events you subscribed to.\n\nRefund orders can take up to 2 days to reach a final state. If you process refunds, keep handling webhook events for refund orders for at least that window after you create the refund.\n\n:::info\nFor more information, see: [Use webhooks to track order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/monitor-and-observe/webhooks/using-webhooks).\n:::\n\n### IP allowlisting\n\nTo ensure secure delivery of webhook events, please allowlist the following IP addresses from which the events originate:\n\n| Environment | Webhook IP addresses |\n|-------------|---------------------|\n| Production  | `35.246.21.235`, `34.89.70.170` |\n| Sandbox     | `35.242.130.242`, `35.242.162.241` |',
      successStatus: 204,
      successDescription:
        'If the webhook event was delivered successfully, we recommend to respond with a `204` code.\n\n:::note\nYou can respond to and acknowledge the delivery of a webhook event by any HTTP response code between `200-399`.\n:::',
    })
    .input(
      v.union([
        v.intersect([
          WebhookOrderEventSchema,
          v.object({ event: v.literal('Order or payment event') }),
        ]),
        v.intersect([
          WebhookSubscriptionEventSchema,
          v.object({ event: v.literal('Subscription') }),
        ]),
        v.intersect([WebhookPayoutEventSchema, v.object({ event: v.literal('Payout event') })]),
        v.intersect([WebhookDisputeEventSchema, v.object({ event: v.literal('Dispute event') })]),
        v.intersect([
          WebhookDisbursementEventSchema,
          v.object({ event: v.literal('Disbursement event') }),
        ]),
        v.intersect([
          WebhookDisbursementRefundEventSchema,
          v.object({ event: v.literal('Disbursement refund event') }),
        ]),
      ]),
    ),
}
