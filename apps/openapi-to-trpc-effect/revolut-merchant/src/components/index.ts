import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const MerchantOrderExternalReferenceSchema = Schema.String.annotate({
  description:
    'Merchant order ID for external reference.\n\nUse this field to set the ID that your own system can use to easily track orders.',
})

export type MerchantOrderExternalReferenceSchema = Schema.Schema.Type<
  typeof MerchantOrderExternalReferenceSchema
>

export const OrderStateSchema = Schema.Literals([
  'pending',
  'processing',
  'authorised',
  'completed',
  'cancelled',
  'failed',
]).annotate({
  description:
    'The state of the order in its lifecycle.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Order created, awaiting payment |\n| `processing` | Payment is being processed |\n| `authorised` | Payment authorised but not yet captured (for manual capture) |\n| `completed` | Payment successfully captured and settled |\n| `cancelled` | Order was cancelled |\n| `failed` | Payment failed |\n\n:::info\nFor more information, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle)\n:::',
  jsonSchemaExamples: ['authorised'],
})

export type OrderStateSchema = Schema.Schema.Type<typeof OrderStateSchema>

export const OrderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'Permanent order ID used to retrieve, capture, cancel, or refund an order after authorization.',
})

export type OrderIdSchema = Schema.Schema.Type<typeof OrderIdSchema>

export const OrderTokenSchema = Schema.String.annotate({
  description:
    'Temporary ID for the order, which expires when the payment is authorised.\n\nThe order `token` is used for [token-based initialisation](https://developer.revolut.com/docs/sdks/merchant-web-sdk/initialisation/token-based), and is returned by the `createOrder` callback in the following payment methods:\n\n- [Embedded Checkout](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/embedded-checkout#embeddedcheckoutoptions-interface)\n- [Revolut Pay](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/revolut-pay#widgetpaymentsrevolutpayoptions)\n- [Apple Pay and Google Pay](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/apple-pay-google-pay#paymentrequestoptions-interface)\n- [Pay by Bank](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/pay-by-bank#paybybankoptions-interface)',
})

export type OrderTokenSchema = Schema.Schema.Type<typeof OrderTokenSchema>

export const OrderTypeV2Schema = Schema.Literals([
  'payment',
  'payment_request',
  'refund',
  'chargeback',
  'chargeback_reversal',
  'credit_reimbursement',
]).annotate({ description: 'The type of the order.' })

export type OrderTypeV2Schema = Schema.Schema.Type<typeof OrderTypeV2Schema>

export const OrderAmountV2Schema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      "The order total expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\n- Conversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n- If `line_items` are provided, the order `amount` must equal the sum of all line items' `total_amount`.\n- For card payments with a non-zero amount, the order `amount` must be at least **$0.005** (or equivalent in different currencies, calculated using Revolut's exchange rate on the payment date). Otherwise, card payments can't be performed.\n:::",
  })

export type OrderAmountV2Schema = Schema.Schema.Type<typeof OrderAmountV2Schema>

export const CurrencySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export type CurrencySchema = Schema.Schema.Type<typeof CurrencySchema>

export const OutstandingAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'The amount not yet paid for a given order (in minor currency units). For example, `7034` represents €70.34. \n\nThe value in this field may differ from `amount` if there are partial payments associated with the order.',
  })

export type OutstandingAmountSchema = Schema.Schema.Type<typeof OutstandingAmountSchema>

export const CaptureModeV2Schema = Schema.Literals(['automatic', 'manual'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('automatic')))
  .annotate({
    description:
      'The capture mode of the order. `automatic` is used by default.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `automatic` | The order is captured automatically after payment authorisation. |\n| `manual` | The order is not captured automatically. You must manually capture the order later. |\n\n:::info\nFor more information, see [Capture an order](https://developer.revolut.com/docs/api/merchant#capture-order).\n:::',
  })

export type CaptureModeV2Schema = Schema.Schema.Type<typeof CaptureModeV2Schema>

export const EnforceChallengeV2Schema = Schema.Literals(['automatic', 'forced'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('automatic')))
  .annotate({
    description:
      'The enforce challenge mode. `automatic` is used by default.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `automatic` | The payments created for an order will have challenge requirement calculated by our fraud mechanisms. Not all payments will trigger a 3DS challenge. |\n| `forced` | The payments created for an order will always require a 3DS challenge. Currently only supported for card payments. |',
  })

export type EnforceChallengeV2Schema = Schema.Schema.Type<typeof EnforceChallengeV2Schema>

export const AuthorisationTypeSchema = Schema.Literals(['final', 'pre_authorisation'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('final')))
  .annotate({
    description:
      "The type of authorisation for the order. Used with manual capture mode. If omitted, `final` is used by default.\n\n### Pre-authorisation\n\nPre-authorisation allows you to reserve funds on a customer's card without immediately capturing them. This is useful for scenarios like:\n\n- Hotel bookings where the final amount may vary\n- Car rentals where additional charges may apply\n- Deposits that need to be held temporarily\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `final` | Standard authorisation for immediate or near-immediate capture. |\n| `pre_authorisation` | Reserve funds for later capture, used with manual capture mode. |\n\n:::info\nPre-authorisation must be used with `capture_mode: manual`. For more information, see [Capture an order](https://developer.revolut.com/docs/api/merchant#capture-order).\n:::",
  })

export type AuthorisationTypeSchema = Schema.Schema.Type<typeof AuthorisationTypeSchema>

export const OrderDescriptionSchema = Schema.String.annotate({
  description: 'The description of the order.',
})

export type OrderDescriptionSchema = Schema.Schema.Type<typeof OrderDescriptionSchema>

export const MetadataSchema = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description: 'Additional metadata value provided with the corresponding metadata key.',
  }),
).annotate({
  description:
    'Additional information to track your orders in your system, by providing custom metadata using `"<key>" : "<value>"` pairs.\n\n:::warning\n**Restrictions:**\n\n- Both keys and values must be `string`s\n- Values cannot be `null`.\n- Max number of key-value pairs: `50`\n- Max length of values: `500` characters\n- Format of keys: Must start with a letter and contain only letters, digits, and underscores. Max 40 characters. Pattern: `^[a-zA-Z][a-zA-Z\\\\d_]{0,39}$`\n:::',
  jsonSchemaExamples: [
    {
      order_reference: 'ORD-12345',
      customer_segment: 'premium',
      internal_note: 'VIP customer - priority handling',
    },
  ],
})

export type MetadataSchema = Schema.Schema.Type<typeof MetadataSchema>

export const RelatedOrderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The unique ID of the original order that was refunded and this refund is associated with. You can use this ID to get more information about the related order using the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) operation.\n\n:::note\nThis field is only returned for orders with `type: refund`.\n:::',
})

export type RelatedOrderIdSchema = Schema.Schema.Type<typeof RelatedOrderIdSchema>

export const SubscriptionIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for the subscription.',
})

export type SubscriptionIdSchema = Schema.Schema.Type<typeof SubscriptionIdSchema>

export const SubscriptionActiveCycleIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The unique identifier of the active (pre-paid) subscription cycle that this order collects payment for.\n\nThis is the current billing cycle whose recurring charges are being collected in advance by this order. For example, if a subscription cycle covers 1-31 July and the order is generated on 1 July, this field identifies that July cycle.',
})

export type SubscriptionActiveCycleIdSchema = Schema.Schema.Type<
  typeof SubscriptionActiveCycleIdSchema
>

export const SubscriptionSettledCycleIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The unique identifier of the settled (post-paid) subscription cycle whose usage-based charges this order collects.\n\nThis is the previous billing cycle whose usage is being settled by this order. For example, if a subscription cycle covers usage from 1-30 June and the order is generated on 10 July, this field identifies that June cycle.',
})

export type SubscriptionSettledCycleIdSchema = Schema.Schema.Type<
  typeof SubscriptionSettledCycleIdSchema
>

export const SubscriptionOrderBillingReasonSchema = Schema.Literals([
  'cycle_billing',
  'final_settlement',
  'setup_intent',
]).annotate({
  description:
    'The reason this subscription order was created.\n\n| Value | Description |\n| ----- | ----------- |\n| `cycle_billing` | The order was automatically generated to collect payment for an ongoing subscription cycle. `active_cycle_id` is present; `settled_cycle_id` is present if the previous cycle included usage-based products. |\n| `final_settlement` | The order was automatically generated after the subscription ended to collect outstanding usage-based charges. `active_cycle_id` is absent; `settled_cycle_id` is present. |\n| `setup_intent` | The order was manually created by the merchant or customer to update the payment method on file. `active_cycle_id` is absent; `settled_cycle_id` is absent. |',
})

export type SubscriptionOrderBillingReasonSchema = Schema.Schema.Type<
  typeof SubscriptionOrderBillingReasonSchema
>

export const SubscriptionDataSchema = Schema.Struct({
  subscription_id: SubscriptionIdSchema,
  active_cycle_id: Schema.optionalKey(SubscriptionActiveCycleIdSchema),
  settled_cycle_id: Schema.optionalKey(SubscriptionSettledCycleIdSchema),
  billing_reason: SubscriptionOrderBillingReasonSchema,
}).annotate({
  description:
    'Subscription details linked to the order. Use this object to match an order with its underlying subscription and understand the billing context in which the order was created.\n\nOnly present on orders created by a subscription.',
})

export type SubscriptionDataSchema = Schema.Schema.Type<typeof SubscriptionDataSchema>

export const CustomerIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for the customer.',
})

export type CustomerIdSchema = Schema.Schema.Type<typeof CustomerIdSchema>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
).annotate({ description: 'The email address of the customer.' })

export type EmailSchema = Schema.Schema.Type<typeof EmailSchema>

export const PhoneSchema = Schema.String.annotate({
  description:
    'The phone number of the customer in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
})

export type PhoneSchema = Schema.Schema.Type<typeof PhoneSchema>

export const FullNameSchema = Schema.String.annotate({
  description: 'The full name of the customer.',
})

export type FullNameSchema = Schema.Schema.Type<typeof FullNameSchema>

export const DateOfBirthSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'The birth date of the customer.' })

export type DateOfBirthSchema = Schema.Schema.Type<typeof DateOfBirthSchema>

export const OrderCustomerV2Schema = Schema.Struct({
  id: CustomerIdSchema,
  email: Schema.optionalKey(EmailSchema),
  phone: Schema.optionalKey(PhoneSchema),
  full_name: Schema.optionalKey(FullNameSchema),
  date_of_birth: Schema.optionalKey(DateOfBirthSchema),
}).annotate({
  description:
    'A lightweight customer object embedded in an order.\n\nThis is a simplified representation intended for the order context. For the full customer object including all payment methods, use the [Retrieve a customer](https://developer.revolut.com/docs/api/merchant#retrieve-customer) endpoint.',
})

export type OrderCustomerV2Schema = Schema.Schema.Type<typeof OrderCustomerV2Schema>

export const QuantitySchema = Schema.Struct({
  value: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The number of units of the line item.',
  }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The measurement unit for the quantity, such as `cm`, or `kg`.' }),
  ),
}).annotate({
  description:
    'Object representing the quantity details of a line item, including the amount and its associated unit of measurement.',
})

export type QuantitySchema = Schema.Schema.Type<typeof QuantitySchema>

export const DiscountSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'The specific name or label of the discount applied to the line item.',
  }),
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'The monetary value of the discount. ' }),
}).annotate({
  description:
    'Details of a discount applied to the line item, including its name and monetary value.',
})

export type DiscountSchema = Schema.Schema.Type<typeof DiscountSchema>

export const TaxSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'The specific name or designation of the tax applied to the line item.',
  }),
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description: 'The monetary value of the tax in minor currency units (e.g., cents for EUR).',
    }),
}).annotate({
  description:
    'Details about a tax applied to the line item, including its name and the corresponding amount.',
})

export type TaxSchema = Schema.Schema.Type<typeof TaxSchema>

export const ImageUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.isPattern(/^https?:\/{2}.+/),
  Schema.makeFilter((input) => [...input].length <= 2000, {
    expected: 'a string of at most 2000 characters',
  }),
).annotate({
  description:
    'URL to an image associated with the line item.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
})

export type ImageUrlSchema = Schema.Schema.Type<typeof ImageUrlSchema>

export const LineItemSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'Name of the line item.' }),
  type: Schema.Literals(['physical', 'service']).annotate({
    description: 'Type of the line item.',
  }),
  quantity: QuantitySchema,
  unit_price_amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'The unit price of the line item.' }),
  total_amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total amount to be paid for the line item, including taxes and discounts.',
    }),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: "Unique identifier of line item in the merchant's system." }),
  ),
  discounts: Schema.optionalKey(
    Schema.Array(DiscountSchema)
      .check(Schema.isMaxLength(50))
      .annotate({
        description:
          'A list of discounts applied to the line item. Each discount should be subtracted from the total amount payable for the item.',
      }),
  ),
  taxes: Schema.optionalKey(
    Schema.Array(TaxSchema)
      .check(Schema.isMaxLength(50))
      .annotate({
        description:
          'A list of taxes applied to the line item. Each tax should be added to the total amount payable for the item.',
      }),
  ),
  image_urls: Schema.optionalKey(
    Schema.Array(ImageUrlSchema)
      .check(Schema.isMaxLength(50))
      .annotate({
        description:
          'A list of URLs pointing to images related to the line item. These images can provide visual details or representations of the item.',
      }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Description of the line item.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/^https?:\/{2}.+/),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'An HTTP/HTTPS URL that links to more information about the line item, such as a product page or details.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
  ),
}).annotate({
  description:
    'A single line item in an order, describing a product or service with its quantity and price details.',
})

export type LineItemSchema = Schema.Schema.Type<typeof LineItemSchema>

export const LineItemsSchema = Schema.Array(LineItemSchema)
  .check(Schema.isMaxLength(250))
  .annotate({
    description:
      'An array of line items included in the order. Each line item represents an individual product or service, along with its quantity, price, taxes, and discounts.\n\n:::note\nRequired for merchants collecting payment for one or multiple products/services in one transaction. Omitting this information may trigger additional scrutiny and risk mitigation actions by Revolut.\n:::',
  })

export type LineItemsSchema = Schema.Schema.Type<typeof LineItemsSchema>

export const MerchantOrderUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.isPattern(/^https?:\/{2}.+/),
  Schema.makeFilter((input) => [...input].length <= 2000, {
    expected: 'a string of at most 2000 characters',
  }),
).annotate({
  description:
    "The URL of the order stored in the merchant's order management system.\n\nThis URL will be included in the order confirmation email for payments made via Revolut Pay. If specified, this URL will override the default link to the merchant's **Business website** configured in the Revolut Business account.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
})

export type MerchantOrderUrlSchema = Schema.Schema.Type<typeof MerchantOrderUrlSchema>

export const MerchantOrderDataSchema = Schema.Struct({
  url: Schema.optionalKey(MerchantOrderUrlSchema),
  reference: Schema.optionalKey(MerchantOrderExternalReferenceSchema),
}).annotate({
  description:
    "Object for providing additional information stored in the merchant's order management system. ",
})

export type MerchantOrderDataSchema = Schema.Schema.Type<typeof MerchantOrderDataSchema>

export const LocationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'Unique ID representing the location where merchants sells products.\n\n:::info\nFor more information, see: [Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::        ',
})

export type LocationIdSchema = Schema.Schema.Type<typeof LocationIdSchema>

export const RedirectUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.isPattern(/^https?:\/{2}.+/),
  Schema.makeFilter((input) => [...input].length <= 2000, {
    expected: 'a string of at most 2000 characters',
  }),
).annotate({
  description:
    'The URL your customer will be redirected to after completing a payment flow.\n\n- **Hosted Checkout Page** (`checkout_url`): This is the post-success URL - the customer is redirected only after a successful payment.\n- **Embedded Revolut Pay** (Revolut Checkout widget): This URL is used for all redirect outcomes - success, failure, and cancellation.\n\n:::warning [Restrictions]\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::\n\n:::note [Revolut Checkout]\n- Revolut Pay will not appear in the widget on mobile devices unless redirect targets are configured - either via this `redirect_url` parameter or the SDK-level `revolutPayOptions.mobileRedirectUrls` option.\n- If `redirect_url` is set on the order, it takes precedence over `revolutPayOptions.mobileRedirectUrls` and is used for all redirect outcomes (success, failure, cancel).\n:::\n\n:::info\nFor more information, see:\n- [Hosted Checkout Page: Custom redirection](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/hosted-checkout-page/api#1-create-an-order)\n- [Revolut Checkout: Configure mobile redirects](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-checkout/web#35-configure-revolut-pay-mobile-redirects)\n:::',
})

export type RedirectUrlSchema = Schema.Schema.Type<typeof RedirectUrlSchema>

export const CancelAuthorisedAfterSchema = Schema.String.check(
  Schema.isPattern(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ),
).annotate({
  description:
    'Automatic cancellation period for uncaptured orders, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \n\nAfter this period, the authorised payment is automatically cancelled and the order is cancelled. Maximum: 7 days = `P7D`.\n\n:::note\nThe following limitations apply:\n  - Cannot be a negative value.\n  - Cannot be updated if the new value is less than or equal to the elapsed time since authorisation. \n\n    **Failing scenario:**\n      - Original value: 7 days\n      - Time since authorisation: 3 days\n      - Update value: 2 days\n      \n    In this scenario, an error is returned.\n    \n    **Successful scenario:**\n      - Original value: 7 days\n      - Time since authorisation: 3 days\n      - Update value: 4 days\n\n    In this scenario, the parameter can be updated.\n\n  - Cannot be updated if cancellation is ≤ 30 minutes away.\n\n    **Failing scenario:**\n      - Original value: 12 hours\n      - Time since authorisation: 11 hours 40 minutes\n                        \n    In this scenario, an error is returned.\n    \n    **Successful scenario:** \n      - Original value: 12 hours\n      - Time since authorisation: 11 hours 20 minutes\n\n    In this scenario, the parameter can be updated.\n:::',
})

export type CancelAuthorisedAfterSchema = Schema.Schema.Type<typeof CancelAuthorisedAfterSchema>

export const StatementDescriptorSuffixSchema = Schema.String.check(
  Schema.isPattern(/^[^*\n\r\\]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 19, {
    expected: 'a string of at most 19 characters',
  }),
).annotate({
  description:
    'You can set a dynamic statement descriptor for your orders by providing a custom suffix. \n\nA statement descriptor is the text shown on cardholders\' bank or card statements, helping them recognise a transaction or merchant. This field can be used to send extra information with the statement descriptor for card transactions.\n\nThe complete descriptor is built using the following format: `{base}*{suffix}`, where:\n  \n  - **`{base}`** is the existing descriptor configured in the Revolut Business dashboard (**Settings > Business account > Merchant profile > Statement descriptor**).  \n  - **`{suffix}`** is defined by the `statement_descriptor_suffix` field.\n\n:::note\n- If the combined descriptor\'s length (base + suffix) exceeds the character limits of card scheme providers, the final value will be truncated. For example if the limit is 22 characters, the base descriptor is `"base"` and the suffix is `"testdescriptorsuffix"`, the final descriptor becomes `"base*testdescriptorsuf"`.\n- The final statement descriptor shown on a cardholder\'s statement may vary by issuing bank, as some banks apply their own custom formatting or truncation rules.\n:::',
})

export type StatementDescriptorSuffixSchema = Schema.Schema.Type<
  typeof StatementDescriptorSuffixSchema
>

export const OrderSimplifiedV2Schema = Schema.Struct({
  id: OrderIdSchema,
  token: Schema.optionalKey(OrderTokenSchema),
  type: OrderTypeV2Schema,
  state: OrderStateSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the order was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the order was last updated.' }),
  amount: OrderAmountV2Schema,
  currency: CurrencySchema,
  outstanding_amount: OutstandingAmountSchema,
  capture_mode: CaptureModeV2Schema,
  enforce_challenge: EnforceChallengeV2Schema,
  authorisation_type: Schema.optionalKey(AuthorisationTypeSchema),
  description: Schema.optionalKey(OrderDescriptionSchema),
  metadata: Schema.optionalKey(MetadataSchema),
  related_order_id: Schema.optionalKey(RelatedOrderIdSchema),
  subscription_data: Schema.optionalKey(SubscriptionDataSchema),
  customer: Schema.optionalKey(OrderCustomerV2Schema),
  line_items: Schema.optionalKey(LineItemsSchema),
  merchant_order_data: Schema.optionalKey(MerchantOrderDataSchema),
  location_id: Schema.optionalKey(LocationIdSchema),
  redirect_url: Schema.optionalKey(RedirectUrlSchema),
  cancel_authorised_after: Schema.optionalKey(CancelAuthorisedAfterSchema),
  statement_descriptor_suffix: Schema.optionalKey(StatementDescriptorSuffixSchema),
}).annotate({
  description:
    'A simplified order object returned in list responses.\n\nTo get the full details of an order, use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint.',
})

export type OrderSimplifiedV2Schema = Schema.Schema.Type<typeof OrderSimplifiedV2Schema>

export const OrdersV2Schema = Schema.Struct({
  orders: Schema.Array(OrderSimplifiedV2Schema).annotate({ description: 'List of orders.' }),
}).annotate({ description: 'A paginated list of orders.' })

export type OrdersV2Schema = Schema.Schema.Type<typeof OrdersV2Schema>

export const ErrorV2Schema = Schema.Struct({
  code: Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]).annotate({
    description:
      'An identifier for the error. This can be either a string (e.g., `"validation"`, `"bad_state"`) or an integer (e.g., `1005`, `2054`). Share this code with Revolut support for troubleshooting.',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable text describing what went wrong. Not always present.',
    }),
  ),
  timestamp: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The [UNIX timestamp](https://www.unixtimestamp.com/) (in milliseconds) of when the error occurred.',
  }),
  errorId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'A unique identifier for the error instance. Share this ID with Revolut support for troubleshooting. Not always present.',
    }),
  ),
}).annotate({ description: 'An error response returned by the API.' })

export type ErrorV2Schema = Schema.Schema.Type<typeof ErrorV2Schema>

export const SettlementCurrencySchema = Schema.String.annotate({
  description:
    "[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. \n\nIf `settlement_currency` is different from the value of `currency`, the money will be exchanged when the amount is settled to your merchant account. In case of a refund or chargeback, the money will be exchanged to the order's initial `currency`.\n\nIf `settlement_currency` is not specified, this value is taken from `currency`.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::",
})

export type SettlementCurrencySchema = Schema.Schema.Type<typeof SettlementCurrencySchema>

export const CustomerV2Schema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Permanent ID of a customer used to retrieve, update, delete a customer. This ID can also be used to link customer to an order.\n\n:::note\nIf you provide the customer's ID during order creation, no other customer data is required, they will be parsed automatically from the referenced customer object.\n:::",
    }),
  ),
  full_name: Schema.optionalKey(FullNameSchema),
  phone: Schema.optionalKey(PhoneSchema),
  email: Schema.optionalKey(EmailSchema),
  date_of_birth: Schema.optionalKey(DateOfBirthSchema),
}).annotate({
  description:
    "Object containing information about a customer.\n\nIf you have it, we strongly advise providing at least either `id`, `phone`, or `email`.\n\nUsing the [Customers operations](https://developer.revolut.com/docs/api/merchant#tag-customers), you can manage customer instances.\n\nThe following behaviours apply to different use cases:\n\n  | Use case | API behavior |\n  | -------- | ------------ |\n  | Existing customer | If `id` was provided, we ignore other customer details and associate the customer with the order.<br/><br/>If either `email`, `phone`, or `full_name` was provided (without an existing customer's `id`), we always create a new customer, irrespective of another, existing customer object having the same details. |\n  | New customer | If either `email`, `phone`, or `full_name` was provided, we create a new customer, irrespective of another customer object having the same details. <br/><br/>If `id` of a non-existent customer was provided, we return a `404` error, irrespective of other details provided. |\n\n:::info\nTo avoid unintentional duplication of customer records, search for an existing customer by email or phone using the [List customers](https://developer.revolut.com/docs/api/merchant#retrieve-customer-list) endpoint first, then provide `customer.id` in the order.\n:::",
})

export type CustomerV2Schema = Schema.Schema.Type<typeof CustomerV2Schema>

export const AddressV3Schema = Schema.Struct({
  street_line_1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Primary address line.' }),
  street_line_2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Secondary address line, such as floor and apartment number.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'State or province of the address.' }),
  ),
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'City of the address.' }),
  country_code: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({ description: 'ISO 2-letter country code.' }),
  postcode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Postal code of the address.' }),
}).annotate({ description: 'Details of a physical address.' })

export type AddressV3Schema = Schema.Schema.Type<typeof AddressV3Schema>

export const ContactSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: 'Full name of the contact person.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email address of the contact person.' }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone number of the contact person.' }),
  ),
}).annotate({
  description:
    'Contact details for someone responsible for the shipment.\n\n:::warning\nAt least `email` or `phone` is required.\n:::',
})

export type ContactSchema = Schema.Schema.Type<typeof ContactSchema>

export const ShipmentSchema = Schema.Struct({
  shipping_company_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'Name of the company handling the shipment.' }),
  tracking_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({ description: 'Unique tracking number for the shipment.' }),
  estimated_delivery_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Estimated delivery date and time for the shipment. \nThe time should also include the customer's timezone.",
    }),
  ),
  tracking_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/^https?:\/{2}.+/),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'An HTTP/HTTPS URL where the shipment can be tracked.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
  ),
}).annotate({ description: 'Details of an individual shipment.' })

export type ShipmentSchema = Schema.Schema.Type<typeof ShipmentSchema>

export const ShipmentsSchema = Schema.Array(ShipmentSchema)
  .check(Schema.isMaxLength(50))
  .annotate({ description: 'List of individual shipment details.' })

export type ShipmentsSchema = Schema.Schema.Type<typeof ShipmentsSchema>

export const ShippingSchema = Schema.Struct({
  address: Schema.optionalKey(AddressV3Schema),
  contact: Schema.optionalKey(ContactSchema),
  shipments: Schema.optionalKey(ShipmentsSchema),
}).annotate({
  description:
    'Details about the shipping related to the order, including address, contact information, and individual shipments.\n\n:::note\nRequired for merchants shipping physical goods. Omitting this information may trigger additional scrutiny and risk mitigation actions by Revolut.\n:::',
})

export type ShippingSchema = Schema.Schema.Type<typeof ShippingSchema>

export const ExpirePendingAfterSchema = Schema.String.check(
  Schema.isPattern(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ),
).annotate({
  description:
    'Automatic expiration period for pending orders, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nOrders in `pending` state will be automatically failed if they stay unpaid for longer than the period specified.\n\nWhen the order expires, it transitions to the `failed` state and an `ORDER_FAILED` webhook event is triggered.\n\n:::note\n- This field can only be set during order creation and cannot be updated afterward.\n- Must be between `PT1M` (1 minute) and `PT720H` (30 days).\n- Cannot be a negative value.\n:::',
  jsonSchemaExamples: ['PT15M'],
})

export type ExpirePendingAfterSchema = Schema.Schema.Type<typeof ExpirePendingAfterSchema>

export const IndustryDataTypeSchema = Schema.Literals([
  'airline',
  'car_rental',
  'crypto',
  'event',
  'lodging',
  'marketplace',
]).annotate({
  description:
    "Type of the industry-specific data object, determining what additional data is expected.\n\nAvailable types:\n\n  | Object type   | Description |\n  | ------------- | ----------- |\n  | `airline`     | Object containing information about a specific airline ticket purchase. |\n  | `car_rental`  | Object containing information about a car rental booking associated with the order. |\n  | `crypto`      | Object containing information about crypto transactions associated with the order. |\n  | `marketplace` | This object is required by Mastercard and Visa for merchants operating as marketplaces under the **Merchant Category Code (MCC):** `5262`. The marketplace object ensures compliance with the card schemes' regulations by providing detailed information about the subseller involved in the transaction. |\n  | `event` | Object containing information about event ticket bookings associated with the order. |\n  | `lodging` | Object containing information about lodging bookings associated with the order. |",
})

export type IndustryDataTypeSchema = Schema.Schema.Type<typeof IndustryDataTypeSchema>

export const BookingIdSchema = Schema.String.annotate({
  description:
    "A unique identifier provided by the merchant associated with the order. \n\nThis `booking_id` is used to reference and correlate booking information with the Merchant API and the merchant's internal system.",
})

export type BookingIdSchema = Schema.Schema.Type<typeof BookingIdSchema>

export const RefundabilitySchema = Schema.Literals([
  'refundable',
  'non_refundable',
  'partially_refundable',
]).annotate({
  description:
    'Parameter indicating whether the booking is refundable, partially refundable, or not refundable.',
})

export type RefundabilitySchema = Schema.Schema.Type<typeof RefundabilitySchema>

export const PassengerSchema = Schema.Struct({
  first_name: Schema.String.annotate({ description: "Passenger's first name." }),
  last_name: Schema.String.annotate({ description: "Passenger's last name." }),
}).annotate({
  description: "A passenger's first and last name, used in travel-related order data.",
})

export type PassengerSchema = Schema.Schema.Type<typeof PassengerSchema>

export const PassengersSchema = Schema.Array(PassengerSchema).annotate({
  description: 'Array containing information of passengers associated with the booking.',
})

export type PassengersSchema = Schema.Schema.Type<typeof PassengersSchema>

export const JourneyLegSchema = Schema.Struct({
  sequence: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Sequence of the journey legs. Increment by 1 for each flight included in the ticket.\n\nFor example: For a `FRA > LHR > DUB > LHR > FRA` journey the sequence will be assigned as:\n  - `FRA > LHR`: 1\n  - `LHR > DUB`: 2\n  - `DUB > LHR`: 3\n  - `LHR > FRA`: 4',
  }),
  departure_airport_code: Schema.String.annotate({
    description:
      'The [IATA](https://www.iata.org/en/services/codes) 3-letter airport code for the departure airport.',
  }),
  arrival_airport_code: Schema.String.annotate({
    description:
      'The [IATA](https://www.iata.org/en/services/codes) 3-letter airport code for the arrival airport.',
  }),
  flight_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'The flight identifier, without airline code.' }),
  ),
  fare_base_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The fare base code for the given journey leg.' }),
  ),
  travel_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time of the flight departure for the given journey leg.',
  }),
  airline_name: Schema.String.annotate({
    description: 'The name of the airline associated with the journey leg.',
  }),
  airline_code: Schema.String.annotate({
    description:
      'The IATA 2-letter accounting code identifying the airline associated with the journey leg.',
  }),
  pnr: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'The Passenger Name Record (PNR) for the journey leg issued by the airline. \n\nPNR is a unique identifier for the booking, acting as a digital certificate allowing passengers to retrieve or manage their booking details.\n\n:::warning\nThis is a required field for OTAs.\n:::',
    }),
  ),
}).annotate({
  description:
    'A single leg of a journey, including departure and arrival airports, flight details, and airline information.',
})

export type JourneyLegSchema = Schema.Schema.Type<typeof JourneyLegSchema>

export const JourneyLegsSchema = Schema.Array(JourneyLegSchema).annotate({
  description:
    'Array containing information of journey legs associated with the booking.\n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app. \n\nThis information is used to compile a tracking widget that provides real-time updates on flight status and sends notifications, such as a check-in reminders, boarding alerts, and notifications for cancellations or delays. \n\nTo enable the widget the following fields are required on order creation or update, before capturing the order:\n\n  ```\n  sequence,\n  departure_airport_code,\n  arrival_airport_code,\n  flight_number,\n  travel_date,\n  airline_name,\n  airline_code,\n  ```\n:::',
})

export type JourneyLegsSchema = Schema.Schema.Type<typeof JourneyLegsSchema>

export const AirlineDataSchema = Schema.Struct({
  type: IndustryDataTypeSchema,
  booking_id: BookingIdSchema,
  fulfillment_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The UTC date and time of the final journey leg.\n\n:::warning\nThe following limitations apply:\n  - When creating or updating an order, `fulfillment_date` cannot be set to a date in the past.\n  - When updating an order, if the current `fulfillment_date` value is already in the past, it cannot be modified. The date must remain as is to maintain data integrity for completed transactions.\n:::',
    }),
  ),
  tickets_purchase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag indicating whether the order includes actual ticket purchases. Set to `true` if the order contains ticket purchases, and `false` if it does not (e.g., it **only** contains seat reservations, or baggage upgrades). \n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app.\n\nProvide the info on order creation or update, before capturing the order.\n:::',
    }),
  ),
  ticket_type: Schema.optionalKey(
    Schema.Literals(['fixed', 'flexible']).annotate({
      description:
        'The type of the ticket.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `fixed`         | Non-modifiable once confirmed. |\n| `flexible`      | Allows modifications or cancellations under specified conditions. |',
    }),
  ),
  crs_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description:
        'The code of the Computer Reservation System (CRS) used to make the booking and purchase the ticket.',
    }),
  ),
  ticket_change_indicator: Schema.optionalKey(
    Schema.Literals(['new', 'modification']).annotate({
      description:
        'Parameter indicating whether this order is related to a new ticket reservation or a modification of an existing one.',
    }),
  ),
  refundability: Schema.optionalKey(RefundabilitySchema),
  passengers: Schema.optionalKey(PassengersSchema),
  journey_legs: Schema.optionalKey(JourneyLegsSchema),
  booking_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/^https?:\/{2}.+/),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'URL to the online portal for managing the airline booking, which includes check-in functionality. This URL may be a personalised, pre-populated check-in link specific to the user or a generic link, and it is essential for enabling direct access to booking details within the Revolut app.\n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app. \n\nProvide the info on order creation or update, before capturing the order.\n:::\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
  ),
}).annotate({
  description:
    'Object containing additional information about an airline booking associated with the order. \n\nUse this object to provide required data to enable **Revolut Flight Alerts**. This feature allows users to receive real-time flight updates such as check-in reminders, boarding alerts, and notifications for cancellations or delays in the Revolut app.\n\nTo enable **Revolut Flight Alerts** functionalities in the Revolut app, the following fields are **required** on order creation or update, before capturing the order:\n  ```\n  tickets_purchase,\n  journey_legs,\n  booking_url\n  ```\n\n:::note\nThese are the specific data field requirements for merchants who must provide airline data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n| Required for airline/charter merchants | Required for OTA merchants |\n| -------------------------------------- | -------------------------- |\n| <ul><li>`booking_id`</li><li>`fulfillment_date`</li><li>`passengers[].first_name`</li><li>`passengers[].last_name`</li><li>`journey_legs[].pnr`</li><li>`journey_legs[].sequence`</li><li>`journey_legs[].flight_number`</li><li>`journey_legs[].travel_date`</li><li>`journey_legs[].airline_code`</li><li>`journey_legs[].departure_airport_code`</li><li>`journey_legs[].arrival_airport_code`</li></ul> | <ul><li>`booking_id`</li><li>`fulfillment_date`</li><li>`passengers[].first_name`</li><li>`passengers[].last_name`</li><li>`journey_legs[].pnr`</li><li>`journey_legs[].arrival_airport_code`</li></ul> |\n:::',
})

export type AirlineDataSchema = Schema.Schema.Type<typeof AirlineDataSchema>

export const CryptoTransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The public transaction hash of the crypto transaction.' }),
    status: Schema.Literals(['pending', 'failed', 'cancelled', 'completed']).annotate({
      description: 'The status of the crypto transaction.',
    }),
    recipient_wallet_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The wallet ID of the recipient.\n\n:::note\nAt least one of the parameters: `recipient_user_id` or `recipient_wallet_id` is required.\n::: ',
      }),
    ),
    recipient_user_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The user ID of the recipient.\n\n:::note\nAt least one of the parameters: `recipient_user_id` or `recipient_wallet_id` is required.\n:::              ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['recipient'].every((key) => key in input)))
  .annotate({
    description:
      'Details of a crypto transaction, including the transaction hash, status, and recipient information.',
  })

export type CryptoTransactionSchema = Schema.Schema.Type<typeof CryptoTransactionSchema>

export const CryptoTransactionsSchema = Schema.Struct({
  type: IndustryDataTypeSchema,
  transactions: Schema.Array(CryptoTransactionSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Array of crypto transaction data associated with the order.' }),
  subseller_mcc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\d{4}$/),
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description:
        "A string representing the four-digit [Merchant Category Code (MCC)](https://en.wikipedia.org/wiki/Merchant_category_code) of the subseller. \n\nThis code should be provided when a customer completes a payment on a subseller's website rather than directly on the merchant's website, providing insight into the type of business conducted by the subseller.",
    }),
  ),
  subseller_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/^https?:\/{2}.+/),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        "The URL of the subseller's website.\n\nThis parameter should be provided when a customer completes a payment on a subseller's website rather than directly on the merchant's website, providing additional insight into the type of business conducted by the subseller.\n\n:::warning\nRestrictions: \n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
    }),
  ),
}).annotate({
  description:
    'Object containing information about crypto transactions associated with the order.\n\n:::note\nThese are the specific data field requirements for merchants offering crypto services. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\ntransactions[].id\ntransactions[].status\ntransactions[].recipient_wallet_id\nsubseller_mcc\nsubseller_url\ncustomer.full_name\ncustomer.date_of_birth\n```\n:::',
})

export type CryptoTransactionsSchema = Schema.Schema.Type<typeof CryptoTransactionsSchema>

export const AddressV4Schema = Schema.Struct({
  street_line_1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Primary address line.' }),
  street_line_2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Secondary address line, such as floor and apartment number.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'State or province of the address.' }),
  ),
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'City of the address.' }),
  country_code: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({ description: 'ISO 2-letter country code.' }),
  country_subdivision_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}-[A-Z0-9]{1,3}$/),
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ).annotate({
      description:
        'The subdivision code represents the state, province, or region within the country, following the [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) standard. This code uniquely identifies subdivisions within a country. \n\nFor example, for London in the United Kingdom, use `GB-LND`.\n\n:::warning\nRequired when the `country_code` is a country with [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivisions. For countries without subdivisions, omit this parameter. The two-letter prefix must match the `country_code`. Empty values are not accepted.\n:::',
    }),
  ),
  postcode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Postal code of the address.' }),
}).annotate({ description: 'Details of a physical address.' })

export type AddressV4Schema = Schema.Schema.Type<typeof AddressV4Schema>

export const SubsellerSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 15, {
      expected: 'a string of at most 15 characters',
    }),
  ).annotate({ description: "The ID of the subseller in the marketplace's internal system." }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'The business or legal name of the subseller.' }),
  website: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.isPattern(/^https?:\/{2}.+/),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'The URL of the website of the subseller.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `255`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
  }),
  phone: Schema.String.annotate({ description: 'The phone number of the subseller.' }),
  address: AddressV4Schema,
}).annotate({ description: 'Information about the subseller related to this order.' })

export type SubsellerSchema = Schema.Schema.Type<typeof SubsellerSchema>

export const MarketplaceSchema = Schema.Struct({
  type: IndustryDataTypeSchema,
  subseller: SubsellerSchema,
}).annotate({
  description:
    "This object is required by Mastercard and Visa for merchants operating as marketplaces under the Merchant Category Code (MCC) `5262`. The marketplace object ensures compliance with the card schemes' regulations by providing detailed information about the subseller involved in the transaction.\n\n:::note\nThese are the specific data field requirements for merchants who must provide marketplace data.\n\n```\nsubseller.id\nsubseller.name\nsubseller.website\nsubseller.phone\nsubseller.address\n```\n:::",
})

export type MarketplaceSchema = Schema.Schema.Type<typeof MarketplaceSchema>

export const SupplierPaymentDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the funds are released to merchants.',
})

export type SupplierPaymentDateSchema = Schema.Schema.Type<typeof SupplierPaymentDateSchema>

export const TicketSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'A unique identifier provided by the merchant associated with the ticket.',
  }),
  transferable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the ticket is transferable to another buyer.',
    }),
  ),
  refundability: Schema.optionalKey(RefundabilitySchema),
}).annotate({
  description: 'Object containing information about a ticket associated with the booking.',
})

export type TicketSchema = Schema.Schema.Type<typeof TicketSchema>

export const EventSchema = Schema.Struct({
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the event starts.',
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the event ends.',
    }),
  ),
  supplier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Legal name of the ticket vendor/event organiser.' }),
  ),
  supplier_payment_date: Schema.optionalKey(SupplierPaymentDateSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the event.' })),
  location: Schema.optionalKey(
    AddressV3Schema.annotate({ description: 'The address of the event location.' }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'concert',
      'conference',
      'convention',
      'exhibition',
      'festival',
      'party',
      'performance',
      'other',
    ]).annotate({ description: 'The type of the event.' }),
  ),
  market: Schema.optionalKey(
    Schema.Literals(['primary', 'secondary']).annotate({
      description:
        'Indicates the relationship between the ticket vendor and the event organiser. \n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `primary`       | The merchant is the organiser and primary distributor of the tickets. |\n| `secondary`     | The merchant is a reseller, only distributing the tickets. |',
    }),
  ),
  tickets: Schema.optionalKey(
    Schema.Array(TicketSchema).annotate({
      description: 'A list of tickets associated with the booking.',
    }),
  ),
}).annotate({ description: 'Object containing booking information about a specific event. ' })

export type EventSchema = Schema.Schema.Type<typeof EventSchema>

export const EventsSchema = Schema.Struct({
  type: IndustryDataTypeSchema,
  booking_id: BookingIdSchema,
  events: Schema.optionalKey(
    Schema.Array(EventSchema).annotate({
      description: 'A list of events associated with the booking.',
    }),
  ),
}).annotate({
  description:
    'Object containing booking information for a list of event tickets associated with the order.\n\n:::note\nThese are the specific data field requirements for merchants who must provide event data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\nbooking_id\nevents[].start_date\nevents[].end_date\nevents[].supplier\nevents[].tickets[].id\n```\n:::',
})

export type EventsSchema = Schema.Schema.Type<typeof EventsSchema>

export const GuestSchema = Schema.Struct({
  first_name: Schema.String.annotate({ description: "Guest's first name." }),
  last_name: Schema.String.annotate({ description: "Guest's last name." }),
}).annotate({ description: "A guest's first and last name, used in travel-related order data." })

export type GuestSchema = Schema.Schema.Type<typeof GuestSchema>

export const GuestsSchema = Schema.Array(GuestSchema).annotate({
  description: 'List of guests associated with the booking.',
})

export type GuestsSchema = Schema.Schema.Type<typeof GuestsSchema>

export const LodgingSchema = Schema.Struct({
  type: IndustryDataTypeSchema,
  booking_id: BookingIdSchema,
  check_in_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time of the check-in.',
    }),
  ),
  check_out_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time of the check-out.',
    }),
  ),
  supplier_payment_date: Schema.optionalKey(SupplierPaymentDateSchema),
  category: Schema.optionalKey(
    Schema.Literals([
      'bed_and_breakfast',
      'hostel',
      'hotel',
      'short_term_rental',
      'other',
    ]).annotate({ description: 'The type of the accommodation associated with the booking.' }),
  ),
  booking_type: Schema.optionalKey(
    Schema.Literals(['fixed', 'flexible']).annotate({
      description:
        'Indicates whether the booking terms are fixed or flexible.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `fixed`         | Non-modifiable once confirmed. |\n| `flexible`      | Allows modifications or cancellations under specified conditions. |',
    }),
  ),
  refundability: Schema.optionalKey(RefundabilitySchema),
  location: Schema.optionalKey(
    Schema.Struct({
      street_line_1: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Primary address line.' }),
      street_line_2: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'Secondary address line, such as floor and apartment number.' }),
      ),
      region: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'State or province of the address.' }),
      ),
      city: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'City of the address.' }),
      country_code: Schema.String.check(
        Schema.isPattern(/^[A-Z]{2}$/),
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ).annotate({ description: 'ISO 2-letter country code.' }),
      postcode: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Postal code of the address.' }),
    }).annotate({ description: 'Address of the accommodation.' }),
  ),
  guests: Schema.optionalKey(GuestsSchema),
}).annotate({
  description:
    'Object containing details of a lodging booking.\n\n:::note\nThese are the specific data field requirements for merchants who must provide lodging data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\nbooking_id\ncheck_in_date\ncheck_out_date\nsupplier_payment_date\n```\n:::',
})

export type LodgingSchema = Schema.Schema.Type<typeof LodgingSchema>

export const IndustryDataSchema = Schema.Union([
  (() => {
    const M0 = AirlineDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('airline') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = CryptoTransactionsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('crypto') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = MarketplaceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('marketplace') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = EventsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('event') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = LodgingSchema
    const M1 = Schema.Struct({ type: Schema.Literal('lodging') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'Object containing industry-specific information associated with the order.\n\n:::note\nIn the following cases, industry-specific info is required. Omitting this information may trigger additional scrutiny and risk mitigation actions by the Revolut risk team.\n\n  | Transaction type | Required for | \n  | ---------------- | ----------- |\n  | `airline`        | Airlines and Online Travel Agencies (OTAs). |\n  | `crypto`         | Crypto merchants. |\n  | `marketplace`    | Marketplace merchants. |\n  | `event`          | Event ticket sellers. |\n  | `lodging`        | Lodging providers and OTAs. |\n:::',
})

export type IndustryDataSchema = Schema.Schema.Type<typeof IndustryDataSchema>

export const UpcomingPaymentSchema = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) when the upcoming payment is scheduled to be executed.',
  }),
  payment_method_id: Schema.String.annotate({
    description:
      "The unique ID of the customer's payment method used to complete the scheduled payment.\n\n:::info\nFor more information about operations related to customer's payment methods, see:\n  - [Retrieve payment method list of a customer](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method-list)\n  - [Retrieve a customer's payment method](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method)\n  - [Update a customer's payment method](https://developer.revolut.com/docs/api/merchant#update-payment-method)\n  - [Delete a customer's payment method](https://developer.revolut.com/docs/api/merchant#delete-payment-method)\n:::",
  }),
}).annotate({
  description: 'Object containing information about upcoming payments associated with the order.',
})

export type UpcomingPaymentSchema = Schema.Schema.Type<typeof UpcomingPaymentSchema>

export const OrderCreationV4Schema = Schema.Struct({
  amount: OrderAmountV2Schema,
  currency: CurrencySchema,
  settlement_currency: Schema.optionalKey(SettlementCurrencySchema),
  description: Schema.optionalKey(OrderDescriptionSchema),
  customer: Schema.optionalKey(CustomerV2Schema),
  enforce_challenge: Schema.optionalKey(EnforceChallengeV2Schema),
  line_items: Schema.optionalKey(LineItemsSchema),
  shipping: Schema.optionalKey(ShippingSchema),
  capture_mode: Schema.optionalKey(CaptureModeV2Schema),
  authorisation_type: Schema.optionalKey(AuthorisationTypeSchema),
  cancel_authorised_after: Schema.optionalKey(CancelAuthorisedAfterSchema),
  expire_pending_after: Schema.optionalKey(ExpirePendingAfterSchema),
  location_id: Schema.optionalKey(LocationIdSchema),
  metadata: Schema.optionalKey(MetadataSchema),
  industry_data: Schema.optionalKey(IndustryDataSchema),
  merchant_order_data: Schema.optionalKey(MerchantOrderDataSchema),
  upcoming_payment_data: Schema.optionalKey(UpcomingPaymentSchema),
  redirect_url: Schema.optionalKey(RedirectUrlSchema),
  statement_descriptor_suffix: Schema.optionalKey(StatementDescriptorSuffixSchema),
}).annotate({
  description: 'Object schema containing information about order creation body request parameters.',
})

export type OrderCreationV4Schema = Schema.Schema.Type<typeof OrderCreationV4Schema>

export const RefundedAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'The amount that was refunded from the order (in minor currency units). For example, `7034` represents €70.34. \n\nThis applies to orders that have been refunded (i.e., orders of type `payment` that have a related `refund` order).',
  })

export type RefundedAmountSchema = Schema.Schema.Type<typeof RefundedAmountSchema>

export const PaymentIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the payment.',
})

export type PaymentIdSchema = Schema.Schema.Type<typeof PaymentIdSchema>

export const PaymentStateV2Schema = Schema.Literals([
  'pending',
  'authentication_challenge',
  'authentication_verified',
  'authorisation_started',
  'authorisation_passed',
  'authorised',
  'capture_started',
  'captured',
  'refund_validated',
  'refund_started',
  'cancellation_started',
  'declining',
  'completing',
  'cancelling',
  'failing',
  'completed',
  'declined',
  'soft_declined',
  'cancelled',
  'failed',
]).annotate({ description: 'The status of the payment.' })

export type PaymentStateV2Schema = Schema.Schema.Type<typeof PaymentStateV2Schema>

export const DeclineReasonV2Schema = Schema.Literals([
  '3ds_challenge_abandoned',
  '3ds_challenge_failed',
  '3ds_challenge_failed_manually',
  'authentication_required',
  'card_not_enrolled_to_three_ds',
  'cardholder_name_missing',
  'currency_not_supported',
  'customer_challenge_abandoned',
  'customer_challenge_failed',
  'customer_date_of_birth_mismatch',
  'customer_name_mismatch',
  'customer_verification_failed',
  'customer_wallet_limits_exceeded',
  'do_not_honour',
  'expired_card',
  'high_risk',
  'insufficient_funds',
  'insufficient_refundable_amount',
  'invalid_account',
  'invalid_address',
  'invalid_amount',
  'invalid_card',
  'invalid_country',
  'invalid_cvv',
  'invalid_email',
  'invalid_expiry',
  'invalid_merchant',
  'invalid_phone',
  'invalid_pin',
  'invalid_transaction',
  'issuer_decline',
  'issuer_not_available',
  'law_violation',
  'lost_card',
  'new_card_not_unblocked',
  'no_common_supported_three_ds_version',
  'no_such_issuer',
  'payment_attempt_blocked',
  'pick_up_card',
  'pin_required',
  'pin_try_exceeded',
  'rejected_by_customer',
  'restricted_card',
  'security_violation',
  'stolen_card',
  'suspected_fraud',
  'technical_error',
  'transaction_not_allowed',
  'transaction_not_allowed_for_cardholder',
  'unknown',
  'unknown_card',
  'withdrawal_frequency_exceeded',
  'withdrawal_limit_exceeded',
]).annotate({
  description:
    'The reason for a `failed` or `declined` payment.\n\nA failed or declined payment can result from multiple reasons. To learn more, check our [failure reasons](https://developer.revolut.com/docs/guides/merchant/reference/error-codes/decline-reasons).',
})

export type DeclineReasonV2Schema = Schema.Schema.Type<typeof DeclineReasonV2Schema>

export const BankMessageSchema = Schema.String.annotate({
  description:
    'The reason for a `failed` or `declined` payment, sent by the financial institution processing the payment.',
})

export type BankMessageSchema = Schema.Schema.Type<typeof BankMessageSchema>

export const PaymentCreatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'The date and time the payment was created.' })

export type PaymentCreatedSchema = Schema.Schema.Type<typeof PaymentCreatedSchema>

export const PaymentUpdatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'The date and time the payment was last updated.' })

export type PaymentUpdatedSchema = Schema.Schema.Type<typeof PaymentUpdatedSchema>

export const PaymentTokenSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'Temporary token of the payment used to fetch the reward offer during checkout and link user registrations to the given offers. \n\nThe token is only valid for a limited time.',
})

export type PaymentTokenSchema = Schema.Schema.Type<typeof PaymentTokenSchema>

export const PaymentAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(
    Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    Schema.isGreaterThanOrEqualToBigInt(0n),
  )
  .annotate({
    description:
      'The payment amount in minor units (e.g., cents). The value of this field depends on the payment type and state.\n\n| Payment type | State | Amount value |\n|--------------|-------|--------------|\n| Standard payment | Any | Total payment amount |\n| Pre-authorised payment | `authorisation_started` | New amount being authorised (during increment processing) |\n| Pre-authorised payment | `authorised` | Currently authorised amount (equals `authorised_amount`) |\n\n:::note\nFor pre-authorised payments, see the `authorised_amount` field for tracking the currently authorised amount separately.\n:::',
    jsonSchemaExamples: [600],
  })

export type PaymentAmountSchema = Schema.Schema.Type<typeof PaymentAmountSchema>

export const PaymentAuthorisedAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'The currently authorised amount for this payment (in minor units).\n\nFor pre-authorised payments with incremental authorization:\n- Initially equals the `amount` field\n- Remains unchanged during increment processing\n- Updates to new amount upon successful increment\n- Remains at original amount if increment is declined\n\nFor standard payments, this field may not be present or will equal the `amount` field.',
    jsonSchemaExamples: [600],
  })

export type PaymentAuthorisedAmountSchema = Schema.Schema.Type<typeof PaymentAuthorisedAmountSchema>

export const PaymentSettledAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'The amount of the settled payment (minor currency unit). For example, `7034` stands for €70.34.',
  })

export type PaymentSettledAmountSchema = Schema.Schema.Type<typeof PaymentSettledAmountSchema>

export const PaymentSettledCurrencySchema = Schema.String.annotate({
  description:
    'The currency of the settled payment. [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export type PaymentSettledCurrencySchema = Schema.Schema.Type<typeof PaymentSettledCurrencySchema>

export const SavedPaymentMethodIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'ID of the saved payment method.\n\n:::note\nThe `id` parameter is only returned when the payment method is saved.\n:::',
})

export type SavedPaymentMethodIdSchema = Schema.Schema.Type<typeof SavedPaymentMethodIdSchema>

export const PaymentMethodTypeSchema = Schema.Literals([
  'apple_pay',
  'card',
  'google_pay',
  'revolut_pay_card',
  'revolut_pay_account',
  'sepa_direct_debit',
]).annotate({
  description:
    'The type of payment method used to pay for the order.\n\nAvailable values:\n\n| Payment method `type` | Description |\n| --------------------- | ----------- |\n| `apple_pay` | The customer paid the order using Apple Pay. |\n| `card` | The customer paid the order using their credit or debit card. |\n| `google_pay` | The customer paid the order using Google Pay. |\n| `revolut_pay_card` | The customer paid the order via Revolut Pay using their credit or debit card. |\n| `revolut_pay_account` | The customer paid the order via Revolut Pay using their Revolut account. |\n| `sepa_direct_debit` | The customer paid the order using SEPA Direct Debit. |',
})

export type PaymentMethodTypeSchema = Schema.Schema.Type<typeof PaymentMethodTypeSchema>

export const PaymentMethodCommercialSchema = Schema.Boolean.annotate({
  description:
    'Indicates whether the customer paid with a commercial payment method, for example a business card or a commercial Revolut account.\n\n:::note\nIf the commercial classification is unavailable, the field is omitted for card payments and returned as `false` for Revolut Pay account payments.\n:::',
})

export type PaymentMethodCommercialSchema = Schema.Schema.Type<typeof PaymentMethodCommercialSchema>

export const CardChecksV2Schema = Schema.Struct({
  three_ds: Schema.optionalKey(
    Schema.Struct({
      eci: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The Electronic Commerce Indicator (ECI) value corresponds to the authentication result and indicates the level of security used when the payment information was provided.',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['verified', 'failed', 'challenge', 'declined']).annotate({
          description:
            'The result of 3D Secure check.\n\n| Parameter value | Description |\n| ----- | ----------- |\n| `verified` | 3D Secure authentication completed successfully |\n| `failed` | 3D Secure authentication failed |\n| `challenge` | A 3D Secure challenge is required to complete the authentication |\n| `declined` | 3D Secure authentication was declined by the issuer |',
        }),
      ),
      version: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The 3D Secure version.' }),
      ),
    }).annotate({
      description:
        'The details of the 3D Secure check. Only for orders with successful payments.\n\n:::note\nNot returned for Apple Pay and Google Pay payments.\n:::',
    }),
  ),
  cvv_verification: Schema.optionalKey(
    Schema.Literals(['match', 'not_match', 'incorrect', 'not_processed']).annotate({
      description:
        "The result of CVV verification.\n\n| Parameter value | Description |\n| ----- | ----------- |\n| `match` | CVV matches the card's CVV |\n| `not_match` | CVV does not match the card's CVV |\n| `incorrect` | CVV format is incorrect for this type of card |\n| `not_processed` | CVV verification was not performed |",
    }),
  ),
  address: Schema.optionalKey(
    Schema.Literals(['match', 'not_match', 'n_a', 'invalid']).annotate({
      description: 'The result of address verification.',
    }),
  ),
  postcode: Schema.optionalKey(
    Schema.Literals(['match', 'not_match', 'n_a', 'invalid']).annotate({
      description: 'The result of postcode verification.',
    }),
  ),
  cardholder: Schema.optionalKey(
    Schema.Literals(['match', 'not_match', 'n_a', 'invalid']).annotate({
      description: 'The result of cardholder verification.',
    }),
  ),
}).annotate({
  description:
    'The details of the check for card payment. Only for orders with successful payments.',
})

export type CardChecksV2Schema = Schema.Schema.Type<typeof CardChecksV2Schema>

export const AuthorisationCodeSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9]{2,6}$/),
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 6, {
    expected: 'a string of at most 6 characters',
  }),
).annotate({
  description:
    "The authorisation code (or auth code) is a short, alphanumeric code returned by the cardholder's issuing bank to the merchant's terminal or payment gateway.\n\nIt serves as confirmation that the transaction has been approved and funds are available.",
  jsonSchemaExamples: ['T483XF'],
})

export type AuthorisationCodeSchema = Schema.Schema.Type<typeof AuthorisationCodeSchema>

export const ArnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 23, { expected: 'a string of 23 characters' }),
).annotate({
  description:
    'Acquirer Reference Number (ARN) of the payment.\n\n:::note\nOnly returned for refund payments made by a card.\n:::',
  jsonSchemaExamples: ['74839572049583726403928'],
})

export type ArnSchema = Schema.Schema.Type<typeof ArnSchema>

export const CaptureDeadlineSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    "The date and time by which the payment must be captured. For pre-authorisation orders, this deadline is intentionally set one day before the card scheme's authorisation validity expires, to allow time for payment clearing.\n\nAfter this deadline, the authorised funds may be automatically released by the card issuer.",
})

export type CaptureDeadlineSchema = Schema.Schema.Type<typeof CaptureDeadlineSchema>

export const TerminalHardwareIdSchema = Schema.String.annotate({
  description:
    'The hardware identifier of the Revolut Terminal device used to process the payment.\n\n:::note\nOnly present for card-present transactions processed via Revolut Terminal.\n:::',
})

export type TerminalHardwareIdSchema = Schema.Schema.Type<typeof TerminalHardwareIdSchema>

export const FingerprintSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 44, { expected: 'a string of 44 characters' }),
).annotate({
  description:
    "A unique identifier for a payment method, always 44 characters long. This fingerprint can be used to uniquely identify various payment methods.\n\n#### Fingerprint generation\n\n| Payment method | Description |\n| -------- | ----------- |\n| **All payment methods** | A fingerprint is generated for all payment methods, including cards, Revolut Pay (card, account-to-account payments), Apple Pay, and Google Pay. |\n| **Cards (Revolut Pay & Card Gateway)** | For cards, the fingerprint is based on the PAN. Cards processed via Revolut Pay and our card gateway will share the same fingerprint. Renewed cards (new expiry/CVV) retain the same fingerprint for efficient blocking. |\n| **Apple Pay & Google Pay** | Since Apple Pay and Google Pay provide us Device PANs (DPAN), the fingerprint is based on the DPAN provided by Apple/Google, not the connected card's PAN. This means that a new DPAN (and fingerprint) is generated for cards in case they are re-added to the customer's digital wallet, or added to different devices. |\n\n#### Detecting duplicate payment methods\n\nFingerprints are a valuable tool for detecting duplicate payment methods by identifying if a payment method has been seen before. This capability, in turn, helps in preventing various types of misuse (e.g., exploitation of free trials, or association with known problematic accounts, which can be a form of fraud). To effectively use fingerprints for this purpose, you will need to create and maintain your own lists (e.g., blocklists of known problematic fingerprints, allowlists for trusted customers, or tracking frequently used fingerprints). \n\nThe ideal way to utilise fingerprints is by combining them with a manual capture process. While automatic capture with subsequent refunds for problematic payments is possible, manual capture based on fingerprint validation is recommended.\n\nDuring your manual capture workflow, after a payment was authorised:\n  \n  - Check the fingerprint status by comparing it against your maintained lists and internal business rules.\n  - If you decide to proceed with the payment (e.g., the fingerprint is not on a blocklist, or matches a trusted customer's previous payment method): [Capture the order](https://developer.revolut.com/docs/api/merchant#capture-order).\n  - If you decide not to proceed with the payment (e.g., the fingerprint matches a known fraudulent fingerprint, or exhibits suspicious patterns): [Cancel the order](https://developer.revolut.com/docs/api/merchant#cancel-order).",
  jsonSchemaExamples: ['1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY='],
})

export type FingerprintSchema = Schema.Schema.Type<typeof FingerprintSchema>

export const NetworkTransactionIdSchema = Schema.String.annotate({
  description:
    'The Network Transaction ID (NTI) is a unique identifier assigned by the card scheme (e.g., Visa or Mastercard) to a card transaction.\n\nIt can be used to trace the transaction across the payment network, link recurring or instalment payments to the original authorisation, and support dispute resolution.',
})

export type NetworkTransactionIdSchema = Schema.Schema.Type<typeof NetworkTransactionIdSchema>

export const ApplePaySchema = Schema.Struct({
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
  type: PaymentMethodTypeSchema,
  card_brand: Schema.optionalKey(
    Schema.Literals(['visa', 'mastercard', 'american_express']).annotate({
      description: 'The type of the card.',
    }),
  ),
  funding: Schema.optionalKey(
    Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
      description: 'The type of card funding.',
    }),
  ),
  commercial: Schema.optionalKey(PaymentMethodCommercialSchema),
  card_country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 2-letter country code of the country where the card was issued.',
    }),
  ),
  card_bin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({ description: 'The BIN of the card.' }),
  ),
  card_last_four: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({ description: 'The last four digits of the card number.' }),
  ),
  card_expiry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiry date of the card in the format of MM/YY.' }),
  ),
  cardholder_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the cardholder.' }),
  ),
  checks: Schema.optionalKey(CardChecksV2Schema),
  authorisation_code: Schema.optionalKey(AuthorisationCodeSchema),
  arn: Schema.optionalKey(ArnSchema),
  capture_deadline: Schema.optionalKey(CaptureDeadlineSchema),
  terminal_hardware_id: Schema.optionalKey(TerminalHardwareIdSchema),
  fingerprint: Schema.optionalKey(FingerprintSchema),
  network_transaction_id: Schema.optionalKey(NetworkTransactionIdSchema),
}).annotate({ description: 'Object containing details of a card used via Apple Pay.' })

export type ApplePaySchema = Schema.Schema.Type<typeof ApplePaySchema>

export const CardSchema = Schema.Struct({
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
  type: PaymentMethodTypeSchema,
  card_brand: Schema.optionalKey(
    Schema.Literals(['visa', 'mastercard', 'american_express']).annotate({
      description: 'The type of the card.',
    }),
  ),
  funding: Schema.optionalKey(
    Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
      description: 'The type of card funding.',
    }),
  ),
  commercial: Schema.optionalKey(PaymentMethodCommercialSchema),
  card_country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 2-letter country code of the country where the card was issued.',
    }),
  ),
  card_bin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({ description: 'The BIN of the card.' }),
  ),
  card_last_four: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({ description: 'The last four digits of the card number.' }),
  ),
  card_expiry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiry date of the card in the format of MM/YY.' }),
  ),
  cardholder_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the cardholder.' }),
  ),
  checks: Schema.optionalKey(CardChecksV2Schema),
  authorisation_code: Schema.optionalKey(AuthorisationCodeSchema),
  arn: Schema.optionalKey(ArnSchema),
  capture_deadline: Schema.optionalKey(CaptureDeadlineSchema),
  terminal_hardware_id: Schema.optionalKey(TerminalHardwareIdSchema),
  fingerprint: Schema.optionalKey(FingerprintSchema),
  network_transaction_id: Schema.optionalKey(NetworkTransactionIdSchema),
}).annotate({ description: 'Object containing details of the card used for the payment.' })

export type CardSchema = Schema.Schema.Type<typeof CardSchema>

export const GooglePaySchema = Schema.Struct({
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
  type: PaymentMethodTypeSchema,
  card_brand: Schema.optionalKey(
    Schema.Literals(['visa', 'mastercard', 'american_express']).annotate({
      description: 'The type of the card.',
    }),
  ),
  funding: Schema.optionalKey(
    Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
      description: 'The type of card funding.',
    }),
  ),
  commercial: Schema.optionalKey(PaymentMethodCommercialSchema),
  card_country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 2-letter country code of the country where the card was issued.',
    }),
  ),
  card_bin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({ description: 'The BIN of the card.' }),
  ),
  card_last_four: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({ description: 'The last four digits of the card number.' }),
  ),
  card_expiry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiry date of the card in the format of MM/YY.' }),
  ),
  cardholder_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the cardholder.' }),
  ),
  checks: Schema.optionalKey(CardChecksV2Schema),
  authorisation_code: Schema.optionalKey(AuthorisationCodeSchema),
  arn: Schema.optionalKey(ArnSchema),
  capture_deadline: Schema.optionalKey(CaptureDeadlineSchema),
  terminal_hardware_id: Schema.optionalKey(TerminalHardwareIdSchema),
  fingerprint: Schema.optionalKey(FingerprintSchema),
  network_transaction_id: Schema.optionalKey(NetworkTransactionIdSchema),
}).annotate({ description: 'Object containing details of a card used via Google Pay.' })

export type GooglePaySchema = Schema.Schema.Type<typeof GooglePaySchema>

export const RevolutPayCardSchema = Schema.Struct({
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
  type: PaymentMethodTypeSchema,
  card_brand: Schema.optionalKey(
    Schema.Literals(['visa', 'mastercard', 'american_express']).annotate({
      description: 'The type of the card.',
    }),
  ),
  funding: Schema.optionalKey(
    Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
      description: 'The type of card funding.',
    }),
  ),
  commercial: Schema.optionalKey(PaymentMethodCommercialSchema),
  card_country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 2-letter country code of the country where the card was issued.',
    }),
  ),
  card_bin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({ description: 'The BIN of the card.' }),
  ),
  card_last_four: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({ description: 'The last four digits of the card number.' }),
  ),
  card_expiry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiry date of the card in the format of MM/YY.' }),
  ),
  cardholder_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the cardholder.' }),
  ),
  checks: Schema.optionalKey(CardChecksV2Schema),
  authorisation_code: Schema.optionalKey(AuthorisationCodeSchema),
  arn: Schema.optionalKey(ArnSchema),
  capture_deadline: Schema.optionalKey(CaptureDeadlineSchema),
  terminal_hardware_id: Schema.optionalKey(TerminalHardwareIdSchema),
  fingerprint: Schema.optionalKey(FingerprintSchema),
  network_transaction_id: Schema.optionalKey(NetworkTransactionIdSchema),
}).annotate({ description: 'Object containing details of a card used via Revolut Pay.' })

export type RevolutPayCardSchema = Schema.Schema.Type<typeof RevolutPayCardSchema>

export const RevolutPayAccountSchema = Schema.Struct({
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
  type: PaymentMethodTypeSchema,
  commercial: Schema.optionalKey(PaymentMethodCommercialSchema),
  fingerprint: Schema.optionalKey(FingerprintSchema),
}).annotate({
  description:
    'Revolut Pay account payment method details, including the saved payment method ID and fingerprint.',
})

export type RevolutPayAccountSchema = Schema.Schema.Type<typeof RevolutPayAccountSchema>

export const SepaDirectDebitDebtorIbanLastFourSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 4, { expected: 'a string of 4 characters' }),
).annotate({ description: "The last four digits of the debtor's IBAN." })

export type SepaDirectDebitDebtorIbanLastFourSchema = Schema.Schema.Type<
  typeof SepaDirectDebitDebtorIbanLastFourSchema
>

export const SepaDirectDebitDebtorNameSchema = Schema.String.annotate({
  description: 'The full name of the debtor as provided in the mandate.',
})

export type SepaDirectDebitDebtorNameSchema = Schema.Schema.Type<
  typeof SepaDirectDebitDebtorNameSchema
>

export const SepaDirectDebitMandateReferenceSchema = Schema.String.annotate({
  description:
    'The unique mandate reference generated by Revolut. Include this in pre-debit notifications sent to your customers.',
})

export type SepaDirectDebitMandateReferenceSchema = Schema.Schema.Type<
  typeof SepaDirectDebitMandateReferenceSchema
>

export const SepaDirectDebitSchema = Schema.Struct({
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
  type: PaymentMethodTypeSchema,
  debtor_iban_last_four: Schema.optionalKey(SepaDirectDebitDebtorIbanLastFourSchema),
  debtor_name: Schema.optionalKey(SepaDirectDebitDebtorNameSchema),
  mandate_reference: Schema.optionalKey(SepaDirectDebitMandateReferenceSchema),
}).annotate({
  description:
    'Object containing details of a SEPA Direct Debit payment.\n\n:::info\nFor more information, see: [SEPA Direct Debit server-to-server integration](https://developer.revolut.com/docs/guides/merchant/accept-payments/payment-methods/sepa-direct-debit/server-to-server)\n:::',
})

export type SepaDirectDebitSchema = Schema.Schema.Type<typeof SepaDirectDebitSchema>

export const PaymentMethodV2Schema = Schema.Union([
  (() => {
    const M0 = ApplePaySchema
    const M1 = Schema.Struct({ type: Schema.Literal('apple_pay') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = CardSchema
    const M1 = Schema.Struct({ type: Schema.Literal('card') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = GooglePaySchema
    const M1 = Schema.Struct({ type: Schema.Literal('google_pay') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = RevolutPayCardSchema
    const M1 = Schema.Struct({ type: Schema.Literal('revolut_pay_card') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = RevolutPayAccountSchema
    const M1 = Schema.Struct({ type: Schema.Literal('revolut_pay_account') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = SepaDirectDebitSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sepa_direct_debit') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: 'The details of the payment method used to make the payment.' })

export type PaymentMethodV2Schema = Schema.Schema.Type<typeof PaymentMethodV2Schema>

export const AuthenticationChallengeTypeSchema = Schema.Literals([
  'three_ds',
  'three_ds_fingerprint',
]).annotate({ description: 'Type of the authentication challenge the payment triggers.' })

export type AuthenticationChallengeTypeSchema = Schema.Schema.Type<
  typeof AuthenticationChallengeTypeSchema
>

export const ThreeDsSchema = Schema.Struct({
  type: AuthenticationChallengeTypeSchema,
  acs_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the authentication challenge.',
  }),
}).annotate({ description: 'Information about the 3DS challenge.' })

export type ThreeDsSchema = Schema.Schema.Type<typeof ThreeDsSchema>

export const ThreeDsFingerprintSchema = Schema.Struct({
  type: AuthenticationChallengeTypeSchema,
  fingerprint_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the fingerprint. (Used only internally by Revolut.)',
  }),
  fingerprint_data: Schema.String.annotate({
    description:
      'Data about the fingerprint used for authentication. (Used only internally\nby Revolut.)',
  }),
}).annotate({ description: 'Information about the 3DS fingerprint challenge.' })

export type ThreeDsFingerprintSchema = Schema.Schema.Type<typeof ThreeDsFingerprintSchema>

export const AuthenticationChallengeSchema = Schema.Union([
  (() => {
    const M0 = ThreeDsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('three_ds') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = ThreeDsFingerprintSchema
    const M1 = Schema.Struct({ type: Schema.Literal('three_ds_fingerprint') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    "Details about the authentication challenge that should be performed to complete the authentication process. For more information about Revolut's 3DS solution, see: [3D Secure overview](https://developer.revolut.com/docs/guides/merchant/reference/3d-secure).\n\nOnly returned if the payment's state is `authentication_challenge`.",
})

export type AuthenticationChallengeSchema = Schema.Schema.Type<typeof AuthenticationChallengeSchema>

export const AddressV2Schema = Schema.Struct({
  street_line_1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Street line 1 information.' }),
  ),
  street_line_2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Street line 2 information.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The region associated with the address.' }),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The city associated with the address.' }),
  ),
  country_code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ).annotate({
    description: 'The 2-letter country code of the country associated with the address.',
  }),
  postcode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The postcode associated with the address.' }),
}).annotate({ description: 'Object containing address details.' })

export type AddressV2Schema = Schema.Schema.Type<typeof AddressV2Schema>

export const PaymentRiskLevelSchema = Schema.Literals(['low', 'high']).annotate({
  description:
    'The risk level of the card.\n\nIf the risk level is `high`, the payment might be declined.',
})

export type PaymentRiskLevelSchema = Schema.Schema.Type<typeof PaymentRiskLevelSchema>

export const FeeSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['fx', 'acquiring']).annotate({ description: 'The type of the order fee.' }),
  ),
  amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of the payment fee (minor currency unit). For example, enter `7034` for €70.34 in the field.',
      }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the payment fee. [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
    }),
  ),
}).annotate({ description: 'A fee applied to an order, including its type, amount, and currency.' })

export type FeeSchema = Schema.Schema.Type<typeof FeeSchema>

export const FeesSchema = Schema.Array(FeeSchema).annotate({
  description: 'The details of the order fee.',
})

export type FeesSchema = Schema.Schema.Type<typeof FeesSchema>

export const PayerSchema = Schema.Struct({
  email: Schema.optionalKey(
    EmailSchema.annotate({ description: 'The email of the person who made the payment.' }),
  ),
  phone: Schema.optionalKey(
    PhoneSchema.annotate({
      description:
        'The phone number of the payer in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
    }),
  ),
}).annotate({
  description:
    'The person who made the payment. This object is present when an email or phone number is provided during the payment flow.\n\nCapturing payer details lets you identify exactly who authorised the charge, reach the right person for receipts or refund queries, and support compliance or fraud-review workflows where the paying identity matters.',
})

export type PayerSchema = Schema.Schema.Type<typeof PayerSchema>

export const PaymentV2Schema = Schema.Struct({
  id: PaymentIdSchema,
  state: PaymentStateV2Schema,
  decline_reason: Schema.optionalKey(DeclineReasonV2Schema),
  bank_message: Schema.optionalKey(BankMessageSchema),
  created_at: PaymentCreatedSchema,
  updated_at: PaymentUpdatedSchema,
  token: Schema.optionalKey(PaymentTokenSchema),
  amount: PaymentAmountSchema,
  authorised_amount: Schema.optionalKey(PaymentAuthorisedAmountSchema),
  currency: Schema.optionalKey(CurrencySchema),
  settled_amount: Schema.optionalKey(PaymentSettledAmountSchema),
  settled_currency: Schema.optionalKey(PaymentSettledCurrencySchema),
  payment_method: Schema.optionalKey(PaymentMethodV2Schema),
  authentication_challenge: Schema.optionalKey(AuthenticationChallengeSchema),
  billing_address: Schema.optionalKey(AddressV2Schema),
  risk_level: Schema.optionalKey(PaymentRiskLevelSchema),
  fees: Schema.optionalKey(FeesSchema),
  payer: Schema.optionalKey(PayerSchema),
}).annotate({
  description:
    'Represents a payment for an order.\n\nFor pre-authorised payments, the `authorised_amount` field tracks the currently authorised amount, which may differ from `amount` during incremental authorisation processing.',
})

export type PaymentV2Schema = Schema.Schema.Type<typeof PaymentV2Schema>

export const IncrementReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({
  description:
    'External reference for this incremental authorisation.\n\n:::tip\nUse your internal charge or invoice ID. This reference is returned in webhooks for easy matching to your system.\n:::',
  jsonSchemaExamples: ['CHG-67890'],
})

export type IncrementReferenceSchema = Schema.Schema.Type<typeof IncrementReferenceSchema>

export const IncrementalAuthorisationSchema = Schema.Struct({
  new_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The new total amount requested in this increment (in minor units).',
        jsonSchemaExamples: [600],
      }),
  ),
  old_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The previously authorised amount before this increment (in minor units).',
        jsonSchemaExamples: [500],
      }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['pending', 'processing', 'authorised', 'declined', 'failed']).annotate({
      description:
        'The state of this incremental authorization attempt.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Increment registered in system, not yet submitted to card network |\n| `processing` | Increment is being processed by card network |\n| `authorised` | Increment was successfully authorised |\n| `declined` | Increment was declined by card issuer |\n| `failed` | Increment failed due to technical error (not an issuer decline) |',
    }),
  ),
  reference: Schema.optionalKey(IncrementReferenceSchema),
  line_items: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({
      description:
        'Line items associated with this increment (if provided).\n\n:::note\nIf the increment is successful, these line items will override the existing order line items.\n:::',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason why increment was declined or failed.\n\n:::note\nOnly present when `state` is `declined` or `failed`.\n:::',
      jsonSchemaExamples: ['insufficient_funds'],
    }),
  ),
}).annotate({
  description:
    'Represents a single incremental authorisation attempt on an order.\n\nThe `incremental_authorisations` array tracks all increment attempts (successful and failed) in chronological order.',
})

export type IncrementalAuthorisationSchema = Schema.Schema.Type<
  typeof IncrementalAuthorisationSchema
>

export const IncrementalAuthorisationsSchema = Schema.Array(
  IncrementalAuthorisationSchema,
).annotate({
  description:
    'History of incremental authorisation attempts for this order.\n\nOnly present for orders with `authorisation_type: pre_authorisation`.\n\nContains all increment attempts in chronological order.',
})

export type IncrementalAuthorisationsSchema = Schema.Schema.Type<
  typeof IncrementalAuthorisationsSchema
>

export const CheckoutUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'Link to a checkout page hosted by Revolut.' })

export type CheckoutUrlSchema = Schema.Schema.Type<typeof CheckoutUrlSchema>

export const OrderV4Schema = Schema.Struct({
  id: Schema.optionalKey(OrderIdSchema),
  token: Schema.optionalKey(OrderTokenSchema),
  type: Schema.optionalKey(OrderTypeV2Schema),
  state: Schema.optionalKey(OrderStateSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the order was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the order was last updated.' }),
  ),
  description: Schema.optionalKey(OrderDescriptionSchema),
  capture_mode: Schema.optionalKey(CaptureModeV2Schema),
  authorisation_type: Schema.optionalKey(AuthorisationTypeSchema),
  cancel_authorised_after: Schema.optionalKey(CancelAuthorisedAfterSchema),
  amount: Schema.optionalKey(OrderAmountV2Schema),
  outstanding_amount: Schema.optionalKey(OutstandingAmountSchema),
  refunded_amount: Schema.optionalKey(RefundedAmountSchema),
  currency: Schema.optionalKey(CurrencySchema),
  settlement_currency: Schema.optionalKey(SettlementCurrencySchema),
  customer: Schema.optionalKey(CustomerV2Schema),
  payments: Schema.optionalKey(
    Schema.Array(PaymentV2Schema).annotate({
      description:
        'The details of all the payments that have been made towards this order (successful or unsuccessful). If no payment attempts have been submitted towards this order, this array is omitted from the response.',
    }),
  ),
  incremental_authorisations: Schema.optionalKey(IncrementalAuthorisationsSchema),
  location_id: Schema.optionalKey(LocationIdSchema),
  metadata: Schema.optionalKey(MetadataSchema),
  industry_data: Schema.optionalKey(IndustryDataSchema),
  merchant_order_data: Schema.optionalKey(MerchantOrderDataSchema),
  upcoming_payment_data: Schema.optionalKey(UpcomingPaymentSchema),
  checkout_url: Schema.optionalKey(CheckoutUrlSchema),
  redirect_url: Schema.optionalKey(RedirectUrlSchema),
  shipping: Schema.optionalKey(ShippingSchema),
  enforce_challenge: Schema.optionalKey(EnforceChallengeV2Schema),
  line_items: Schema.optionalKey(LineItemsSchema),
  statement_descriptor_suffix: Schema.optionalKey(StatementDescriptorSuffixSchema),
  related_order_id: Schema.optionalKey(RelatedOrderIdSchema),
  subscription_data: Schema.optionalKey(SubscriptionDataSchema),
}).annotate({
  description:
    'An order object with its current state, amount, and payment details. Use its unique `id` to retrieve, capture, cancel, or refund the order.',
})

export type OrderV4Schema = Schema.Schema.Type<typeof OrderV4Schema>

export const OrderUpdateV4Schema = Schema.Struct({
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
}).annotate({ description: 'Object schema containing information about order update request.' })

export type OrderUpdateV4Schema = Schema.Schema.Type<typeof OrderUpdateV4Schema>

export const IncrementAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(
    Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    Schema.isGreaterThanOrEqualToBigInt(1n),
  )
  .annotate({
    description:
      'The new total amount to be authorised (in minor units, e.g., cents).\n\nThis should be the **full new amount**, not the increment value.\nFor example, if the current authorised amount is `500` and you want to add 100, pass `600`.\n\n:::warning\n- Must be greater than or equal to the current authorised amount (incrementing with same amount allowed to extend capture deadline for Mastercard)\n- The sum of all increment amounts cannot exceed 5x the initial authorised amount (e.g., initial amount £100 allows up to £500 in total increments)\n:::',
    jsonSchemaExamples: [600],
  })

export type IncrementAmountSchema = Schema.Schema.Type<typeof IncrementAmountSchema>

export const IncrementalAuthorisationRequestSchema = Schema.Struct({
  amount: IncrementAmountSchema,
  reference: Schema.optionalKey(IncrementReferenceSchema),
  line_items: Schema.optionalKey(LineItemsSchema),
}).annotate({
  description:
    'Request body for incrementing an existing payment authorisation with additional amount, reference, or line items.',
})

export type IncrementalAuthorisationRequestSchema = Schema.Schema.Type<
  typeof IncrementalAuthorisationRequestSchema
>

export const OrderCaptureAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'Specify an amount to capture, in minor currency units. The amount must not exceed the authorised amount.\n\nAn order can only be captured once. Partial capture is supported by sending an amount lower than the authorised amount. The uncaptured amount will be voided.\n\nIf you resend a capture request for an order that is already captured, no additional capture is performed. Resending with the same amount returns the current order state, while resending with a different amount returns an error.\n\nIf not provided, it defaults to the authorised amount (full capture will be executed).',
  })

export type OrderCaptureAmountSchema = Schema.Schema.Type<typeof OrderCaptureAmountSchema>

export const OrderCaptureV2Schema = Schema.Struct({
  amount: Schema.optionalKey(OrderCaptureAmountSchema),
  line_items: Schema.optionalKey(LineItemsSchema),
}).annotate({
  description:
    'Order capture request parameters.\n\nYou can optionally provide line items when capturing an order. This is useful when you need to adjust the final order details at capture time (for example, when doing partial captures with specific items, or when the final delivered items differ from the initial authorisation).\n\n:::warning\nIf you provide `line_items` when capturing, they will **overwrite** the original line items that were provided during order creation or update. Make sure to include all the items you want to be associated with the captured order.\n:::',
})

export type OrderCaptureV2Schema = Schema.Schema.Type<typeof OrderCaptureV2Schema>

export const RefundAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'The amount to be refunded, specified in the smallest currency unit (e.g., cents for USD, pence for GBP).',
    jsonSchemaExamples: [100],
  })

export type RefundAmountSchema = Schema.Schema.Type<typeof RefundAmountSchema>

export const RefundCurrencySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n**Must match the `currency` of the original order to be refunded.**\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export type RefundCurrencySchema = Schema.Schema.Type<typeof RefundCurrencySchema>

export const OrderRefundV2Schema = Schema.Struct({
  amount: RefundAmountSchema,
  currency: RefundCurrencySchema,
  merchant_order_data: Schema.optionalKey(
    Schema.Struct({ reference: Schema.optionalKey(MerchantOrderExternalReferenceSchema) }).annotate(
      {
        description:
          "Object for providing additional information stored in the merchant's order management system.",
      },
    ),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional, user-facing description for the refund. This may be displayed to the customer.',
      jsonSchemaExamples: ['Refund for returned item.'],
    }),
  ),
}).annotate({ description: 'The request body for creating a refund order.' })

export type OrderRefundV2Schema = Schema.Schema.Type<typeof OrderRefundV2Schema>

export const RevolutPayAccountLegacySchema = Schema.Struct({
  type: Schema.Literals(['card', 'revolut_pay']).annotate({
    description: 'The type of payment method used to pay for the order.',
  }),
  subtype: Schema.Literals(['revolut_account', 'card']).annotate({
    description:
      'Indicates whether the customer used their card or Revolut account via Revolut Pay.',
  }),
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
}).annotate({
  description:
    'Revolut Pay account payment method details, used when the customer paid via their Revolut account.',
})

export type RevolutPayAccountLegacySchema = Schema.Schema.Type<typeof RevolutPayAccountLegacySchema>

export const RevolutPayCardLegacySchema = Schema.Struct({
  type: Schema.Literals(['card', 'revolut_pay']).annotate({
    description: 'The type of payment method used to pay for the order.',
  }),
  subtype: Schema.Literals(['revolut_account', 'card']).annotate({
    description:
      'Indicates whether the customer used their card or Revolut account via Revolut Pay.',
  }),
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
  brand: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the card.' })),
  last_four: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last four digits of the card number.' }),
  ),
}).annotate({
  description:
    'Revolut Pay card payment method details, used when the customer paid via a card through Revolut Pay.',
})

export type RevolutPayCardLegacySchema = Schema.Schema.Type<typeof RevolutPayCardLegacySchema>

export const RevolutPaySchema = Schema.Union([
  (() => {
    const M0 = RevolutPayAccountLegacySchema
    const M1 = Schema.Struct({ subtype: Schema.Literal('revolut_pay_account') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = RevolutPayCardLegacySchema
    const M1 = Schema.Struct({ subtype: Schema.Literal('revolut_pay_card') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'Revolut Pay payment method details, discriminated by subtype into account or card variants.',
})

export type RevolutPaySchema = Schema.Schema.Type<typeof RevolutPaySchema>

export const CardForPaymentDetailsSchema = Schema.Struct({
  type: Schema.Literals(['card', 'revolut_pay']).annotate({
    description: 'The type of payment method used to pay for the order.',
  }),
  brand: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the card.' })),
  last_four: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last four digits of the card number.' }),
  ),
  id: Schema.optionalKey(SavedPaymentMethodIdSchema),
}).annotate({
  description: 'Card payment method details returned in the payment retrieval response.',
})

export type CardForPaymentDetailsSchema = Schema.Schema.Type<typeof CardForPaymentDetailsSchema>

export const PaymentRetrievalSchema = Schema.Struct({
  id: PaymentIdSchema,
  order_id: OrderIdSchema,
  payment_method: Schema.Union([
    (() => {
      const M0 = RevolutPaySchema
      const M1 = Schema.Struct({ type: Schema.Literal('revolut_pay') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = CardForPaymentDetailsSchema
      const M1 = Schema.Struct({ type: Schema.Literal('card') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = SepaDirectDebitSchema
      const M1 = Schema.Struct({ type: Schema.Literal('sepa_direct_debit') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ]).annotate({ description: 'The payment method used to pay for the order.' }),
  token: Schema.optionalKey(PaymentTokenSchema),
  amount: Schema.optionalKey(PaymentAmountSchema),
  currency: Schema.optionalKey(CurrencySchema),
  state: Schema.optionalKey(PaymentStateV2Schema),
  decline_reason: Schema.optionalKey(DeclineReasonV2Schema),
  authentication_challenge: Schema.optionalKey(AuthenticationChallengeSchema),
}).annotate({
  description:
    'A payment object retrieved from the API, including its method, amount, state, and optional authentication challenge.',
})

export type PaymentRetrievalSchema = Schema.Schema.Type<typeof PaymentRetrievalSchema>

export const BrowserEnvironmentSchema = Schema.Struct({
  type: Schema.Literal('browser').annotate({
    description: 'Type of environment where the payment was made.',
    jsonSchemaExamples: ['browser'],
  }),
  time_zone_utc_offset: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Defines the offset to UTC in minutes.',
    jsonSchemaExamples: [180],
  }),
  color_depth: Schema.Number.check(Schema.isInt()).annotate({
    description: "The browser's available colour depth.",
    jsonSchemaExamples: [32],
  }),
  screen_width: Schema.Number.check(Schema.isInt()).annotate({
    description: "The browser's screen width in pixels.",
    jsonSchemaExamples: [1920],
  }),
  screen_height: Schema.Number.check(Schema.isInt()).annotate({
    description: "The browser's screen height in pixels.",
    jsonSchemaExamples: [1080],
  }),
  java_enabled: Schema.Boolean.annotate({
    description: 'Indicates if the browser has Java enabled.',
    jsonSchemaExamples: [false],
  }),
  challenge_window_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the width of the pop-up window where the authentication challenge appears.',
      jsonSchemaExamples: [640],
    }),
  ),
  browser_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the page where the payment was initiated.',
      jsonSchemaExamples: ['https://business.revolut.com'],
    }),
  ),
}).annotate({ description: 'Browser environment' })

export type BrowserEnvironmentSchema = Schema.Schema.Type<typeof BrowserEnvironmentSchema>

export const EnvironmentSchema = Schema.Union([
  (() => {
    const M0 = BrowserEnvironmentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('browser') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'Environment object, indicating in which environment the payment was made.\n\n:::warning\nOnly required if `initiator: customer`.\n:::\n\n:::note\nOnly `browser` is available at the moment.\n:::',
})

export type EnvironmentSchema = Schema.Schema.Type<typeof EnvironmentSchema>

export const SavedPaymentMethodSchema = Schema.Struct({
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
}).annotate({
  description:
    'A saved payment method used to pay for an order, including type, ID, initiator, and environment.',
})

export type SavedPaymentMethodSchema = Schema.Schema.Type<typeof SavedPaymentMethodSchema>

export const NextPageTokenSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'Token for retrieving the next page of results. Use this token as the value of the `page_token` query parameter in your next request to retrieve the next page.\n\nIf not present, there are no more results to retrieve.',
})

export type NextPageTokenSchema = Schema.Schema.Type<typeof NextPageTokenSchema>

export const CustomerSimplifiedSchema = Schema.Struct({
  id: CustomerIdSchema,
  full_name: Schema.optionalKey(FullNameSchema),
  email: EmailSchema,
  phone: Schema.optionalKey(PhoneSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the customer was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the customer was last updated.' }),
}).annotate({ description: 'A customer object.' })

export type CustomerSimplifiedSchema = Schema.Schema.Type<typeof CustomerSimplifiedSchema>

export const CustomersSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(NextPageTokenSchema),
  customers: Schema.Array(CustomerSimplifiedSchema).annotate({ description: 'List of customers.' }),
}).annotate({ description: 'A paginated list of customers.' })

export type CustomersSchema = Schema.Schema.Type<typeof CustomersSchema>

export const CustomerCreationV2Schema = Schema.Struct({
  full_name: Schema.optionalKey(FullNameSchema),
  email: EmailSchema,
  phone: Schema.optionalKey(PhoneSchema),
  date_of_birth: Schema.optionalKey(DateOfBirthSchema),
}).annotate({ description: 'The request body for creating a customer.' })

export type CustomerCreationV2Schema = Schema.Schema.Type<typeof CustomerCreationV2Schema>

export const CustomerCreatedSchema = Schema.Struct({
  id: CustomerIdSchema,
  full_name: Schema.optionalKey(FullNameSchema),
  email: EmailSchema,
  phone: Schema.optionalKey(PhoneSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the customer was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the customer was last updated.' }),
}).annotate({ description: 'A customer object.' })

export type CustomerCreatedSchema = Schema.Schema.Type<typeof CustomerCreatedSchema>

export const PaymentMethodIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for the payment method.',
})

export type PaymentMethodIdSchema = Schema.Schema.Type<typeof PaymentMethodIdSchema>

export const PaymentMethodTypeV2Schema = Schema.Literals([
  'card',
  'revolut_pay',
  'sepa_direct_debit',
]).annotate({ description: 'The type of the payment method.' })

export type PaymentMethodTypeV2Schema = Schema.Schema.Type<typeof PaymentMethodTypeV2Schema>

export const SavedForSchema = Schema.Literals(['customer', 'merchant']).annotate({
  description:
    'Indicates in which case this saved payment method can be used for payments.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | This payment method can be used only when the customer is on the checkout page. |\n| `merchant` | This payment method can be used without the customer being on the checkout page, and the merchant can initiate transactions, for example, to take payments for recurring transactions. |',
})

export type SavedForSchema = Schema.Schema.Type<typeof SavedForSchema>

export const PaymentMethodCreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'The date and time the payment method was added.' })

export type PaymentMethodCreatedAtSchema = Schema.Schema.Type<typeof PaymentMethodCreatedAtSchema>

export const CardBinSchema = Schema.String.annotate({
  description:
    'The BIN (Bank Identification Number) of the payment card, typically the first 6-8 digits.',
})

export type CardBinSchema = Schema.Schema.Type<typeof CardBinSchema>

export const CardLastFourSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 4, { expected: 'a string of 4 characters' }),
).annotate({ description: 'The last four digits of the payment card number.' })

export type CardLastFourSchema = Schema.Schema.Type<typeof CardLastFourSchema>

export const CardExpiryMonthSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The expiry month of the payment card.',
})

export type CardExpiryMonthSchema = Schema.Schema.Type<typeof CardExpiryMonthSchema>

export const CardExpiryYearSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The expiry year of the payment card.',
})

export type CardExpiryYearSchema = Schema.Schema.Type<typeof CardExpiryYearSchema>

export const CardholderNameSchema = Schema.String.annotate({
  description: 'The name of the cardholder as it appears on the card.',
})

export type CardholderNameSchema = Schema.Schema.Type<typeof CardholderNameSchema>

export const CardBrandV2Schema = Schema.Literals([
  'visa',
  'mastercard',
  'american_express',
]).annotate({ description: 'The brand of the payment card.' })

export type CardBrandV2Schema = Schema.Schema.Type<typeof CardBrandV2Schema>

export const CardFundingV2Schema = Schema.Literals(['debit', 'credit', 'prepaid']).annotate({
  description: 'The funding type of the payment card.',
})

export type CardFundingV2Schema = Schema.Schema.Type<typeof CardFundingV2Schema>

export const CardIssuerSchema = Schema.String.annotate({
  description: 'The name of the card-issuing bank or institution.',
})

export type CardIssuerSchema = Schema.Schema.Type<typeof CardIssuerSchema>

export const CardIssuerCountrySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'The ISO 3166-1 alpha-2 country code of the country where the payment card was issued.',
})

export type CardIssuerCountrySchema = Schema.Schema.Type<typeof CardIssuerCountrySchema>

export const BillingAddressSchema = Schema.Struct({
  street_line_1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Primary address line.' }),
  ),
  street_line_2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Secondary address line, such as floor and apartment number.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'State or province of the address.' }),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'City of the address.' }),
  ),
  country_code: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({ description: 'ISO 2-letter country code.' }),
  postcode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Postal code of the address.' }),
}).annotate({ description: 'The billing address associated with the payment method.' })

export type BillingAddressSchema = Schema.Schema.Type<typeof BillingAddressSchema>

export const CardV2Schema = Schema.Struct({
  id: PaymentMethodIdSchema,
  type: PaymentMethodTypeV2Schema,
  saved_for: Schema.optionalKey(SavedForSchema),
  created_at: PaymentMethodCreatedAtSchema,
  bin: Schema.optionalKey(CardBinSchema),
  last_four: Schema.optionalKey(CardLastFourSchema),
  expiry_month: Schema.optionalKey(CardExpiryMonthSchema),
  expiry_year: Schema.optionalKey(CardExpiryYearSchema),
  cardholder_name: Schema.optionalKey(CardholderNameSchema),
  brand: Schema.optionalKey(CardBrandV2Schema),
  funding: Schema.optionalKey(CardFundingV2Schema),
  issuer: Schema.optionalKey(CardIssuerSchema),
  issuer_country: Schema.optionalKey(CardIssuerCountrySchema),
  billing_address: Schema.optionalKey(BillingAddressSchema),
  terminal_hardware_id: Schema.optionalKey(TerminalHardwareIdSchema),
}).annotate({
  description:
    'A saved card payment method.\n\n:::note\nThe `checks` object (3DS, CVV, address verification) is not included as it is specific to the transactional payment context.\n:::',
})

export type CardV2Schema = Schema.Schema.Type<typeof CardV2Schema>

export const RevolutPayV2Schema = Schema.Struct({
  id: PaymentMethodIdSchema,
  type: PaymentMethodTypeV2Schema,
  saved_for: Schema.optionalKey(SavedForSchema),
  created_at: PaymentMethodCreatedAtSchema,
}).annotate({
  description:
    'A saved Revolut Pay payment method on a customer profile.\n\nBoth Revolut Pay card-backed and account-to-account (A2A) variants are\nrepresented by this single type at the saved payment method level.\nNo underlying card details are exposed here; use the order-level\n`payments[].payment_method` object (types `revolut_pay_card` /\n`revolut_pay_account`) for per-transaction details.',
})

export type RevolutPayV2Schema = Schema.Schema.Type<typeof RevolutPayV2Schema>

export const SepaDirectDebitV2Schema = Schema.Struct({
  id: PaymentMethodIdSchema,
  type: PaymentMethodTypeV2Schema,
  saved_for: Schema.optionalKey(SavedForSchema),
  debtor_iban_last_four: Schema.optionalKey(SepaDirectDebitDebtorIbanLastFourSchema),
  debtor_name: Schema.optionalKey(SepaDirectDebitDebtorNameSchema),
  mandate_reference: Schema.optionalKey(SepaDirectDebitMandateReferenceSchema),
  billing_address: Schema.optionalKey(BillingAddressSchema),
  created_at: PaymentMethodCreatedAtSchema,
}).annotate({
  description:
    'A saved SEPA Direct Debit payment method on a customer profile.\n\n:::info\nFor more information, see: [SEPA Direct Debit server-to-server integration](https://developer.revolut.com/docs/guides/merchant/accept-payments/payment-methods/sepa-direct-debit/server-to-server)\n:::',
})

export type SepaDirectDebitV2Schema = Schema.Schema.Type<typeof SepaDirectDebitV2Schema>

export const PaymentMethodV4Schema = Schema.Union([
  (() => {
    const M0 = CardV2Schema
    const M1 = Schema.Struct({ type: Schema.Literal('card') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = RevolutPayV2Schema
    const M1 = Schema.Struct({ type: Schema.Literal('revolut_pay') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = SepaDirectDebitV2Schema
    const M1 = Schema.Struct({ type: Schema.Literal('sepa_direct_debit') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'A saved payment method on a customer profile.\n\nUse the `type` field to determine the specific payment method variant.\n\n:::note\nThis schema represents a stored credential available for future charges and supports three types: `card`, `revolut_pay`, and `sepa_direct_debit`.\n\nIt differs from the `payment_method` object on a Payment, which is a transactional snapshot of how a specific charge was executed and includes additional detail such as wallet wrappers (`apple_pay`, `google_pay`) and Revolut Pay funding source (`revolut_pay_card` vs `revolut_pay_account`).\n:::',
})

export type PaymentMethodV4Schema = Schema.Schema.Type<typeof PaymentMethodV4Schema>

export const CustomerV3Schema = Schema.Struct({
  id: CustomerIdSchema,
  full_name: Schema.optionalKey(FullNameSchema),
  email: EmailSchema,
  phone: Schema.optionalKey(PhoneSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the customer was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the customer was last updated.' }),
  payment_methods: Schema.Array(PaymentMethodV4Schema).annotate({
    description:
      'Saved payment methods associated with this customer. Each entry represents a\npayment method authorised for future charges. Two types are supported: `card`\n(with full card details) and `revolut_pay` (covers both card-backed and\naccount-to-account Revolut Pay variants). Use the `type` field on each item\nto identify the variant.',
  }),
}).annotate({ description: 'A customer object.' })

export type CustomerV3Schema = Schema.Schema.Type<typeof CustomerV3Schema>

export const CustomerUpdateV2Schema = Schema.Struct({
  full_name: Schema.optionalKey(FullNameSchema),
  email: Schema.optionalKey(EmailSchema),
  phone: Schema.optionalKey(PhoneSchema),
  date_of_birth: Schema.optionalKey(DateOfBirthSchema),
}).annotate({
  description:
    'The request body for updating a customer.\n\nAll fields are optional. Only the fields provided in the request will be updated.\n\n:::note\n`business_name` is not supported in this version of the API.\n:::',
})

export type CustomerUpdateV2Schema = Schema.Schema.Type<typeof CustomerUpdateV2Schema>

export const CustomerPaymentMethodsV2Schema = Schema.Struct({
  payment_methods: Schema.Array(PaymentMethodV4Schema).annotate({
    description:
      'Saved payment methods associated with this customer. Each entry represents a\npayment method authorised for future charges. Two types are supported: `card`\n(with full card details) and `revolut_pay` (covers both card-backed and\naccount-to-account Revolut Pay variants). Use the `type` field on each item\nto identify the variant.',
  }),
}).annotate({ description: 'A list of saved payment methods associated with a customer.' })

export type CustomerPaymentMethodsV2Schema = Schema.Schema.Type<
  typeof CustomerPaymentMethodsV2Schema
>

export const PaymentMethodUpdateSchema = Schema.Struct({
  saved_for: Schema.optionalKey(
    Schema.Literal('customer').annotate({
      description:
        'Update the value of `saved_for` from `merchant` to `customer`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT). It can only be used when the customer is present on the checkout page.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | Restrict this payment method to customer-initiated transactions only. |',
    }),
  ),
}).annotate({ description: 'Fields to update on a saved payment method.' })

export type PaymentMethodUpdateSchema = Schema.Schema.Type<typeof PaymentMethodUpdateSchema>

export const DisputePaymentIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the original payment that was disputed.',
})

export type DisputePaymentIdSchema = Schema.Schema.Type<typeof DisputePaymentIdSchema>

export const DisputePaymentOrderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the order linked to the original disputed payment.',
})

export type DisputePaymentOrderIdSchema = Schema.Schema.Type<typeof DisputePaymentOrderIdSchema>

export const DisputePaymentCreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the original disputed payment was created.',
})

export type DisputePaymentCreatedAtSchema = Schema.Schema.Type<typeof DisputePaymentCreatedAtSchema>

export const DisputePaymentArnSchema = Schema.String.annotate({
  description:
    'Acquirer Reference Number (ARN) of the original payment.\n\n:::note\nOnly returned for payments made by a card.\n:::',
})

export type DisputePaymentArnSchema = Schema.Schema.Type<typeof DisputePaymentArnSchema>

export const DisputePaymentAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'Amount of the original payment expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
  })

export type DisputePaymentAmountSchema = Schema.Schema.Type<typeof DisputePaymentAmountSchema>

export const DisputePaymentMethodTypeSchema = Schema.Literals([
  'apple_pay',
  'apple_tap_to_pay',
  'card',
  'google_pay',
  'revolut_pay_account',
  'revolut_pay_card',
  'sepa_direct_debit',
]).annotate({
  description:
    'Type of the payment method used for the original payment.\n\nAvailable values:\n\n| Payment method `type` | Description |\n| --------------------- | ----------- |\n| `apple_pay` | The customer paid the order using Apple Pay. |\n| `apple_tap_to_pay` | The customer paid the order using Apple Tap to Pay. |\n| `card` | The customer paid the order using their credit or debit card. |\n| `google_pay` | The customer paid the order using Google Pay. |\n| `revolut_pay_card` | The customer paid the order via Revolut Pay using their credit or debit card. |\n| `revolut_pay_account` | The customer paid the order via Revolut Pay using their Revolut account. |\n| `sepa_direct_debit` | The customer paid the order via SEPA Direct Debit. |',
})

export type DisputePaymentMethodTypeSchema = Schema.Schema.Type<
  typeof DisputePaymentMethodTypeSchema
>

export const DisputePaymentMethodApplePaySchema = Schema.Struct({
  type: DisputePaymentMethodTypeSchema,
  card_brand: Schema.optionalKey(CardBrandV2Schema),
  card_last_four: Schema.optionalKey(CardLastFourSchema),
}).annotate({ description: 'Object containing details of a card used via Apple Pay.' })

export type DisputePaymentMethodApplePaySchema = Schema.Schema.Type<
  typeof DisputePaymentMethodApplePaySchema
>

export const DisputePaymentMethodAppleTapToPaySchema = Schema.Struct({
  type: DisputePaymentMethodTypeSchema,
}).annotate({ description: 'Object containing details of a payment made via Apple Tap to Pay.' })

export type DisputePaymentMethodAppleTapToPaySchema = Schema.Schema.Type<
  typeof DisputePaymentMethodAppleTapToPaySchema
>

export const DisputePaymentMethodCardSchema = Schema.Struct({
  type: DisputePaymentMethodTypeSchema,
  card_brand: Schema.optionalKey(CardBrandV2Schema),
  card_last_four: Schema.optionalKey(CardLastFourSchema),
}).annotate({ description: 'Object containing details of the card used for the payment.' })

export type DisputePaymentMethodCardSchema = Schema.Schema.Type<
  typeof DisputePaymentMethodCardSchema
>

export const DisputePaymentMethodGooglePaySchema = Schema.Struct({
  type: DisputePaymentMethodTypeSchema,
  card_brand: Schema.optionalKey(CardBrandV2Schema),
  card_last_four: Schema.optionalKey(CardLastFourSchema),
}).annotate({ description: 'Object containing details of a card used via Google Pay.' })

export type DisputePaymentMethodGooglePaySchema = Schema.Schema.Type<
  typeof DisputePaymentMethodGooglePaySchema
>

export const DisputePaymentMethodRevolutPayAccountSchema = Schema.Struct({
  type: DisputePaymentMethodTypeSchema,
}).annotate({ description: 'Object containing details of a payment made via Revolut Pay account.' })

export type DisputePaymentMethodRevolutPayAccountSchema = Schema.Schema.Type<
  typeof DisputePaymentMethodRevolutPayAccountSchema
>

export const DisputePaymentMethodRevolutPayCardSchema = Schema.Struct({
  type: DisputePaymentMethodTypeSchema,
  card_brand: Schema.optionalKey(CardBrandV2Schema),
  card_last_four: Schema.optionalKey(CardLastFourSchema),
}).annotate({ description: 'Object containing details of a card used via Revolut Pay.' })

export type DisputePaymentMethodRevolutPayCardSchema = Schema.Schema.Type<
  typeof DisputePaymentMethodRevolutPayCardSchema
>

export const DisputePaymentMethodSepaDirectDebitSchema = Schema.Struct({
  type: DisputePaymentMethodTypeSchema,
  debtor_iban_last_four: Schema.optionalKey(SepaDirectDebitDebtorIbanLastFourSchema),
  debtor_name: Schema.optionalKey(SepaDirectDebitDebtorNameSchema),
  mandate_reference: Schema.optionalKey(SepaDirectDebitMandateReferenceSchema),
}).annotate({ description: 'Object containing details of a SEPA Direct Debit payment.' })

export type DisputePaymentMethodSepaDirectDebitSchema = Schema.Schema.Type<
  typeof DisputePaymentMethodSepaDirectDebitSchema
>

export const DisputePaymentMethodSchema = Schema.Union([
  (() => {
    const M0 = DisputePaymentMethodApplePaySchema
    const M1 = Schema.Struct({ type: Schema.Literal('apple_pay') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = DisputePaymentMethodAppleTapToPaySchema
    const M1 = Schema.Struct({ type: Schema.Literal('apple_tap_to_pay') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = DisputePaymentMethodCardSchema
    const M1 = Schema.Struct({ type: Schema.Literal('card') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = DisputePaymentMethodGooglePaySchema
    const M1 = Schema.Struct({ type: Schema.Literal('google_pay') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = DisputePaymentMethodRevolutPayAccountSchema
    const M1 = Schema.Struct({ type: Schema.Literal('revolut_pay_account') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = DisputePaymentMethodRevolutPayCardSchema
    const M1 = Schema.Struct({ type: Schema.Literal('revolut_pay_card') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = DisputePaymentMethodSepaDirectDebitSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sepa_direct_debit') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'Payment method used for the original payment.\n\nUse the `type` field to determine the specific payment method variant.',
})

export type DisputePaymentMethodSchema = Schema.Schema.Type<typeof DisputePaymentMethodSchema>

export const DisputePaymentSchema = Schema.Struct({
  id: Schema.optionalKey(DisputePaymentIdSchema),
  order_id: Schema.optionalKey(DisputePaymentOrderIdSchema),
  created_at: Schema.optionalKey(DisputePaymentCreatedAtSchema),
  arn: Schema.optionalKey(DisputePaymentArnSchema),
  amount: Schema.optionalKey(DisputePaymentAmountSchema),
  currency: Schema.optionalKey(CurrencySchema),
  payment_method: Schema.optionalKey(DisputePaymentMethodSchema),
}).annotate({
  description: 'Object containing the details of the original payment associated with the dispute.',
})

export type DisputePaymentSchema = Schema.Schema.Type<typeof DisputePaymentSchema>

export const DisputeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the dispute.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['needs_response', 'under_review', 'won', 'lost']).annotate({
      description:
        'Represents the state of the dispute.\n\nIt indicates either the final outcome of the dispute or if further action is required.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `needs_response` | Indicates that the dispute requires a response or action from the merchant. |\n| `under_review` | Indicates that the dispute is currently under review, and the outcome is pending. |\n| `won` | Indicates that the dispute has been resolved in favor of the merchant. |\n| `lost` | Indicates that the dispute has been resolved against the merchant. |',
    }),
  ),
  substate: Schema.optionalKey(
    Schema.Literals([
      'arbitration',
      'lost_accepted',
      'lost_arbitration',
      'lost_expired',
      'lost_pre_arbitration',
      'lost_representment',
      'new',
      'pre_arbitration',
      'representment',
      'won_arbitration',
      'won_pre_arbitration',
      'won_representment',
      'won_reversal',
    ]).annotate({
      description:
        'Provides additional granularity about the dispute state.\n\nIt details the progression of the dispute process, showing the current stage or phase.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `new` | The dispute has been recently created and is in the initial phase, awaiting further processing. |\n| `lost_expired` | The dispute has been lost due to expiration, likely because the merchant did not respond within the required timeframe. |\n| `pre_arbitration` | The dispute is in the pre-arbitration phase, where preliminary evidence is being gathered before a formal arbitration process. |\n| `won_pre_arbitration`| The merchant secured a win during the pre-arbitration phase based on the evidence provided. |\n| `lost_pre_arbitration` | The dispute was lost during the pre-arbitration phase, indicating that the preliminary review did not favor the merchant. |\n| `lost_accepted` | The loss has been accepted as final, implying that no further contestation is likely or needed. |\n| `arbitration` | The dispute has escalated to the arbitration stage, where a neutral third party is reviewing the evidence. |\n| `won_arbitration` | The merchant won the dispute during the arbitration process. |\n| `lost_arbitration` | The merchant lost the dispute during the arbitration process. |',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the dispute was created.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the dispute was last updated.',
    }),
  ),
  response_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time until when the merchant needs to respond to the dispute.\n\nThe response time by default is 15 days after the dispute is created. If no response is provided by this date, the dispute transitions to:\n  - `state: lost`\n  - `substate: lost_expired` ',
    }),
  ),
  reason_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Dispute reason code from the payment scheme, following standard formats defined by individual providers.\n\n:::info\nFor complete, official lists of dispute codes, see:  \n- **Visa**: [Visa Core Rules and Visa Product and Service Rules](https://corporate.visa.com/content/dam/VCOM/download/about-visa/visa-rules-public.pdf) \n- **Mastercard**: [Chargeback Guide - Merchant Edition](https://www.mastercard.com/content/dam/public/mastercardcom/na/global-site/documents/chargeback-guide.pdf)\n- **American Express**: [Chargeback Codes](https://www.americanexpress.com/content/dam/amex/au/en/merchant/static/chargebackcodeguide.pdf)\n:::',
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Provides a human-readable explanation for the dispute reason codes.',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Disputed amount expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
      }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
  payment: Schema.optionalKey(DisputePaymentSchema),
}).annotate({
  description:
    'A dispute raised against a payment, including its state, reason, amount, and associated payment details.',
})

export type DisputeSchema = Schema.Schema.Type<typeof DisputeSchema>

export const DisputesSchema = Schema.Array(DisputeSchema).annotate({
  description: 'An array containing a list of disputes.',
})

export type DisputesSchema = Schema.Schema.Type<typeof DisputesSchema>

export const DisputeEvidenceCreationSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({
    description:
      'The single evidence file to upload, sent as a multipart form part named `file`.\n\nThe part must include a `Content-Type` header specifying the media type of the file. Allowed types: `application/pdf`, `image/png`, `image/jpeg`.\n\nMaximum file size: `10MB`.',
  }),
}).annotate({ description: 'Request body for uploading a single piece of dispute evidence.' })

export type DisputeEvidenceCreationSchema = Schema.Schema.Type<typeof DisputeEvidenceCreationSchema>

export const DisputeEvidenceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the uploaded evidence.',
    jsonSchemaExamples: ['ad2ca3d0-67e9-4cea-b455-e39dd319113d'],
  }),
}).annotate({ description: 'The ID of an uploaded piece of dispute evidence.' })

export type DisputeEvidenceSchema = Schema.Schema.Type<typeof DisputeEvidenceSchema>

export const DisputeChallengeReasonSchema = Schema.Literals([
  'product_already_delivered',
  'refund_already_issued',
  'disagree_with_customers_claim',
]).annotate({
  description: 'The reason for challenging the dispute.',
  jsonSchemaExamples: ['refund_already_issued'],
})

export type DisputeChallengeReasonSchema = Schema.Schema.Type<typeof DisputeChallengeReasonSchema>

export const DisputeChallengeCommentSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
).annotate({
  description: 'Additional explanation or comment for the challenge, if needed.',
  jsonSchemaExamples: ['Refund PDF attached as evidence.'],
})

export type DisputeChallengeCommentSchema = Schema.Schema.Type<typeof DisputeChallengeCommentSchema>

export const DisputeChallengeEvidencesSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of a previously uploaded evidence file.',
  }),
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique())
  .annotate({
    description:
      'A list of IDs of previously uploaded evidence files to associate with this challenge.\n\n:::warning\nEach evidence ID can only be used for **a single challenge**. This means, that evidences already assigned to a challenge **cannot be reused** for other challenges.\n:::',
    jsonSchemaExamples: [
      ['121ac27c-b00a-44d0-9120-efeeec7c912d', '0010e98d-0653-4dbe-8a4f-70cd5e9491f2'],
    ],
  })

export type DisputeChallengeEvidencesSchema = Schema.Schema.Type<
  typeof DisputeChallengeEvidencesSchema
>

export const DisputeChallengeSchema = Schema.Struct({
  reason: DisputeChallengeReasonSchema,
  comment: Schema.optionalKey(DisputeChallengeCommentSchema),
  evidences: DisputeChallengeEvidencesSchema,
}).annotate({
  description:
    'A dispute challenge response submitted by the merchant, including reason, comment, and supporting evidence.',
})

export type DisputeChallengeSchema = Schema.Schema.Type<typeof DisputeChallengeSchema>

export const PaymentRetrievalV2Schema = Schema.Struct({
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the associated order.',
    }),
  ),
  id: PaymentIdSchema,
  state: PaymentStateV2Schema,
  decline_reason: Schema.optionalKey(DeclineReasonV2Schema),
  bank_message: Schema.optionalKey(BankMessageSchema),
  created_at: PaymentCreatedSchema,
  updated_at: PaymentUpdatedSchema,
  token: Schema.optionalKey(PaymentTokenSchema),
  amount: PaymentAmountSchema,
  authorised_amount: Schema.optionalKey(PaymentAuthorisedAmountSchema),
  currency: Schema.optionalKey(CurrencySchema),
  settled_amount: Schema.optionalKey(PaymentSettledAmountSchema),
  settled_currency: Schema.optionalKey(PaymentSettledCurrencySchema),
  payment_method: Schema.optionalKey(PaymentMethodV2Schema),
  authentication_challenge: Schema.optionalKey(AuthenticationChallengeSchema),
  billing_address: Schema.optionalKey(AddressV2Schema),
  risk_level: Schema.optionalKey(PaymentRiskLevelSchema),
  fees: Schema.optionalKey(FeesSchema),
  payer: Schema.optionalKey(PayerSchema),
}).annotate({
  description:
    'Represents a payment for an order.\n\nFor pre-authorised payments, the `authorised_amount` field tracks the currently authorised amount, which may differ from `amount` during incremental authorisation processing.',
})

export type PaymentRetrievalV2Schema = Schema.Schema.Type<typeof PaymentRetrievalV2Schema>

export const SubscriptionPlanIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for the subscription plan.',
})

export type SubscriptionPlanIdSchema = Schema.Schema.Type<typeof SubscriptionPlanIdSchema>

export const SubscriptionPlanNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'The name of the subscription plan.' })

export type SubscriptionPlanNameSchema = Schema.Schema.Type<typeof SubscriptionPlanNameSchema>

export const SubscriptionPlanTrialDurationSchema = Schema.String.check(
  Schema.isPattern(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ),
  Schema.isPattern(/^P[0-9]+D$/),
).annotate({
  description:
    'The default trial period duration for this subscription plan in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations) (e.g., "P14D" for 14 days).\n\nThis value serves as the default trial duration for all subscriptions created from this plan. Individual subscriptions can override this value at creation time.\n\n:::note\nOnly days (`D`) are allowed. Time components such as hours, minutes, or seconds are not permitted.\n:::',
  jsonSchemaExamples: ['P14D'],
})

export type SubscriptionPlanTrialDurationSchema = Schema.Schema.Type<
  typeof SubscriptionPlanTrialDurationSchema
>

export const SubscriptionPlanStateSchema = Schema.Literals(['active', 'deactivated']).annotate({
  description:
    'The state of the subscription plan.\n\n| State | Description |\n| ----- | ----------- |\n| `active` | The plan is active and can be used to create new subscriptions. |\n| `deactivated` | The plan has been deactivated and cannot be used for new subscriptions. |',
})

export type SubscriptionPlanStateSchema = Schema.Schema.Type<typeof SubscriptionPlanStateSchema>

export const SubscriptionPlanCreatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the subscription plan was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionPlanCreatedSchema = Schema.Schema.Type<typeof SubscriptionPlanCreatedSchema>

export const SubscriptionPlanUpdatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the subscription plan was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionPlanUpdatedSchema = Schema.Schema.Type<typeof SubscriptionPlanUpdatedSchema>

export const SubscriptionPlanVariationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for the subscription plan variation.',
})

export type SubscriptionPlanVariationIdSchema = Schema.Schema.Type<
  typeof SubscriptionPlanVariationIdSchema
>

export const SubscriptionPlanPhaseIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for the subscription plan phase.',
})

export type SubscriptionPlanPhaseIdSchema = Schema.Schema.Type<typeof SubscriptionPlanPhaseIdSchema>

export const SubscriptionPlanOrdinalSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description:
    'The sequential order of this phase in the subscription billing lifecycle.\n\nPhases execute in ascending order based on this value:\n- Phase with `ordinal=1` executes first\n- Phase with `ordinal=2` executes second, and so on\n\nWhen a phase completes its `cycle_count`, the subscription automatically progresses to the phase with the next `ordinal` value.\n\n**Example**: A subscription with phases ordered as `ordinal=1` (trial), `ordinal=2` (regular), `ordinal=3` (discounted) will progress through them in that sequence.',
})

export type SubscriptionPlanOrdinalSchema = Schema.Schema.Type<typeof SubscriptionPlanOrdinalSchema>

export const CycleDurationSchema = Schema.String.check(
  Schema.isPattern(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ),
).annotate({
  description:
    'The length of each billing cycle for this phase in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nThis determines how often the customer is billed during this phase. The total time spent in a phase is `cycle_duration × cycle_count`.\n\n**Common durations**:\n\n| Duration | Description |\n| -------- | ----------- |\n| `P1M` | 1 month |\n| `P1Y` | 1 year |\n| `P15D` | 15 days |\n| `P1W` | 1 week |\n| `PT2H` | 2 hours |\n\n**Example**: If `cycle_duration=P1M` and `cycle_count=12`, the customer will be billed monthly for 12 months (1 year total).',
})

export type CycleDurationSchema = Schema.Schema.Type<typeof CycleDurationSchema>

export const CycleCountSchema = Schema.NullOr(
  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
).annotate({
  description:
    'Number of billing cycles for this phase before moving to the next phase.\n\n| Value | Behavior |\n| ----- | -------- |\n| `null` or omitted | Phase continues indefinitely. The subscription remains in this phase with no automatic progression. |\n| Specific number (e.g., `1`, `3`, `12`) | After completing this many billing cycles, the subscription automatically moves to the next phase as determined by the `ordinal` field. |\n\n**Example**: If `cycle_count=3` and `cycle_duration=P1M`, the subscription will complete 3 monthly cycles then move to the phase with the next highest `ordinal` value.\n\n:::note\nIf no next phase exists in after a cycle with a specific `cycle_count`, the subscription will automatically stop when it completes its cycles.\n:::',
})

export type CycleCountSchema = Schema.Schema.Type<typeof CycleCountSchema>

export const SubscriptionAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(
    Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    Schema.isGreaterThanOrEqualToBigInt(0n),
  )
  .annotate({
    description:
      'Subscription amount in minor currency units (e.g., cents for USD, pence for GBP).\n\nFor example, `9900` in `GBP` represents £99.00.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
  })

export type SubscriptionAmountSchema = Schema.Schema.Type<typeof SubscriptionAmountSchema>

export const SubscriptionItemIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The unique identifier of the subscription item.',
})

export type SubscriptionItemIdSchema = Schema.Schema.Type<typeof SubscriptionItemIdSchema>

export const SubscriptionItemNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
).annotate({
  description: 'The name of the subscription item.',
  jsonSchemaExamples: ['Base Subscription Fee'],
})

export type SubscriptionItemNameSchema = Schema.Schema.Type<typeof SubscriptionItemNameSchema>

export const SubscriptionItemTypeSchema = Schema.Literals(['flat', 'usage']).annotate({
  description: 'The type of subscription item.',
  jsonSchemaExamples: ['flat'],
})

export type SubscriptionItemTypeSchema = Schema.Schema.Type<typeof SubscriptionItemTypeSchema>

export const SubscriptionItemPackageSizeSchema = Schema.Number.annotate({
  description:
    'The number of units grouped together as a single billable package. Used to enable pricing of items that are too inexpensive to charge individually.\n\nFor example, a `package_size` of `1000` with a unit price of 10 minor units (£0.10 in GBP) lets you sell 1000 tokens for £0.10 — effectively pricing each token at £0.0001, below the minimum chargeable amount.\n\nSet to `1` to price each unit individually.',
  jsonSchemaExamples: [1],
})

export type SubscriptionItemPackageSizeSchema = Schema.Schema.Type<
  typeof SubscriptionItemPackageSizeSchema
>

export const SubscriptionItemUnitSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description: 'The unit of measurement for the item.',
  jsonSchemaExamples: ['subscription'],
})

export type SubscriptionItemUnitSchema = Schema.Schema.Type<typeof SubscriptionItemUnitSchema>

export const SubscriptionItemQuantitySchema = Schema.Number.annotate({
  description: 'The quantity of the item.',
  jsonSchemaExamples: [1],
})

export type SubscriptionItemQuantitySchema = Schema.Schema.Type<
  typeof SubscriptionItemQuantitySchema
>

export const SubscriptionItemFlatSchema = Schema.Struct({
  id: SubscriptionItemIdSchema,
  name: SubscriptionItemNameSchema,
  type: SubscriptionItemTypeSchema,
  package_size: Schema.optionalKey(SubscriptionItemPackageSizeSchema),
  unit: SubscriptionItemUnitSchema,
  quantity: SubscriptionItemQuantitySchema,
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Amount in minor currency units (e.g., cents for USD).',
      jsonSchemaExamples: [9900],
    }),
  currency: CurrencySchema,
}).annotate({ description: 'Object structure of flat subscription item.' })

export type SubscriptionItemFlatSchema = Schema.Schema.Type<typeof SubscriptionItemFlatSchema>

export const SubscriptionItemTierSchema = Schema.Struct({
  upper_quantity_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The upper bound of the tier (exclusive). Null means unlimited.',
      jsonSchemaExamples: [100],
    }),
  ),
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        "Per-unit amount in minor currency units (e.g., cents for USD) charged for usage within this tier's threshold range.",
      jsonSchemaExamples: [500],
    }),
}).annotate({
  description:
    'A pricing tier for a subscription item, defining a per-unit amount within a quantity range.',
})

export type SubscriptionItemTierSchema = Schema.Schema.Type<typeof SubscriptionItemTierSchema>

export const SubscriptionItemCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
).annotate({
  description:
    'A merchant-defined identifier for a usage-based subscription item. You set this code on each usage item when creating a subscription plan, and supply it when reporting consumption on [Create a subscription usage endpoint](https://developer.revolut.com/docs/api/merchant#create-subscription-usage) to target the correct metered item.\n\nThis allows a subscription with multiple usage items (e.g., `api_calls` and `storage_gb`) to receive consumption reports against the right item without relying on internal IDs.\n\nThe code must be unique within a plan phase.',
  jsonSchemaExamples: ['api_calls'],
})

export type SubscriptionItemCodeSchema = Schema.Schema.Type<typeof SubscriptionItemCodeSchema>

export const UsageAggregationMethodSchema = Schema.Literals(['sum', 'latest', 'max']).annotate({
  description:
    'The method used to aggregate usage events over a billing cycle to calculate the chargeable amount.\n\n| Value | Behaviour |\n| ----- | --------- |\n| `sum` | Totals all reported usage events during the cycle. Use for cumulative metrics (e.g., API calls, data transferred). |\n| `latest` | Uses the most recently reported value at the end of the cycle. If no usage is reported in a cycle, `0` is used — values do not carry over from previous cycles. Use for gauge-style metrics (e.g., active seats). |\n| `max` | Uses the peak value reported during the cycle. Use for capacity-based billing (e.g., max concurrent connections). |',
  jsonSchemaExamples: ['sum'],
})

export type UsageAggregationMethodSchema = Schema.Schema.Type<typeof UsageAggregationMethodSchema>

export const SubscriptionItemUsageSchema = Schema.Struct({
  id: SubscriptionItemIdSchema,
  name: SubscriptionItemNameSchema,
  type: SubscriptionItemTypeSchema,
  package_size: Schema.optionalKey(SubscriptionItemPackageSizeSchema),
  unit: SubscriptionItemUnitSchema,
  amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Flat amount per unit in minor currency units. Mutually exclusive with `tiers`.',
        jsonSchemaExamples: [10],
      }),
  ),
  currency: CurrencySchema,
  tiers: Schema.optionalKey(
    Schema.Array(SubscriptionItemTierSchema).annotate({
      description: 'Graduated pricing tiers. Mutually exclusive with `amount`.',
    }),
  ),
  code: SubscriptionItemCodeSchema,
  usage_aggregation_method: UsageAggregationMethodSchema,
}).annotate({ description: 'Object structure of usage subscription item.' })

export type SubscriptionItemUsageSchema = Schema.Schema.Type<typeof SubscriptionItemUsageSchema>

export const SubscriptionItemSchema = Schema.Union([
  (() => {
    const M0 = SubscriptionItemFlatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('flat') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = SubscriptionItemUsageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('usage') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'A subscription item that defines a billing line within a plan phase. Can be either a fixed-fee (flat) item or a metered (usage) item.',
})

export type SubscriptionItemSchema = Schema.Schema.Type<typeof SubscriptionItemSchema>

export const SubscriptionItemsSchema = Schema.Array(SubscriptionItemSchema).annotate({
  description: 'A list of subscription items for this phase.',
})

export type SubscriptionItemsSchema = Schema.Schema.Type<typeof SubscriptionItemsSchema>

export const SubscriptionPlanPhaseSchema = Schema.Struct({
  id: SubscriptionPlanPhaseIdSchema,
  ordinal: SubscriptionPlanOrdinalSchema,
  cycle_duration: CycleDurationSchema,
  cycle_count: Schema.optionalKey(CycleCountSchema),
  amount: Schema.optionalKey(SubscriptionAmountSchema),
  currency: Schema.optionalKey(CurrencySchema),
  subscription_items: Schema.optionalKey(SubscriptionItemsSchema),
}).annotate({
  description:
    'A billing phase within a subscription plan variation, including its cycle duration, amount, and subscription items.',
})

export type SubscriptionPlanPhaseSchema = Schema.Schema.Type<typeof SubscriptionPlanPhaseSchema>

export const SubscriptionPlanVariationSchema = Schema.Struct({
  id: SubscriptionPlanVariationIdSchema,
  phases: Schema.Array(SubscriptionPlanPhaseSchema).annotate({
    description: 'List of billing phases for this variation.',
  }),
}).annotate({ description: 'A subscription plan variation, including its ID and billing phases.' })

export type SubscriptionPlanVariationSchema = Schema.Schema.Type<
  typeof SubscriptionPlanVariationSchema
>

export const SubscriptionPlanSchema = Schema.Struct({
  id: SubscriptionPlanIdSchema,
  name: SubscriptionPlanNameSchema,
  trial_duration: Schema.optionalKey(SubscriptionPlanTrialDurationSchema),
  state: SubscriptionPlanStateSchema,
  created_at: SubscriptionPlanCreatedSchema,
  updated_at: SubscriptionPlanUpdatedSchema,
  variations: Schema.Array(SubscriptionPlanVariationSchema).annotate({
    description: 'List of subscription plan variations.',
  }),
}).annotate({
  description: 'A subscription plan, including its name, state, and pricing variations.',
})

export type SubscriptionPlanSchema = Schema.Schema.Type<typeof SubscriptionPlanSchema>

export const SubscriptionPlansSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Token for retrieving the next page of results.\n\nIf not present, there are no more results to retrieve.',
    }),
  ),
  subscription_plans: Schema.Array(SubscriptionPlanSchema).annotate({
    description: 'List of subscription plans.',
  }),
}).annotate({ description: 'A paginated list of subscription plans.' })

export type SubscriptionPlansSchema = Schema.Schema.Type<typeof SubscriptionPlansSchema>

export const SubscriptionItemFlatCreationSchema = Schema.Struct({
  name: SubscriptionItemNameSchema,
  type: SubscriptionItemTypeSchema,
  package_size: Schema.optionalKey(SubscriptionItemPackageSizeSchema),
  unit: SubscriptionItemUnitSchema,
  quantity: SubscriptionItemQuantitySchema,
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Amount in minor currency units (e.g., cents for USD).',
      jsonSchemaExamples: [9900],
    }),
  currency: CurrencySchema,
}).annotate({ description: 'Object structure of flat subscription item.' })

export type SubscriptionItemFlatCreationSchema = Schema.Schema.Type<
  typeof SubscriptionItemFlatCreationSchema
>

export const SubscriptionItemUsageCreationSchema = Schema.Struct({
  name: SubscriptionItemNameSchema,
  type: SubscriptionItemTypeSchema,
  package_size: Schema.optionalKey(SubscriptionItemPackageSizeSchema),
  unit: SubscriptionItemUnitSchema,
  amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Flat amount per unit in minor currency units. Mutually exclusive with `tiers`.',
        jsonSchemaExamples: [10],
      }),
  ),
  currency: CurrencySchema,
  tiers: Schema.optionalKey(
    Schema.Array(SubscriptionItemTierSchema).annotate({
      description: 'Graduated pricing tiers. Mutually exclusive with `amount`.',
    }),
  ),
  code: SubscriptionItemCodeSchema,
  usage_aggregation_method: UsageAggregationMethodSchema,
}).annotate({ description: 'Object structure for usage subscription item.' })

export type SubscriptionItemUsageCreationSchema = Schema.Schema.Type<
  typeof SubscriptionItemUsageCreationSchema
>

export const SubscriptionItemCreationSchema = Schema.Union([
  (() => {
    const M0 = SubscriptionItemFlatCreationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('flat') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = SubscriptionItemUsageCreationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('usage') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'A subscription item for a plan phase. Can be either a fixed-fee (flat) item or a metered (usage) item.',
})

export type SubscriptionItemCreationSchema = Schema.Schema.Type<
  typeof SubscriptionItemCreationSchema
>

export const SubscriptionItemsCreationSchema = Schema.Array(
  SubscriptionItemCreationSchema,
).annotate({ description: 'A list of subscription items for this phase.' })

export type SubscriptionItemsCreationSchema = Schema.Schema.Type<
  typeof SubscriptionItemsCreationSchema
>

export const SubscriptionPlanPhaseCreationSchema = Schema.Struct({
  ordinal: SubscriptionPlanOrdinalSchema,
  cycle_duration: CycleDurationSchema,
  cycle_count: Schema.optionalKey(CycleCountSchema),
  amount: SubscriptionAmountSchema,
  currency: CurrencySchema,
  subscription_items: Schema.optionalKey(SubscriptionItemsCreationSchema),
}).annotate({
  description:
    'Request body for creating a billing phase within a subscription plan variation, including cycle duration, amount, and subscription items.',
})

export type SubscriptionPlanPhaseCreationSchema = Schema.Schema.Type<
  typeof SubscriptionPlanPhaseCreationSchema
>

export const SubscriptionPlanVariationCreationSchema = Schema.Struct({
  phases: Schema.Array(SubscriptionPlanPhaseCreationSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of billing phases for this variation.' }),
}).annotate({
  description:
    'Request body for creating a subscription plan variation, including its billing phases.',
})

export type SubscriptionPlanVariationCreationSchema = Schema.Schema.Type<
  typeof SubscriptionPlanVariationCreationSchema
>

export const SubscriptionPlanCreationSchema = Schema.Struct({
  name: SubscriptionPlanNameSchema,
  trial_duration: Schema.optionalKey(SubscriptionPlanTrialDurationSchema),
  variations: Schema.Array(SubscriptionPlanVariationCreationSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'List of subscription plan variations (e.g., monthly, yearly pricing options).',
    }),
}).annotate({
  description:
    'Request body for creating a subscription plan, including its name and pricing variations.',
})

export type SubscriptionPlanCreationSchema = Schema.Schema.Type<
  typeof SubscriptionPlanCreationSchema
>

export const SubscriptionExternalReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({
  description:
    "Optional external reference for the subscription.\n\nUse this field to store your own system's identifier for easy tracking and correlation.",
})

export type SubscriptionExternalReferenceSchema = Schema.Schema.Type<
  typeof SubscriptionExternalReferenceSchema
>

export const SubscriptionStateSchema = Schema.Literals([
  'pending',
  'active',
  'overdue',
  'paused',
  'cancelled',
  'finished',
]).annotate({
  description:
    'The state of the subscription.\n\n| State | Description |\n| ----- | ----------- |\n| `pending` | The subscription has been created but is not yet active. This typically occurs when awaiting the first payment or setup completion. |\n| `active` | The subscription is currently active and billing cycles are processing normally. |\n| `overdue` | The subscription has a failed payment and is awaiting resolution. |\n| `paused` | The subscription has been temporarily paused and no billing will occur. |\n| `cancelled` | The subscription has been cancelled and will not renew. |\n| `finished` | The subscription has completed all billing cycles (for limited-duration subscriptions). |',
})

export type SubscriptionStateSchema = Schema.Schema.Type<typeof SubscriptionStateSchema>

export const SubscriptionPaymentMethodTypeSchema = Schema.Literals([
  'automatic',
  'manual',
]).annotate({
  description:
    "The type of payment method used for the subscription.\n\n| Type | Description |\n| ---- | ----------- |\n| `automatic` | Payments are automatically charged to the customer's saved payment method. |\n| `manual` | Payments require manual processing by the customer. |",
})

export type SubscriptionPaymentMethodTypeSchema = Schema.Schema.Type<
  typeof SubscriptionPaymentMethodTypeSchema
>

export const SubscriptionCreatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the subscription was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionCreatedSchema = Schema.Schema.Type<typeof SubscriptionCreatedSchema>

export const SubscriptionUpdatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the subscription was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionUpdatedSchema = Schema.Schema.Type<typeof SubscriptionUpdatedSchema>

export const SubscriptionStartDateSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
).annotate({
  description:
    'The date and time the subscription started in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nThis field is `null` until the subscription becomes active.',
})

export type SubscriptionStartDateSchema = Schema.Schema.Type<typeof SubscriptionStartDateSchema>

export const SubscriptionCycleIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for the subscription cycle.',
})

export type SubscriptionCycleIdSchema = Schema.Schema.Type<typeof SubscriptionCycleIdSchema>

export const SubscriptionTrialDurationSchema = Schema.String.check(
  Schema.isPattern(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ),
  Schema.isPattern(/^P[0-9]+D$/),
).annotate({
  description:
    'The trial period duration for this subscription in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations) (e.g., "P14D" for 14 days).\n\n### Override plan defaults\n\nSubscription plans can define a default trial duration. When creating a subscription, you can use this field to override the plan\'s default trial period:\n\n| Field value | Behaviour | Example |\n| ----------- | -------- | ------- |\n| **Not provided** | Uses the trial duration defined in the plan (if any) | Plan has `"P7D"` → subscription gets 7-day trial |\n| **Different value** | Overrides the plan\'s default trial duration | Plan has `"P7D"` → set to `"P30D"` for promotional offer, or `"P3D"` to reduce |\n| **`"P0D"`** | Explicitly skips the trial period | Plan has `"P7D"` → set to `"P0D"` to skip trial entirely |\n\n:::note\nOnly days (`D`) are allowed. Time components such as hours, minutes, or seconds are not permitted.\n:::',
  jsonSchemaExamples: ['P14D'],
})

export type SubscriptionTrialDurationSchema = Schema.Schema.Type<
  typeof SubscriptionTrialDurationSchema
>

export const SubscriptionTrialEndDateSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
).annotate({
  description:
    "The date and time when the subscription's trial period ends in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nThis value is automatically calculated by the system as: `start_date` + `trial_duration`\n\nThe `trial_duration` used in the calculation comes from either:\n- The subscription's custom `trial_duration` (if provided at creation time), or\n- The plan's default `trial_duration` (if no override was specified)\n\nThis field is `null` when the subscription has no trial period (e.g., when `trial_duration` is not set or is `\"P0D\"`).",
  jsonSchemaExamples: ['2025-06-19T21:00:00.036001Z'],
})

export type SubscriptionTrialEndDateSchema = Schema.Schema.Type<
  typeof SubscriptionTrialEndDateSchema
>

export const SetupOrderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    "The ID of the order created for handling the setup payment for the subscription.\n\nUse the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint with this ID to get order details, including the `checkout_url` for redirecting customers to the Hosted Payment Page or the `token` for widget integration.\n\n:::note\nThe order is created in parallel to the subscription and is used to collect the initial payment and save the customer's payment method for future billing cycles.\n:::",
})

export type SetupOrderIdSchema = Schema.Schema.Type<typeof SetupOrderIdSchema>

export const SubscriptionScheduledActionTypeSchema = Schema.Literals([
  'cancel',
  'change_plan_variation',
]).annotate({
  description:
    'The type of the scheduled action.\n\n| Value | Description |\n| ----- | ----------- |\n| `cancel` | A cancellation scheduled to take effect at the end of the current billing cycle. |\n| `change_plan_variation` | A plan variation change scheduled to take effect at the end of the current billing cycle. |',
  jsonSchemaExamples: ['change_plan_variation'],
})

export type SubscriptionScheduledActionTypeSchema = Schema.Schema.Type<
  typeof SubscriptionScheduledActionTypeSchema
>

export const SubscriptionChangePlanReasonSchema = Schema.Literals([
  'customer_request',
  'merchant_request',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('merchant_request')))
  .annotate({
    description:
      'The reason for the scheduled action. This field is informational and does not affect how the action is processed.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer_request` | The action was requested by the customer. |\n| `merchant_request` | The action was initiated by the merchant. |',
    jsonSchemaExamples: ['customer_request'],
  })

export type SubscriptionChangePlanReasonSchema = Schema.Schema.Type<
  typeof SubscriptionChangePlanReasonSchema
>

export const SubscriptionScheduledActionCancelSchema = Schema.Struct({
  type: SubscriptionScheduledActionTypeSchema,
  reason: SubscriptionChangePlanReasonSchema,
}).annotate({
  description: 'A cancellation scheduled to take effect at the end of the current billing cycle.',
})

export type SubscriptionScheduledActionCancelSchema = Schema.Schema.Type<
  typeof SubscriptionScheduledActionCancelSchema
>

export const SubscriptionScheduledActionChangePlanSchema = Schema.Struct({
  type: SubscriptionScheduledActionTypeSchema,
  reason: SubscriptionChangePlanReasonSchema,
  plan_variation_id: SubscriptionPlanVariationIdSchema,
  plan_variation_phase_id: Schema.optionalKey(SubscriptionPlanPhaseIdSchema),
}).annotate({
  description:
    'A plan variation change scheduled to take effect at the end of the current billing cycle.',
})

export type SubscriptionScheduledActionChangePlanSchema = Schema.Schema.Type<
  typeof SubscriptionScheduledActionChangePlanSchema
>

export const SubscriptionScheduledActionSchema = Schema.Union([
  (() => {
    const M0 = SubscriptionScheduledActionCancelSchema
    const M1 = Schema.Struct({ type: Schema.Literal('cancel') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = SubscriptionScheduledActionChangePlanSchema
    const M1 = Schema.Struct({ type: Schema.Literal('change_plan_variation') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'A pending scheduled action on the subscription, applied at the end of the current billing cycle.',
})

export type SubscriptionScheduledActionSchema = Schema.Schema.Type<
  typeof SubscriptionScheduledActionSchema
>

export const SubscriptionSchema = Schema.Struct({
  id: SubscriptionIdSchema,
  external_reference: Schema.optionalKey(SubscriptionExternalReferenceSchema),
  state: SubscriptionStateSchema,
  customer_id: CustomerIdSchema,
  plan_id: SubscriptionPlanIdSchema,
  plan_variation_id: SubscriptionPlanVariationIdSchema,
  payment_method_type: SubscriptionPaymentMethodTypeSchema,
  payment_method_id: Schema.optionalKey(PaymentMethodIdSchema),
  created_at: SubscriptionCreatedSchema,
  updated_at: SubscriptionUpdatedSchema,
  start_date: Schema.optionalKey(SubscriptionStartDateSchema),
  current_cycle_id: SubscriptionCycleIdSchema,
  trial_duration: Schema.optionalKey(SubscriptionTrialDurationSchema),
  trial_end_date: Schema.optionalKey(SubscriptionTrialEndDateSchema),
  setup_order_id: Schema.optionalKey(SetupOrderIdSchema),
  scheduled_action: Schema.optionalKey(SubscriptionScheduledActionSchema),
}).annotate({
  description:
    'A subscription, including its state, plan, customer, payment method, and current billing cycle.',
})

export type SubscriptionSchema = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionsSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(NextPageTokenSchema),
  subscriptions: Schema.Array(SubscriptionSchema).annotate({
    description: 'List of subscriptions.',
  }),
}).annotate({ description: 'A paginated list of subscriptions.' })

export type SubscriptionsSchema = Schema.Schema.Type<typeof SubscriptionsSchema>

export const SetupOrderRedirectURLSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.isPattern(/^https?:\/{2}.+/),
  Schema.makeFilter((input) => [...input].length <= 2000, {
    expected: 'a string of at most 2000 characters',
  }),
).annotate({
  description:
    'The URL to which the customer is redirected after completing the setup order on the Revolut Hosted Payment Page.\n\nWhen provided, the response will include a `setup_order_id`. Use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint with this `setup_order_id` to get the `checkout_url` for redirecting the customer to the Hosted Payment Page.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
})

export type SetupOrderRedirectURLSchema = Schema.Schema.Type<typeof SetupOrderRedirectURLSchema>

export const SubscriptionCreationSchema = Schema.Struct({
  plan_variation_id: SubscriptionPlanVariationIdSchema,
  customer_id: CustomerIdSchema,
  external_reference: Schema.optionalKey(SubscriptionExternalReferenceSchema),
  setup_order_redirect_url: Schema.optionalKey(SetupOrderRedirectURLSchema),
  trial_duration: Schema.optionalKey(SubscriptionTrialDurationSchema),
}).annotate({
  description:
    'Request body for creating a new subscription, including the plan variation, customer, and optional trial configuration.',
})

export type SubscriptionCreationSchema = Schema.Schema.Type<typeof SubscriptionCreationSchema>

export const SubscriptionUpdateSchema = Schema.Struct({
  external_reference: Schema.optionalKey(SubscriptionExternalReferenceSchema),
}).annotate({ description: "Request body for updating a subscription's external reference." })

export type SubscriptionUpdateSchema = Schema.Schema.Type<typeof SubscriptionUpdateSchema>

export const SubscriptionChangePlanSchema = Schema.Struct({
  plan_variation_id: SubscriptionPlanVariationIdSchema,
  plan_variation_phase_id: Schema.optionalKey(SubscriptionPlanPhaseIdSchema),
  scheduled: Schema.Literal('at_cycle_end').annotate({
    description:
      'When the plan change should take effect.\n\n| Value | Description |\n| ----- | ----------- |\n| `at_cycle_end` | The change is applied at the end of the current billing cycle. |',
    jsonSchemaExamples: ['at_cycle_end'],
  }),
  reason: Schema.optionalKey(SubscriptionChangePlanReasonSchema),
}).annotate({
  description:
    "Request body for changing a subscription's plan variation, including the new variation ID and scheduling.",
})

export type SubscriptionChangePlanSchema = Schema.Schema.Type<typeof SubscriptionChangePlanSchema>

export const SubscriptionUpdateRenewalDateSchema = Schema.Struct({
  renewal_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The new renewal date for the subscription, expressed as a UTC date-time value.\n\nMust be set to a date later than the current renewal date; earlier dates are rejected.',
    jsonSchemaExamples: ['2026-07-01T00:00:00Z'],
  }),
}).annotate({ description: "Request body for updating a subscription's renewal date." })

export type SubscriptionUpdateRenewalDateSchema = Schema.Schema.Type<
  typeof SubscriptionUpdateRenewalDateSchema
>

export const CycleNumberSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description:
    'The sequential cycle number within the subscription.\n\nStarts at `1` for the first cycle and increments with each new billing cycle.',
})

export type CycleNumberSchema = Schema.Schema.Type<typeof CycleNumberSchema>

export const PreviousCycleIdSchema = Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
  description:
    'The unique identifier of the previous billing cycle.\n\nThis field is `null` for the first cycle in a subscription.',
})

export type PreviousCycleIdSchema = Schema.Schema.Type<typeof PreviousCycleIdSchema>

export const SubscriptionCycleStateSchema = Schema.Literals([
  'pending',
  'active',
  'finished',
]).annotate({
  description:
    'The state of the subscription cycle.\n\n| State | Description |\n| ----- | ----------- |\n| `pending` | The cycle has been created but has not yet started. A cycle can enter this state automatically when usage is reported for a future cycle via `POST /api/subscription-usages`. |\n| `active` | The cycle is currently active and in progress. |\n| `finished` | The cycle has completed. |',
})

export type SubscriptionCycleStateSchema = Schema.Schema.Type<typeof SubscriptionCycleStateSchema>

export const SubscriptionCycleStartDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the subscription cycle starts in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionCycleStartDateSchema = Schema.Schema.Type<
  typeof SubscriptionCycleStartDateSchema
>

export const SubscriptionCycleEndDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the subscription cycle ends in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionCycleEndDateSchema = Schema.Schema.Type<
  typeof SubscriptionCycleEndDateSchema
>

export const SubscriptionCycleUsageCutoffDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    "The deadline for submitting or correcting usage records for this cycle, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nSet to 12 hours after the cycle's `end_date` by default. After this time, Revolut aggregates all reported usage records and creates the `post_billing_order_id` to initiate the charge.\n\n:::note\nOnly present for cycles that include usage-based subscription items.\n:::",
})

export type SubscriptionCycleUsageCutoffDateSchema = Schema.Schema.Type<
  typeof SubscriptionCycleUsageCutoffDateSchema
>

export const SubscriptionCyclePostBillingOrderIdSchema = Schema.String.check(
  Schema.isUUID(),
).annotate({
  description:
    "The ID of the order created after the cycle's `usage_cutoff_date` to charge usage-based items accumulated during the cycle.\n\n| Scenario | Detail |\n| -------- | ------ |\n| Ongoing subscription | This order also acts as the next cycle's `order_id`, combining usage post-billing for the current cycle with pre-billing for the next. |\n| Last cycle | A standalone finishing order is created to charge all usage from this cycle. |\n| Subscription ended with unpaid cycles | The finishing order consolidates all outstanding usage charges, including any from previous cycles where payment failed. |\n\n:::note\nOnly present for cycles that include usage-based subscription items.\n:::",
})

export type SubscriptionCyclePostBillingOrderIdSchema = Schema.Schema.Type<
  typeof SubscriptionCyclePostBillingOrderIdSchema
>

export const SubscriptionCycleTrialSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    "Indicates whether this billing cycle occurs during the subscription's trial period.\n\nThis value is automatically calculated by the system based on the cycle's timing relative to the subscription's trial period. Returns `true` if the cycle is within the trial period (before `trial_end_date`), otherwise `false`. \n\nTrial cycles typically have different billing behavior, such as reduced or zero charges.",
  jsonSchemaExamples: [false],
})

export type SubscriptionCycleTrialSchema = Schema.Schema.Type<typeof SubscriptionCycleTrialSchema>

export const SubscriptionCycleSchema = Schema.Struct({
  id: SubscriptionCycleIdSchema,
  subscription_id: SubscriptionIdSchema,
  plan_variation_id: SubscriptionPlanVariationIdSchema,
  plan_variation_phase_id: Schema.optionalKey(SubscriptionPlanPhaseIdSchema),
  number: CycleNumberSchema,
  previous_cycle_id: Schema.optionalKey(PreviousCycleIdSchema),
  state: SubscriptionCycleStateSchema,
  start_date: Schema.optionalKey(SubscriptionCycleStartDateSchema),
  end_date: Schema.optionalKey(SubscriptionCycleEndDateSchema),
  usage_cutoff_date: Schema.optionalKey(SubscriptionCycleUsageCutoffDateSchema),
  order_id: Schema.optionalKey(OrderIdSchema),
  post_billing_order_id: Schema.optionalKey(SubscriptionCyclePostBillingOrderIdSchema),
  trial: Schema.optionalKey(SubscriptionCycleTrialSchema),
}).annotate({
  description:
    'A single billing cycle of a subscription, including its state, dates, and associated order.',
})

export type SubscriptionCycleSchema = Schema.Schema.Type<typeof SubscriptionCycleSchema>

export const SubscriptionCyclesSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Token for retrieving the next page of results.\n\nIf not present, there are no more results to retrieve.',
    }),
  ),
  cycles: Schema.Array(SubscriptionCycleSchema).annotate({
    description: 'List of subscription cycles.',
  }),
}).annotate({ description: 'A paginated list of subscription billing cycles.' })

export type SubscriptionCyclesSchema = Schema.Schema.Type<typeof SubscriptionCyclesSchema>

export const SubscriptionUsageIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The unique identifier of the usage record.',
})

export type SubscriptionUsageIdSchema = Schema.Schema.Type<typeof SubscriptionUsageIdSchema>

export const SubscriptionUsageDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The timestamp indicating when the consumption actually occurred.\n\n| Constraint | Detail |\n| ---------- | ------ |\n| Format | [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date-time string (e.g., `YYYY-MM-DDTHH:mm:ssZ`). |\n| Timezone | Must be UTC. |\n| Validation | Revolut uses this to identify the applicable billing cycle. Accepted for the active cycle (`start_date ≤ usage_date < end_date`), for a recently ended cycle before its `usage_cutoff_date`, and for the one next upcoming cycle. Other dates are rejected. |',
  jsonSchemaExamples: ['2026-03-01T21:00:00Z'],
})

export type SubscriptionUsageDateSchema = Schema.Schema.Type<typeof SubscriptionUsageDateSchema>

export const SubscriptionUsageQuantitySchema = Schema.Number.check(
  Schema.isGreaterThan(0),
).annotate({
  description:
    'The quantity of consumption to record for this usage report. \n\nSupports up to 20 digits before and 20 digits after the decimal point.',
  jsonSchemaExamples: [100.5],
})

export type SubscriptionUsageQuantitySchema = Schema.Schema.Type<
  typeof SubscriptionUsageQuantitySchema
>

export const SubscriptionUsageMetadataSchema = Schema.Record(
  Schema.String,
  Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
).annotate({
  description:
    'Key-value pairs you can attach to a usage record for your own tracking and reporting purposes.\n\n| Constraint | Detail |\n| ---------- | ------ |\n| Keys | Maximum 50 keys per record. |\n| Value types | String, number, or boolean only. |\n| Number precision | Up to 20 digits before and 20 digits after the decimal point. |',
  jsonSchemaExamples: [{ user_id: '12345', api_version: 'v2', usage_rate: 1.5, is_trial: true }],
})

export type SubscriptionUsageMetadataSchema = Schema.Schema.Type<
  typeof SubscriptionUsageMetadataSchema
>

export const SubscriptionUsageCreatedDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the usage record was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  jsonSchemaExamples: ['2026-03-01T21:05:00Z'],
})

export type SubscriptionUsageCreatedDateSchema = Schema.Schema.Type<
  typeof SubscriptionUsageCreatedDateSchema
>

export const SubscriptionUsageUpdatedDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the usage record was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  jsonSchemaExamples: ['2026-03-01T21:05:00Z'],
})

export type SubscriptionUsageUpdatedDateSchema = Schema.Schema.Type<
  typeof SubscriptionUsageUpdatedDateSchema
>

export const SubscriptionUsageSchema = Schema.Struct({
  id: SubscriptionUsageIdSchema,
  subscription_id: SubscriptionIdSchema,
  subscription_cycle_id: SubscriptionCycleIdSchema,
  subscription_item_code: SubscriptionItemCodeSchema,
  usage_date: SubscriptionUsageDateSchema,
  quantity: SubscriptionUsageQuantitySchema,
  metadata: Schema.optionalKey(SubscriptionUsageMetadataSchema),
  created_at: SubscriptionUsageCreatedDateSchema,
  updated_at: SubscriptionUsageUpdatedDateSchema,
}).annotate({
  description:
    'A recorded usage entry for a subscription item, including quantity, date, and metadata.',
})

export type SubscriptionUsageSchema = Schema.Schema.Type<typeof SubscriptionUsageSchema>

export const SubscriptionUsagesSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(NextPageTokenSchema),
  subscription_usages: Schema.optionalKey(
    Schema.Array(SubscriptionUsageSchema).annotate({ description: 'List of subscription usages.' }),
  ),
}).annotate({ description: 'A paginated list of subscription usage entries.' })

export type SubscriptionUsagesSchema = Schema.Schema.Type<typeof SubscriptionUsagesSchema>

export const SubscriptionUsageCreationSchema = Schema.Struct({
  subscription_id: SubscriptionIdSchema,
  subscription_item_code: SubscriptionItemCodeSchema,
  usage_date: SubscriptionUsageDateSchema,
  quantity: SubscriptionUsageQuantitySchema,
  metadata: Schema.optionalKey(SubscriptionUsageMetadataSchema),
}).annotate({
  description:
    'Request body for recording usage against a subscription item, including the subscription ID, item code, date, and quantity.',
})

export type SubscriptionUsageCreationSchema = Schema.Schema.Type<
  typeof SubscriptionUsageCreationSchema
>

export const SubscriptionUsageUpdateSchema = Schema.Struct({
  quantity: Schema.optionalKey(SubscriptionUsageQuantitySchema),
  metadata: Schema.optionalKey(SubscriptionUsageMetadataSchema),
}).annotate({
  description:
    "Request body for updating a recorded subscription usage entry's quantity or metadata.",
})

export type SubscriptionUsageUpdateSchema = Schema.Schema.Type<typeof SubscriptionUsageUpdateSchema>

export const PayoutStateSchema = Schema.Literals(['processing', 'completed', 'failed']).annotate({
  description: 'The state of the payout.',
})

export type PayoutStateSchema = Schema.Schema.Type<typeof PayoutStateSchema>

export const PayoutIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Permanent payout ID used for payouts operations.',
})

export type PayoutIdSchema = Schema.Schema.Type<typeof PayoutIdSchema>

export const PayoutDestinationTypeSchema = Schema.Literals([
  'current_pocket',
  'external_beneficiary',
]).annotate({
  description:
    'The destination of the payout funds when a merchant initiates a withdrawal from their merchant account.\n\n| Destination type | Description |\n| ---------------- | ----------- |\n| `current_pocket` | The funds were moved from the merchant account to the business account within the platform. This indicates an **internal transfer**, allowing the merchant to access the funds within their own business account. |\n| `external_beneficiary` | The funds were transferred to an external bank account or beneficiary outside the platform. This indicates a **transfer to an external account**, enabling the merchant to withdraw funds to external financial institutions. |',
})

export type PayoutDestinationTypeSchema = Schema.Schema.Type<typeof PayoutDestinationTypeSchema>

export const PayoutAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(
    Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    Schema.isGreaterThanOrEqualToBigInt(1n),
  )
  .annotate({
    description:
      'The total amount of the payout in minor currency units. For example, `7034` represents €70.34.',
  })

export type PayoutAmountSchema = Schema.Schema.Type<typeof PayoutAmountSchema>

export const PayoutSchema = Schema.Struct({
  id: PayoutIdSchema,
  state: PayoutStateSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the payout was created.' }),
  destination_type: PayoutDestinationTypeSchema,
  amount: Schema.optionalKey(PayoutAmountSchema),
  currency: Schema.optionalKey(CurrencySchema),
}).annotate({
  description:
    'A payout to a merchant, including its state, amount, currency, and destination type.',
})

export type PayoutSchema = Schema.Schema.Type<typeof PayoutSchema>

export const ReportRunFromSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    "This parameter specifies the start boundary for filtering report data. It accepts ETC/UTC date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) and includes all matching records on or after this timestamp.\n\nCombined with the `to` parameter, this determines the report's timeframe, including all matching records between the two values.\n\nFor example, by setting the `from` parameter to `2021-01-01T00:00:00Z`, the report will include matching records from the first second of January 1, 2021, UTC, and onwards.",
})

export type ReportRunFromSchema = Schema.Schema.Type<typeof ReportRunFromSchema>

export const ReportRunToSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'This parameter specifies the end boundary for filtering report data. It accepts ETC/UTC date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) and includes all matching records before this timestamp (exclusive).\n\nCombined with the `from` parameter, this determines the timeframe for the report, including all matching records between the two values.\n\nFor example, setting the `to` parameter to `2021-12-31T23:59:59Z` will include all matching records in the report up to, but not including, the last second of December 31, 2021, UTC.',
})

export type ReportRunToSchema = Schema.Schema.Type<typeof ReportRunToSchema>

export const ReportRunEntityTypesSchema = Schema.Array(
  Schema.Literals(['payment', 'refund', 'dispute']),
).annotate({
  description:
    'Select source entity families to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `payment` | Include rows originating from payment settlement activity. |\n| `refund` | Include rows originating from refund activity. |\n| `dispute` | Include rows originating from dispute and chargeback activity. |\n\n:::note\nThese values are filter input categories. They do not map 1:1 to the CSV `type` output column. For example, a settlement report filtered with `payment`, `refund`, and `dispute` can still return CSV `type` values such as `SETTLEMENT`, `REFUND`, `CHARGEBACK`, and `CHARGEBACK_REVERSAL`.\n:::',
})

export type ReportRunEntityTypesSchema = Schema.Schema.Type<typeof ReportRunEntityTypesSchema>

export const ReportRunEntityStatesSchema = Schema.Array(
  Schema.Literals(['completed', 'processing', 'cancelled', 'reverted']),
).annotate({
  description:
    'Select transactions by state to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `completed` | Include transactions that reached their final successful state. |\n| `processing` | Include transactions that are still being processed. |\n| `cancelled` | Include transactions that were cancelled before final completion. |\n| `reverted` | Include transactions that were reversed after initial creation. |\n\nIf not provided, only `completed` transactions will be included in the report.',
})

export type ReportRunEntityStatesSchema = Schema.Schema.Type<typeof ReportRunEntityStatesSchema>

export const ReportRunCurrencySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'Select transactions with specific currencies to include in the report. Provide [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
  jsonSchemaExamples: ['GBP'],
})

export type ReportRunCurrencySchema = Schema.Schema.Type<typeof ReportRunCurrencySchema>

export const ReportRunLocationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'Select transactions by location ID to be included in the report.\n\n:::info\nFor more information, see: [Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::        ',
})

export type ReportRunLocationIdSchema = Schema.Schema.Type<typeof ReportRunLocationIdSchema>

export const ReportRunFilterSchema = Schema.Struct({
  from: ReportRunFromSchema,
  to: ReportRunToSchema,
  entity_types: Schema.optionalKey(ReportRunEntityTypesSchema),
  entity_states: Schema.optionalKey(ReportRunEntityStatesSchema),
  currency: Schema.optionalKey(ReportRunCurrencySchema),
  location_id: Schema.optionalKey(ReportRunLocationIdSchema),
}).annotate({
  description:
    'Filtering parameters to be applied to the report.\n\n:::note\nFor `settlement_report` and `custom_report`, `from` and `to` are evaluated against the transaction `created_date`, not the original payment-start timeframe or the `payment_created_date` and `payment_captured_date` columns.\n:::',
})

export type ReportRunFilterSchema = Schema.Schema.Type<typeof ReportRunFilterSchema>

export const ReportRunFormatSchema = Schema.Literal('csv').annotate({
  description: 'Format of the generated report file.',
  jsonSchemaExamples: ['csv'],
})

export type ReportRunFormatSchema = Schema.Schema.Type<typeof ReportRunFormatSchema>

export const ReportRunTypeSchema = Schema.Literals([
  'settlement_report',
  'custom_report',
  'payments_report',
  'payout_statement_report',
  'icpp_fee_breakdown_report',
]).annotate({
  description:
    'Type of the report.\n\n  | Report type | Description |\n  | -------------- | ----------- |\n  | `settlement_report` | All settled transactions associated with a Merchant account, with a configurable set of columns. |\n  | `custom_report` | Settled and processing transactions associated with a Merchant account, with a configurable set of columns. |\n  | `payments_report` | Payments report provides details of all payments associated with a Merchant account, including failed and declined payments. Supports filtering by `from` and `to` creation timestamps, and optionally by `entity_states`. |\n  | `payout_statement_report`    | Payout statement Reports provide a detailed breakdown of all transactions contributing to a specific payout amount. It requires the additional parameter `filter.payout_id`, which should be obtained from the payout ID retrieved via the [payout list endpoint](https://developer.revolut.com/docs/api/merchant#retrieve-payout-list) or from [webhook events](https://developer.revolut.com/docs/api/merchant#webhook-webhook-event). |\n  | `icpp_fee_breakdown_report`  | IC++ fee breakdown reports provide a detailed breakdown of fees for each IC++ transaction related to a payout. It requires the additional parameter `filter.icpp_charge_id`, which should be obtained from the `related_icpp_charge_id` column in the Payout statement report. A separate report should be generated for each IC++ transaction. |',
  jsonSchemaExamples: ['settlement_report'],
})

export type ReportRunTypeSchema = Schema.Schema.Type<typeof ReportRunTypeSchema>

export const ReportRunTimezoneSchema = Schema.String.annotate({
  description:
    'Defaults to `ETC/UTC`. Defines the output timezone for all timestamps displayed in the report.\n\nHas no effect on `from` or `to` parameters.',
  jsonSchemaExamples: ['Europe/London'],
})

export type ReportRunTimezoneSchema = Schema.Schema.Type<typeof ReportRunTimezoneSchema>

export const ReportRunSettlementOptionsSchema = Schema.Struct({
  timezone: Schema.optionalKey(ReportRunTimezoneSchema),
  columns: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'transaction_id',
        'order_id',
        'original_order_id',
        'started_date',
        'updated_date',
        'completed_date',
        'payment_created_date',
        'payment_captured_date',
        'type',
        'state',
        'description',
        'merchant_order_ext_ref',
        'customer_id',
        'amount',
        'currency',
        'settlement_amount',
        'settlement_currency',
        'payment_method',
        'fee_amount',
        'fee_currency',
        'processing_fee_amount',
        'processing_fee_currency',
        'browser_url',
        'location_id',
      ]),
    ).annotate({
      description:
        "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `transaction_id` | Unique identifier of the ledger transaction related to an order. |\n  | `order_id` | Unique identifier of the order. |\n  | `original_order_id` | Unique identifier of the original order. For refunds and chargebacks, references the order being reversed. |\n  | `started_date` | Start timestamp shown on the row. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. Separate from the report filter timeframe. |\n  | `updated_date` | Last update timestamp shown on the row. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. Separate from the report filter timeframe. |\n  | `completed_date` | Completion timestamp shown on the row. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. Separate from the report filter timeframe. |\n  | `payment_created_date` | Payment authorisation or creation timestamp for rows linked to a payment. Empty for refunds and non-payment-related rows where no payment timestamp applies. This is returned data, not the report filter key. |\n  | `payment_captured_date` | Payment capture timestamp for rows linked to a captured payment. Empty for refunds, non-payment-related rows, or payments not captured. This is returned data, not the report filter key. |\n  | `type` | Settlement report row type. A partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows, not a dedicated type. |\n  | `state` | State of the transaction. |\n  | `description` | Description of the order. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `amount` | Total amount of the order. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `payment_method` | Type of the payment method the customer used to pay for the order. |\n  | `fee_amount` | Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees). |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee. |\n  | `processing_fee_amount` | Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees. |\n  | `processing_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee. |\n  | `browser_url` | The URL where the customer initiated the payment. |\n  | `location_id` | Unique identifier of the location related to the transaction. |",
      jsonSchemaExamples: [
        [
          'transaction_id',
          'type',
          'amount',
          'currency',
          'settlement_amount',
          'settlement_currency',
        ],
      ],
    }),
  ),
}).annotate({ description: 'Further options to customise the report.' })

export type ReportRunSettlementOptionsSchema = Schema.Schema.Type<
  typeof ReportRunSettlementOptionsSchema
>

export const ReportRunSettlementReportSchema = Schema.Struct({
  filter: ReportRunFilterSchema,
  format: ReportRunFormatSchema,
  type: ReportRunTypeSchema,
  options: Schema.optionalKey(ReportRunSettlementOptionsSchema),
}).annotate({
  description:
    'A settlement report contains all the query information for generating reports of settled transactions associated with a Merchant account.',
})

export type ReportRunSettlementReportSchema = Schema.Schema.Type<
  typeof ReportRunSettlementReportSchema
>

export const ReportRunCustomOptionsSchema = Schema.Struct({
  timezone: Schema.optionalKey(ReportRunTimezoneSchema),
  columns: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'transaction_id',
        'related_transaction_id',
        'transaction_description',
        'payout_id',
        'dispute_id',
        'account_id',
        'account_balance',
        'order_id',
        'original_order_id',
        'original_order_ext_ref',
        'order_description',
        'order_channel',
        'order_customer_note',
        'order_tip_amount',
        'order_created_by',
        'payment_initiated_by',
        'order_line_items',
        'payout_reference',
        'invoice_reference',
        'started_date',
        'created_date',
        'updated_date',
        'completed_date',
        'payment_created_date',
        'payment_captured_date',
        'type',
        'legacy_type',
        'state',
        'description',
        'merchant_order_ext_ref',
        'customer_id',
        'amount',
        'currency',
        'settlement_amount',
        'settlement_currency',
        'exchange_rate',
        'refunded_amount',
        'statement_descriptor',
        'tip_amount',
        'terminal_hardware_id',
        'customer_name',
        'customer_email',
        'customer_card_number',
        'customer_card_brand',
        'customer_card_type',
        'customer_card_category',
        'payment_method',
        'fee_amount',
        'fee_currency',
        'processing_fee_amount',
        'processing_fee_currency',
        'fx_fee_amount',
        'fx_fee_currency',
        'browser_url',
        'beneficiary_name',
        'beneficiary_account_number',
        'location_id',
        'location_name',
        'surcharge_amount',
        'order_surcharge_amount',
        'order_custom_field_name',
        'order_custom_field_value',
        'offline_payment_state',
        'order_authorisation_type',
        'metadata.*',
      ]),
    ).annotate({
      description:
        "Names of the columns to include in the report.\n\nIf not specified, all available columns are included. An empty array returns an error.\n\nTo include custom order metadata, use `metadata.*` with the attribute name, for example `metadata.my_attribute`.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `transaction_id` | Unique identifier of the ledger transaction. Matches `transaction_id` in the settlement and payout reports. Use `order_id` to cross-reference with the payments report. |\n  | `related_transaction_id` | For refund and chargeback transactions, the ledger transaction ID of the original payment. Corresponds to `original_transaction_id` in the payout report. |\n  | `transaction_description` | Description of the transaction. |\n  | `payout_id` | Unique identifier of the payout that this transaction contributed to. |\n  | `dispute_id` | Unique identifier of the dispute associated with this transaction, if applicable. |\n  | `account_id` | Unique identifier of the merchant account. |\n  | `account_balance` | Account balance at the time of the transaction. |\n  | `order_id` | Unique identifier of the order. Use to cross-reference with the payments or payout reports. |\n  | `original_order_id` | For refunds and chargebacks, the order ID of the original payment. For settlement transactions, matches `order_id`. |\n  | `original_order_ext_ref` | Merchant's order identifier of the original order for external reference. |\n  | `order_description` | Description of the order. |\n  | `order_channel` | Channel through which the order was created. |\n  | `order_customer_note` | Note added by the customer at the time of the order. |\n  | `order_tip_amount` | Tip amount set at the order level. |\n  | `order_created_by` | Identifier of the user who created the order. |\n  | `payment_initiated_by` | Identifier of who initiated the payment. |\n  | `order_line_items` | Line items included in the order, if any. |\n  | `payout_reference` | Reference of the payout transfer associated with the transaction. |\n  | `invoice_reference` | Invoice reference associated with the order, if any. |\n  | `started_date` | Start timestamp shown on the row. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. Separate from the report filter timeframe. |\n  | `created_date` | Date and time the order was created. |\n  | `updated_date` | Last update timestamp shown on the row. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. Separate from the report filter timeframe. |\n  | `completed_date` | Completion timestamp shown on the row. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. Separate from the report filter timeframe. |\n  | `payment_created_date` | Payment authorisation or creation timestamp for rows linked to a payment. Empty for refunds and non-payment-related rows where no payment timestamp applies. This is returned data, not the report filter key. |\n  | `payment_captured_date` | Payment capture timestamp for rows linked to a captured payment. Empty for refunds, non-payment-related rows, or payments not captured. This is returned data, not the report filter key. |\n  | `type` | Category of the reported transaction row, indicating what kind of balance-affecting event the row represents. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `legacy_type` | Legacy type value for backwards compatibility. |\n  | `state` | State of the transaction. |\n  | `description` | Description of the transaction. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `amount` | Total amount of the order. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `exchange_rate` | Exchange rate applied if currency conversion occurred. |\n  | `refunded_amount` | Amount refunded for the order. |\n  | `statement_descriptor` | Statement descriptor shown on the customer's bank statement. |\n  | `tip_amount` | Tip amount included in the transaction. |\n  | `terminal_hardware_id` | Identifier of the card reader hardware used, for in-person payments. |\n  | `customer_name` | Name of the customer. |\n  | `customer_email` | Email address of the customer. |\n  | `customer_card_number` | Masked card number used for the payment. |\n  | `customer_card_brand` | Card brand used for the payment. Derived from BIN data. Example values: `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`. |\n  | `customer_card_type` | Card funding type of the card used for the payment, for example debit, credit, prepaid, deferred debit, or charge. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `customer_card_category` | Card commercial category. Values: `consumer` (personal card) and `commercial` (business or corporate card). |\n  | `payment_method` | Payment method the customer used to pay for the order. |\n  | `fee_amount` | Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees). |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee. |\n  | `processing_fee_amount` | Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees. |\n  | `processing_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee. |\n  | `fx_fee_amount` | Foreign exchange fee amount, if applicable. |\n  | `fx_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the FX fee. |\n  | `browser_url` | The URL where the customer initiated the payment. |\n  | `beneficiary_name` | Name of the beneficiary, for bank transfer payments. |\n  | `beneficiary_account_number` | Account number of the beneficiary, for bank transfer payments. |\n  | `location_id` | Unique identifier of the location related to the transaction. |\n  | `location_name` | Name of the location related to the transaction. |\n  | `surcharge_amount` | Surcharge amount applied to the transaction. Omitted when no surcharge applies. |\n  | `order_surcharge_amount` | Surcharge amount set at the order level. |\n  | `order_custom_field_name` | Name of a custom field set on the order. |\n  | `order_custom_field_value` | Value of a custom field set on the order. |\n  | `offline_payment_state` | State of an offline payment, if applicable. |\n  | `order_authorisation_type` | Authorisation type of the order, for example `FULL` or `PRE_AUTH`. |\n  | `metadata.*` | Custom order metadata. Replace `*` with the attribute name, for example `metadata.my_attribute`. |",
      jsonSchemaExamples: [['transaction_id', 'amount', 'currency', 'metadata.my_attribute']],
    }),
  ),
}).annotate({ description: 'Further options to customise the report.' })

export type ReportRunCustomOptionsSchema = Schema.Schema.Type<typeof ReportRunCustomOptionsSchema>

export const ReportRunCustomReportSchema = Schema.Struct({
  filter: ReportRunFilterSchema,
  format: ReportRunFormatSchema,
  type: ReportRunTypeSchema,
  options: Schema.optionalKey(ReportRunCustomOptionsSchema),
}).annotate({
  description:
    'A custom report contains all the query information for generating reports of selected transactions associated with a Merchant account.',
})

export type ReportRunCustomReportSchema = Schema.Schema.Type<typeof ReportRunCustomReportSchema>

export const ReportRunPaymentsEntityStatesSchema = Schema.Array(
  Schema.Literals(['completed', 'failed', 'declined', 'cancelled']),
).annotate({
  description:
    'Select payments by state to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `completed` | Include payments that completed successfully. |\n| `failed` | Include payments that failed during processing. |\n| `declined` | Include payments rejected by the issuer or payment flow. |\n| `cancelled` | Include payments cancelled before completion. |\n\nIf not provided, payments in all states will be included in the report.',
})

export type ReportRunPaymentsEntityStatesSchema = Schema.Schema.Type<
  typeof ReportRunPaymentsEntityStatesSchema
>

export const ReportRunPaymentsFilterSchema = Schema.Struct({
  from: ReportRunFromSchema,
  to: ReportRunToSchema,
  entity_states: Schema.optionalKey(ReportRunPaymentsEntityStatesSchema),
}).annotate({
  description:
    'Filtering parameters to be applied to the report.\n\n:::note\nFor `payments_report`, `from` and `to` are evaluated against the payment `created_date`. The `captured_date` column is returned data and does not change the filter key.\n:::',
})

export type ReportRunPaymentsFilterSchema = Schema.Schema.Type<typeof ReportRunPaymentsFilterSchema>

export const ReportRunPaymentsOptionsSchema = Schema.Struct({
  timezone: Schema.optionalKey(ReportRunTimezoneSchema),
  columns: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'payment_id',
        'type',
        'description',
        'original_payment_id',
        'order_id',
        'state',
        'reason',
        'amount',
        'currency',
        'surcharge_amount',
        'tip_amount',
        'refunded_amount',
        'created_date',
        'captured_date',
        'merchant_order_ext_ref',
        'payment_method',
        'location_id',
        'customer_id',
        'customer_card_number',
        'customer_card_country',
        'customer_card_brand',
        'customer_card_type',
        'customer_card_category',
        'customer_email',
        'fee_amount',
        'fee_currency',
      ]),
    ).annotate({
      description:
        "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `payment_id` | Unique identifier of the payment. |\n  | `type` | Category of the payment row, indicating whether the row represents a payment attempt or a refund. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `description` | Description of the payment. |\n  | `original_payment_id` | For refunds, the unique identifier of the original payment. |\n  | `order_id` | Unique identifier of the order associated with the payment. |\n  | `state` | Lifecycle state of the payment. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `reason` | Reason for a failed or declined payment, for example: `Insufficient Funds`. |\n  | `amount` | Total amount of the payment. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the payment. |\n  | `surcharge_amount` | Surcharge amount applied to the payment, if any. |\n  | `tip_amount` | Tip amount included in the payment, if any. |\n  | `refunded_amount` | Amount refunded for the payment. |\n  | `created_date` | Date and time the payment was created. |\n  | `captured_date` | Date and time the payment was captured. Empty when the payment has not been captured. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `payment_method` | Payment method used, for example: `CARD` or `PAY_WITH_REVOLUT`. |\n  | `location_id` | Unique identifier of the location where the payment was made. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `customer_card_number` | Masked card number used for the payment. |\n  | `customer_card_country` | Country of the card used for the payment, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. |\n  | `customer_card_brand` | Card brand used for the payment, for example: `VISA` or `MASTERCARD_DEBIT`. |\n  | `customer_card_type` | Card funding type of the card used for the payment. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `customer_card_category` | Card commercial category. Values: `consumer` (personal card) and `commercial` (business or corporate card). |\n  | `customer_email` | Email address of the customer. |\n  | `fee_amount` | Total fee amount charged for the payment. |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. |",
      jsonSchemaExamples: [['payment_id', 'type', 'state', 'amount', 'currency']],
    }),
  ),
}).annotate({ description: 'Further options to customise the report.' })

export type ReportRunPaymentsOptionsSchema = Schema.Schema.Type<
  typeof ReportRunPaymentsOptionsSchema
>

export const ReportRunPaymentsReportSchema = Schema.Struct({
  filter: ReportRunPaymentsFilterSchema,
  format: ReportRunFormatSchema,
  type: ReportRunTypeSchema,
  options: Schema.optionalKey(ReportRunPaymentsOptionsSchema),
}).annotate({
  description:
    'A payments report contains all the query information for generating reports of payments associated with a Merchant account, including failed and declined payments.',
})

export type ReportRunPaymentsReportSchema = Schema.Schema.Type<typeof ReportRunPaymentsReportSchema>

export const ReportRunPayoutFilterSchema = Schema.Struct({ payout_id: PayoutIdSchema }).annotate({
  description: 'Filtering parameters to be applied to the report.',
})

export type ReportRunPayoutFilterSchema = Schema.Schema.Type<typeof ReportRunPayoutFilterSchema>

export const ReportRunPayoutOptionsSchema = Schema.Struct({
  timezone: Schema.optionalKey(ReportRunTimezoneSchema),
  columns: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'created_date',
        'completed_date',
        'payout_affected_date',
        'affected_payout_amount',
        'transaction_id',
        'order_id',
        'dispute_id',
        'merchant_order_reference',
        'type',
        'related_icpp_charge_id',
        'transaction_amount',
        'transaction_currency',
        'billing_amount',
        'billing_currency',
        'state',
        'original_transaction_id',
        'original_transaction_amount',
        'original_transaction_currency',
        'original_order_id',
        'original_order_channel',
        'original_merchant_order_reference',
        'fee_amount',
        'fee_currency',
        'settlement_amount',
        'settlement_currency',
        'location_id',
        'location_name',
        'submerchant_id',
        'payout_transfer_reference',
        'payout_total_amount',
        'payout_date',
      ]),
    ).annotate({
      description:
        "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `created_date` | Date and time the transaction was created. |\n  | `completed_date` | Date and time the transaction was completed. |\n  | `payout_affected_date` | Date and time the payout was affected by this transaction. |\n  | `affected_payout_amount` | Boolean flag indicating whether this transaction contributed to the payout amount (`true`) or not (`false`). Despite the name, this is not a monetary value. |\n  | `transaction_id` | Unique identifier of the transaction. |\n  | `order_id` | Unique identifier of the order associated with the transaction. |\n  | `dispute_id` | Unique identifier of the dispute associated with a chargeback or chargeback reversal transaction. Empty for rows not related to a dispute. |\n  | `merchant_order_reference` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `type` | Type of the payout-related ledger event the row represents. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `related_icpp_charge_id` | Unique identifier of the IC++ charge related to the transaction, if applicable. |\n  | `transaction_amount` | Amount of the transaction in the transaction currency. |\n  | `transaction_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction. |\n  | `billing_amount` | Amount of the transaction in the billing currency. |\n  | `billing_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the billing amount. |\n  | `state` | State of the transaction. Possible values: `COMPLETED`, `PENDING`, `REVERTED`, `DECLINED`, `FAILED`. For `Irreducible balance hold` type transactions, only `PENDING` and `REVERTED` are possible. |\n  | `original_transaction_id` | Unique identifier of the original transaction. For refunds, references the transaction being refunded. |\n  | `original_transaction_amount` | Amount of the original transaction. |\n  | `original_transaction_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the original transaction. |\n  | `original_order_id` | Unique identifier of the original order. For refunds, references the order being refunded. |\n  | `original_order_channel` | Channel through which the original order was created. |\n  | `original_merchant_order_reference` | Merchant's order reference for the original order. The value of the `merchant_order_data.reference` field set when the original order was created. |\n  | `fee_amount` | Total fee amount charged for the transaction. |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `location_id` | Unique identifier of the location associated with the transaction. |\n  | `location_name` | Name of the location associated with the transaction. |\n  | `submerchant_id` | Unique identifier of the submerchant associated with the transaction. |\n  | `payout_transfer_reference` | Reference of the bank transfer for this payout. This value is the same across all rows in the report, as each report covers a single payout. |\n  | `payout_total_amount` | Total amount of this payout. This value is the same across all rows in the report, as each report covers a single payout. |\n  | `payout_date` | Date and time the payout covered by this report was created. This value is the same across all rows in the report, as each report covers a single payout. |",
      jsonSchemaExamples: [
        ['transaction_id', 'type', 'transaction_amount', 'transaction_currency'],
      ],
    }),
  ),
}).annotate({ description: 'Further options to customise the report.' })

export type ReportRunPayoutOptionsSchema = Schema.Schema.Type<typeof ReportRunPayoutOptionsSchema>

export const ReportRunPayoutReportSchema = Schema.Struct({
  filter: ReportRunPayoutFilterSchema,
  format: ReportRunFormatSchema,
  type: ReportRunTypeSchema,
  options: Schema.optionalKey(ReportRunPayoutOptionsSchema),
}).annotate({
  description:
    'A payout statement report contains all the query information for generating reports of a selected payout associated with a Merchant account.',
})

export type ReportRunPayoutReportSchema = Schema.Schema.Type<typeof ReportRunPayoutReportSchema>

export const IcppChargeIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'Permanent ID of of the IC++ fee related to a payout transaction.\n\nThis ID can be obtained from the `related_icpp_charge_id` column of a payout statement report.',
})

export type IcppChargeIdSchema = Schema.Schema.Type<typeof IcppChargeIdSchema>

export const ReportRunIcppFilterSchema = Schema.Struct({
  icpp_charge_id: IcppChargeIdSchema,
}).annotate({ description: 'Filtering parameters to be applied to the report.' })

export type ReportRunIcppFilterSchema = Schema.Schema.Type<typeof ReportRunIcppFilterSchema>

export const ReportRunIcppOptionsSchema = Schema.Struct({
  timezone: Schema.optionalKey(ReportRunTimezoneSchema),
  columns: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'id',
        'created_at',
        'operation',
        'amount',
        'currency',
        'settlement_amount',
        'settlement_currency',
        'payment_method',
        'card_scheme',
        'card_funding',
        'order_description',
        'order_merchant_external_ref',
        'original_operation_id',
        'acquiring_fee_amount',
        'card_interchange_fee_amount',
        'card_scheme_fee_amount',
        'card_type',
        'order_channel',
        'card_country',
      ]),
    ).annotate({
      description:
        "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `id` | Unique identifier of the payment. |\n  | `created_at` | Date and time the payment was created. |\n  | `operation` | IC++ transaction type. Values: `SALE` (payment sale), `REFUND` (refund), and `DISPUTE` (dispute-related transaction). |\n  | `amount` | Transaction amount. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction. |\n  | `settlement_amount` | Amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `payment_method` | Payment method used for the transaction. Returns `REVOLUT_PAY` for Revolut Pay payments, or the card scheme name for card payments. |\n  | `card_scheme` | Card BIN scheme. |\n  | `card_funding` | Card funding type, for example: `DEBIT` or `PREPAID`. |\n  | `order_description` | Description of the order. |\n  | `order_merchant_external_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `original_operation_id` | Unique identifier of the related original transaction. |\n  | `acquiring_fee_amount` | IC++ acquiring markup fee component. |\n  | `card_interchange_fee_amount` | Interchange fee component. Omitted for Revolut Pay transactions. |\n  | `card_scheme_fee_amount` | Card scheme fee component. Omitted for Revolut Pay transactions. |\n  | `card_type` | Card commercial category. Values: `COMMERCIAL` (business or corporate card) and `CONSUMER` (personal card). |\n  | `order_channel` | Channel through which the order was created. |\n  | `card_country` | Country of the card, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. |",
      jsonSchemaExamples: [
        [
          'id',
          'operation',
          'acquiring_fee_amount',
          'card_interchange_fee_amount',
          'card_scheme_fee_amount',
        ],
      ],
    }),
  ),
}).annotate({ description: 'Further options to customise the report.' })

export type ReportRunIcppOptionsSchema = Schema.Schema.Type<typeof ReportRunIcppOptionsSchema>

export const ReportRunIcppReportSchema = Schema.Struct({
  filter: ReportRunIcppFilterSchema,
  format: ReportRunFormatSchema,
  type: ReportRunTypeSchema,
  options: Schema.optionalKey(ReportRunIcppOptionsSchema),
}).annotate({
  description:
    'A IC++ fee breakdown report contains all the query information for generating reports of fees for each IC++ transaction related to a payout.',
})

export type ReportRunIcppReportSchema = Schema.Schema.Type<typeof ReportRunIcppReportSchema>

export const ReportRunSchema = Schema.Struct({
  report_run_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique ID used for accessing report details. Use this to check report generation status.',
  }),
  status: Schema.Literals(['processing', 'completed', 'failed', 'expired']).annotate({
    description:
      'Current status of the report run.\n\n| Value | Description |\n| ----- | ----------- |\n| `processing` | Report generation is still in progress. |\n| `completed` | Report generation finished successfully and the file is available to download for 24 hours via `file_url`. |\n| `failed` | Report generation failed and no report file is available. |\n| `expired` | Report generation previously completed, but the 24-hour file availability window has elapsed and the file can no longer be downloaded. |',
  }),
  file_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use this link to download the report file. Available only when `status` is `completed`, and only for 24 hours after report generation finishes.',
    }),
  ),
}).annotate({
  description:
    'The `ReportRunDetails` object contains all information associated with a specific report run, identified by the `report_run_id`.',
})

export type ReportRunSchema = Schema.Schema.Type<typeof ReportRunSchema>

export const ReportRunCsvSettlementSchema = Schema.Struct({
  transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the payout statement report for the same event. Not the same as `payment_id` in the payments report — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the payments report.',
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the order. An order is the top-level entity that groups one or more payment attempts against it. `order_id` is consistent across all report types and can be used to cross-reference between the payments report and the settlement or payout reports.',
    }),
  ),
  original_order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
    }),
  ),
  started_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time the row's source record was started. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. This displayed value is separate from the report filter timeframe.",
    }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time the row's source record was last updated. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. This displayed value is separate from the report filter timeframe.",
    }),
  ),
  completed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time the row's source record was completed. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. This displayed value is separate from the report filter timeframe.",
    }),
  ),
  payment_created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Payment authorisation or creation timestamp for rows linked to a payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds and non-payment-related rows where no payment timestamp applies. This displayed value is separate from the report filter timeframe.',
    }),
  ),
  payment_captured_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Payment capture timestamp for rows linked to a captured payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds, non-payment-related rows, or payments not captured. This displayed value is separate from the report filter timeframe.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['SETTLEMENT', 'REFUND', 'CHARGEBACK', 'CHARGEBACK_REVERSAL']).annotate({
      description:
        'Type of the settlement report row.\n\nA partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows instead of a dedicated type.\n\n| Value | Description |\n| ----- | ----------- |\n| `SETTLEMENT` | Settlement of a payment into the merchant balance. |\n| `REFUND` | Refund entry reducing the merchant balance. |\n| `CHARGEBACK` | Dispute withdrawal entry reducing the merchant balance. |\n| `CHARGEBACK_REVERSAL` | Reversal of a previous chargeback, restoring funds to the merchant balance. |',
    }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the transaction.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the order.' }),
  ),
  merchant_order_ext_ref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the customer related to an order.',
    }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Total amount of the order.' })),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the order.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  settlement_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Total amount settled on the merchant's account." }),
  ),
  settlement_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the settled amount.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  payment_method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the payment method the customer used to pay for the order.',
      jsonSchemaExamples: ['CARD'],
    }),
  ),
  fee_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees).',
    }),
  ),
  fee_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the total fee.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  processing_fee_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees.",
    }),
  ),
  processing_fee_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the acquiring markup fee.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  browser_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL where the customer initiated the payment.',
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the location related to the transaction.',
    }),
  ),
}).annotate({
  description:
    "CSV output for `settlement_report`. Contains settled transactions associated with a Merchant account.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\nA partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows instead of a dedicated type.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
})

export type ReportRunCsvSettlementSchema = Schema.Schema.Type<typeof ReportRunCsvSettlementSchema>

export const ReportRunCsvCustomSchema = Schema.Struct({
  transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the settlement and payout reports for the same event. Not the same as `payment_id` in the payments report — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the payments report.',
    }),
  ),
  related_transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'For refund and chargeback transactions, the ledger transaction ID of the original payment that this transaction reverses. Corresponds to `original_transaction_id` in the payout statement report.',
    }),
  ),
  transaction_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the transaction.' }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the order. An order is the top-level entity that groups one or more payment attempts against it. `order_id` is consistent across all report types and can be used to cross-reference between the payments report and the settlement or payout reports.',
    }),
  ),
  original_order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
    }),
  ),
  original_order_ext_ref: Schema.optionalKey(
    Schema.String.annotate({
      description: "Merchant's order identifier of the original order for external reference.",
    }),
  ),
  order_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the order.' }),
  ),
  order_channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Channel through which the order was created.\n\nThe value depends on the order source and integration. It may reflect platform-specific or externally provided values, so the set of returned values should not be treated as a fixed enum.',
    }),
  ),
  order_customer_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'Note added by the customer at the time of the order.' }),
  ),
  order_tip_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tip amount set at the order level.' }),
  ),
  order_created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the user who created the order.' }),
  ),
  payment_initiated_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of who initiated the payment.' }),
  ),
  order_line_items: Schema.optionalKey(
    Schema.String.annotate({ description: 'Line items included in the order, if any.' }),
  ),
  payout_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the payout that this transaction contributed to. Use to cross-reference with the payout statement report.',
    }),
  ),
  payout_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference of the payout transfer associated with the transaction.',
    }),
  ),
  invoice_reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'Invoice reference associated with the order, if any.' }),
  ),
  dispute_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the dispute, if applicable.',
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the merchant account.',
    }),
  ),
  account_balance: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Account balance at the time of the transaction.' }),
  ),
  started_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time the row's source record was started. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. This displayed value is separate from the report filter timeframe.",
    }),
  ),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time the order was created.' }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time the row's source record was last updated. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. This displayed value is separate from the report filter timeframe.",
    }),
  ),
  completed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time the row's source record was completed. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. This displayed value is separate from the report filter timeframe.",
    }),
  ),
  payment_created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Payment authorisation or creation timestamp for rows linked to a payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds and non-payment-related rows where no payment timestamp applies. This displayed value is separate from the report filter timeframe.',
    }),
  ),
  payment_captured_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Payment capture timestamp for rows linked to a captured payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds, non-payment-related rows, or payments not captured. This displayed value is separate from the report filter timeframe.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'SETTLEMENT',
      'RESERVE',
      'REFUND',
      'TOPUP',
      'TOPUP_RETURN',
      'CHARGEBACK',
      'CHARGEBACK_REVERSAL',
      'CREDIT_REIMBURSEMENT',
      'FEE',
      'PAYOUT',
      'TRANSFER',
      'REVOLUT_REFUND',
      'REVOLUT_FEE',
      'WRITE_OFF',
      'CHARGE',
    ]).annotate({
      description:
        'Type of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `SETTLEMENT` | Settlement of a payment into the merchant balance. |\n| `RESERVE` | Reserve entry holding funds on the merchant balance. |\n| `REFUND` | Refund entry reducing the merchant balance. |\n| `TOPUP` | Balance top-up entry. |\n| `TOPUP_RETURN` | Reversal of a top-up entry. |\n| `CHARGEBACK` | Dispute withdrawal from the merchant balance. |\n| `CHARGEBACK_REVERSAL` | Reversal of a previous chargeback. |\n| `CREDIT_REIMBURSEMENT` | Credit reimbursement entry. |\n| `FEE` | Fee charged against the merchant balance. |\n| `PAYOUT` | Payout-related ledger entry. |\n| `TRANSFER` | Balance transfer entry. |\n| `REVOLUT_REFUND` | Refund-related entry specific to Revolut internal flows. |\n| `REVOLUT_FEE` | Fee-related entry specific to Revolut internal flows. |\n| `WRITE_OFF` | Write-off entry. |\n| `CHARGE` | Charge entry posted to the merchant balance. |',
    }),
  ),
  legacy_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Legacy type value for backwards compatibility.' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the transaction.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the transaction.' }),
  ),
  merchant_order_ext_ref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the customer related to the order.',
    }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Total amount of the order.' })),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  settlement_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Total amount settled on the merchant's account." }),
  ),
  settlement_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Exchange rate applied if currency conversion occurred.',
    }),
  ),
  refunded_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount refunded for the order.' }),
  ),
  statement_descriptor: Schema.optionalKey(
    Schema.String.annotate({
      description: "Statement descriptor shown on the customer's bank statement.",
    }),
  ),
  tip_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tip amount included in the transaction.' }),
  ),
  surcharge_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Surcharge amount applied to the transaction. Omitted when no surcharge applies.',
    }),
  ),
  order_surcharge_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Surcharge amount set at the order level.' }),
  ),
  terminal_hardware_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the card reader hardware used, for in-person payments.',
    }),
  ),
  customer_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the customer.' }),
  ),
  customer_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email address of the customer.' }),
  ),
  customer_card_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Masked card number used for the payment.',
      jsonSchemaExamples: ['492942******5709'],
    }),
  ),
  customer_card_brand: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Card brand used for the payment. Derived from BIN data. Example values include `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`.',
      jsonSchemaExamples: ['VISA'],
    }),
  ),
  customer_card_type: Schema.optionalKey(
    Schema.Literals(['DEBIT', 'CREDIT', 'PREPAID', 'DEFERRED_DEBIT', 'CHARGE']).annotate({
      description:
        'Card funding type.\n\n| Value | Description |\n| ----- | ----------- |\n| `DEBIT` | Debit card. |\n| `CREDIT` | Credit card. |\n| `PREPAID` | Prepaid card. |\n| `DEFERRED_DEBIT` | Deferred debit card. |\n| `CHARGE` | Charge card. |',
    }),
  ),
  customer_card_category: Schema.optionalKey(
    Schema.Literals(['consumer', 'commercial']).annotate({
      description:
        'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `consumer` | Personal card. |\n| `commercial` | Business or corporate card. |',
    }),
  ),
  payment_method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payment method the customer used to pay for the order.',
      jsonSchemaExamples: ['CARD'],
    }),
  ),
  fee_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees).',
    }),
  ),
  fee_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  processing_fee_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees.",
    }),
  ),
  processing_fee_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  fx_fee_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Foreign exchange fee amount, if applicable.' }),
  ),
  fx_fee_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the FX fee.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  browser_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL where the customer initiated the payment.',
    }),
  ),
  beneficiary_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the beneficiary, for bank transfer payments.' }),
  ),
  beneficiary_account_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account number of the beneficiary, for bank transfer payments.',
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the location related to the transaction.',
    }),
  ),
  location_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the location related to the transaction.' }),
  ),
  order_custom_field_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a custom field set on the order.' }),
  ),
  order_custom_field_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of a custom field set on the order.' }),
  ),
  offline_payment_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'State of an offline payment, if applicable.' }),
  ),
  order_authorisation_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Authorisation type of the order, for example `FULL` or `PRE_AUTH`.',
    }),
  ),
}).annotate({
  description:
    "CSV output for `custom_report` report type. Contains settled and processing transactions with a configurable set of columns.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\nThe columns included in the response depend on the `options.columns` list specified in the request. If no columns list was provided, all available columns are included.\n\nCustom metadata columns can also be requested using the `metadata.` prefix, for example `metadata.custom_attribute`.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
})

export type ReportRunCsvCustomSchema = Schema.Schema.Type<typeof ReportRunCsvCustomSchema>

export const ReportRunCsvPaymentsSchema = Schema.Struct({
  payment_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the payment attempt in the acquiring system. Corresponds to `id` in the IC++ fee breakdown report for the same payment. Not the same as `transaction_id` in the settlement or payout reports — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the settlement or payout reports.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['PAYMENT', 'REFUND']).annotate({
      description:
        'Type of the payment.\n\n| Value | Description |\n| ----- | ----------- |\n| `PAYMENT` | A payment attempt made against the order. |\n| `REFUND` | A refund record reversing a previously completed payment. |',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the payment.' }),
  ),
  original_payment_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'For refunds, the acquiring ID of the original payment that this record reverses. Corresponds to `payment_id` on the original payment row. Populated only when `type` is `REFUND`.',
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the order associated with this payment. An order can have multiple payment attempts — for example, a retry after a declined payment. Use `order_id` to cross-reference with the settlement or payout reports.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['COMPLETED', 'FAILED', 'DECLINED', 'CANCELLED', 'PROCESSING']).annotate({
      description:
        'State of the payment.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMPLETED` | The payment completed successfully. |\n| `FAILED` | The payment failed during processing. |\n| `DECLINED` | The payment was rejected by the issuer or payment flow. |\n| `CANCELLED` | The payment was cancelled before completion. |\n| `PROCESSING` | The payment is still being processed. |',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason code for a failed or declined payment. Present only when `state` is `FAILED` or `DECLINED`.\n\nExample values: `INSUFFICIENT_FUNDS`, `DO_NOT_HONOUR`, `EXPIRED_CARD`, `INVALID_CVV`, `THREE_DS_CHALLENGE_FAILED`, `SUSPECTED_FRAUD`, `LOST_CARD`, `STOLEN_CARD`, `TECHNICAL_ERROR`.',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the payment.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the payment.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  surcharge_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Surcharge amount applied to the payment. Empty when no surcharge applies — this field is empty, not set to `0`.',
    }),
  ),
  tip_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tip amount included in the payment, if any.' }),
  ),
  refunded_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount refunded for the payment.' }),
  ),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time the payment was created.' }),
  ),
  captured_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time the payment was captured, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty when the payment has not been captured.',
    }),
  ),
  merchant_order_ext_ref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
    }),
  ),
  payment_method: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment method used.', jsonSchemaExamples: ['CARD'] }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the location where the payment was made.',
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the customer.',
    }),
  ),
  customer_card_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Masked card number used for the payment.',
      jsonSchemaExamples: ['492942******5709'],
    }),
  ),
  customer_card_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Country of the card used for the payment, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  customer_card_brand: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Card brand used for the payment. Derived from BIN data. Example values include `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`.',
      jsonSchemaExamples: ['VISA'],
    }),
  ),
  customer_card_type: Schema.optionalKey(
    Schema.Literals(['DEBIT', 'CREDIT', 'PREPAID', 'DEFERRED_DEBIT', 'CHARGE']).annotate({
      description:
        'Card funding type.\n\n| Value | Description |\n| ----- | ----------- |\n| `DEBIT` | Debit card. |\n| `CREDIT` | Credit card. |\n| `PREPAID` | Prepaid card. |\n| `DEFERRED_DEBIT` | Deferred debit card. |\n| `CHARGE` | Charge card. |',
    }),
  ),
  customer_card_category: Schema.optionalKey(
    Schema.Literals(['consumer', 'commercial']).annotate({
      description:
        'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `consumer` | Personal card. |\n| `commercial` | Business or corporate card. |',
    }),
  ),
  customer_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email address of the customer.' }),
  ),
  fee_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total fee amount charged for the payment. Omitted for failed and declined payments.',
    }),
  ),
  fee_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. Omitted for failed and declined payments.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
}).annotate({
  description:
    "CSV output for `payments_report` report type. Contains all payments including failed and declined ones.\n\nThe first row is a header row with column names. Subsequent rows contain payment data, one row per payment.\n\nFor failed and declined payments, `fee_amount` and `fee_currency` are omitted. For payments made without a card, card-related columns are omitted.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
})

export type ReportRunCsvPaymentsSchema = Schema.Schema.Type<typeof ReportRunCsvPaymentsSchema>

export const ReportRunCsvPayoutSchema = Schema.Struct({
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time the transaction was created.' }),
  ),
  completed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time the transaction was completed.' }),
  ),
  payout_affected_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time the payout was affected by this transaction.' }),
  ),
  affected_payout_amount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether this transaction contributed to the payout amount (`true`) or not (`false`).\n\n:::note\nDespite the name implying a monetary amount, this field is a boolean flag. The payout statement report only includes transactions where `affected_payout_amount` is `true` - transactions that did not affect the payout amount are excluded from the report.\n:::',
    }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the settlement report for the same event. Use `order_id` to cross-reference with the payments report.',
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the order associated with this transaction. Use `order_id` to cross-reference with the payments report or settlement report.',
    }),
  ),
  dispute_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the dispute associated with a chargeback or chargeback reversal transaction. Empty for rows not related to a dispute.',
    }),
  ),
  merchant_order_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'Settlement',
      'Refund',
      'External transfer money return',
      'Topup',
      'Topup Return',
      'Customer dispute - withdrawal',
      'Customer dispute - won',
      'Transfer from linked pocket',
      'Automatic negative balance recovery',
      'Payout',
      'Payout to an external account',
      'Transfer from linked pocket with FX',
      'Payout with FX',
      'Money reserve block',
      'Money reserve unblock',
      'IC++ post-billing fee',
      'Fee refund',
      'Unrecognised transaction',
      'Irreducible balance hold',
    ]).annotate({
      description:
        'Type of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `Settlement` | Settlement of a payment into the merchant balance. |\n| `Refund` | Refund entry reducing the merchant balance. |\n| `External transfer money return` | Return of an external transfer entry. |\n| `Topup` | Balance top-up entry. |\n| `Topup Return` | Reversal of a top-up entry. |\n| `Customer dispute - withdrawal` | Chargeback or dispute withdrawal from the merchant balance. |\n| `Customer dispute - won` | Reversal of a previous dispute withdrawal. |\n| `Transfer from linked pocket` | Transfer from a linked balance pocket. |\n| `Automatic negative balance recovery` | Automatic recovery entry for a negative balance. |\n| `Payout` | Payout-related ledger entry. |\n| `Payout to an external account` | Transfer of payout funds to an external account. |\n| `Transfer from linked pocket with FX` | Transfer from a linked pocket involving FX conversion. |\n| `Payout with FX` | Payout-related entry involving FX conversion. |\n| `Money reserve block` | Reserve block entry withholding funds. |\n| `Money reserve unblock` | Release of previously blocked reserve funds. |\n| `IC++ post-billing fee` | IC++ fee charged after billing. |\n| `Fee refund` | Reversal of a previously charged fee. |\n| `Unrecognised transaction` | Transaction that does not map to a more specific category. |\n| `Irreducible balance hold` | Temporary hold on the irreducible balance amount during payout processing. Only `PENDING` and `REVERTED` states are possible - this transaction never reaches `COMPLETED` state because it represents a temporary hold, not an actual transfer. |\n\n:::note [Irreducible balance hold lifecycle]\nThese transactions appear in pairs across consecutive payouts:\n\n- A `PENDING` row at payout time represents the current hold. Its `transaction_amount` is negative (funds held).\n- A `REVERTED` row at payout time represents the release of a hold placed at the previous payout. Its `transaction_amount` is positive (funds released).\n\nBoth rows have `affected_payout_amount` set to `true` - the hold directly reduces the payout amount by the irreducible balance amount.\n\nIf the merchant has not configured an irreducible balance, no rows of this type will appear in the report.\n:::',
    }),
  ),
  related_icpp_charge_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the IC++ charge related to the transaction, if applicable.',
    }),
  ),
  transaction_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Amount of the transaction in the transaction currency.',
    }),
  ),
  transaction_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  billing_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount of the transaction in the billing currency.' }),
  ),
  billing_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the billing amount.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['COMPLETED', 'PENDING', 'REVERTED', 'DECLINED', 'FAILED']).annotate({
      description:
        'State of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMPLETED` | The transaction has completed successfully. |\n| `PENDING` | The transaction is pending. |\n| `REVERTED` | The transaction has been reverted. Only applicable to `Irreducible balance hold` type transactions - the hold from a previous payout is released. |\n| `DECLINED` | The transaction was declined. Rare - only appears if a declined transaction affected the payout balance. |\n| `FAILED` | The transaction failed. Rare - only appears if a failed transaction affected the payout balance. |\n\n:::note\n`Irreducible balance hold` transactions can only have `PENDING` or `REVERTED` states. They never reach `COMPLETED` state because they represent a temporary hold on funds during the payout process, not an actual transfer.\n:::',
      jsonSchemaExamples: ['COMPLETED'],
    }),
  ),
  original_transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'For refunds and chargebacks, the ledger transaction ID of the original payment that this transaction reverses. Corresponds to `transaction_id` on the original settlement row. \n\n:::note\nPopulated only for reversal-type rows - for example, when `type` is `Refund` or `Customer dispute - withdrawal`.\n:::',
    }),
  ),
  original_transaction_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount of the original transaction.' }),
  ),
  original_transaction_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the original transaction.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  original_order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
    }),
  ),
  original_order_channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Channel through which the original order was created.\n\nThe value depends on the original order source and integration. It may reflect platform-specific or externally provided values, so the set of returned values should not be treated as a fixed enum.',
      jsonSchemaExamples: ['API'],
    }),
  ),
  original_merchant_order_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Merchant's order reference for the original order. The value of the `merchant_order_data.reference` field set when the original order was created.",
    }),
  ),
  fee_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total fee amount charged for the transaction.' }),
  ),
  fee_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  settlement_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Total amount settled on the merchant's account." }),
  ),
  settlement_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the location associated with the transaction.',
    }),
  ),
  location_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the location associated with the transaction.',
    }),
  ),
  submerchant_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the submerchant associated with the transaction.',
    }),
  ),
  payout_transfer_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reference of the bank transfer for this payout. This value is the same across all rows in the report, as each report covers a single payout.',
    }),
  ),
  payout_total_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total amount of this payout. This value is the same across all rows in the report, as each report covers a single payout.',
    }),
  ),
  payout_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time the payout covered by this report was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. This value is the same across all rows in the report, as each report covers a single payout.',
    }),
  ),
}).annotate({
  description:
    "CSV output for `payout_statement_report` report type. Contains all transactions that contributed to a specific payout.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
})

export type ReportRunCsvPayoutSchema = Schema.Schema.Type<typeof ReportRunCsvPayoutSchema>

export const ReportRunCsvIcppSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the payment in the acquiring system. Corresponds to `payment_id` in the payments report for the same payment.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time the payment was created.' }),
  ),
  operation: Schema.optionalKey(
    Schema.Literals(['SALE', 'REFUND', 'DISPUTE']).annotate({
      description:
        'Type of the IC++ transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `SALE` | Fee breakdown for a payment sale. |\n| `REFUND` | Fee breakdown for a refund. |\n| `DISPUTE` | Fee breakdown for a dispute-related transaction. |',
    }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Transaction amount.' })),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  settlement_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Amount settled on the merchant's account." }),
  ),
  settlement_currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  payment_method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Payment method used. Returns `REVOLUT_PAY` for Revolut Pay, or the card scheme name for card payments.',
      jsonSchemaExamples: ['REVOLUT_PAY'],
    }),
  ),
  card_scheme: Schema.optionalKey(
    Schema.String.annotate({ description: 'Card BIN scheme.', jsonSchemaExamples: ['VISA'] }),
  ),
  card_funding: Schema.optionalKey(
    Schema.String.annotate({ description: 'Card funding type.', jsonSchemaExamples: ['DEBIT'] }),
  ),
  order_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the order.' }),
  ),
  order_merchant_external_ref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
    }),
  ),
  original_operation_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'For refunds and disputes, the acquiring ID of the original payment. Corresponds to `original_payment_id` in the payments report.',
    }),
  ),
  acquiring_fee_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'IC++ acquiring markup fee component.' }),
  ),
  card_interchange_fee_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interchange fee component. Omitted for Revolut Pay transactions.',
    }),
  ),
  card_scheme_fee_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Card scheme fee component. Omitted for Revolut Pay transactions.',
    }),
  ),
  card_type: Schema.optionalKey(
    Schema.Literals(['COMMERCIAL', 'CONSUMER']).annotate({
      description:
        'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMMERCIAL` | Business or corporate card. |\n| `CONSUMER` | Personal card. |',
    }),
  ),
  order_channel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Channel through which the order was created.',
      jsonSchemaExamples: ['API'],
    }),
  ),
  card_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Country of the card, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
}).annotate({
  description:
    "CSV output for `icpp_fee_breakdown_report` report type. Contains IC++ fee components broken down per transaction for a specific IC++ charge.\n\nThe first row is a header row with column names. Subsequent rows contain one row per transaction.\n\n`card_interchange_fee_amount` and `card_scheme_fee_amount` are omitted for Revolut Pay transactions.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n\n`payment_method` in this report returns `REVOLUT_PAY` for Revolut Pay transactions. Other reports use `PAY_WITH_REVOLUT` for the same payment method.\n:::",
})

export type ReportRunCsvIcppSchema = Schema.Schema.Type<typeof ReportRunCsvIcppSchema>

export const WebhookIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the webhook.',
})

export type WebhookIdSchema = Schema.Schema.Type<typeof WebhookIdSchema>

export const WebhookUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.isPattern(/^https?:\/{2}.+/),
  Schema.makeFilter((input) => [...input].length <= 2000, {
    expected: 'a string of at most 2000 characters',
  }),
).annotate({
  description:
    "Your webhook's URL to which event notifications will be sent. \n\nMust be a valid HTTP or HTTPS URL, capable of receiving `POST` requests.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
})

export type WebhookUrlSchema = Schema.Schema.Type<typeof WebhookUrlSchema>

export const WebhookEventsSchema = Schema.Array(
  Schema.Literals([
    'ORDER_COMPLETED',
    'ORDER_AUTHORISED',
    'ORDER_CANCELLED',
    'ORDER_FAILED',
    'ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED',
    'ORDER_INCREMENTAL_AUTHORISATION_DECLINED',
    'ORDER_INCREMENTAL_AUTHORISATION_FAILED',
    'ORDER_PAYMENT_AUTHENTICATION_CHALLENGED',
    'ORDER_PAYMENT_AUTHENTICATED',
    'ORDER_PAYMENT_AUTHORISATION_STARTED',
    'ORDER_PAYMENT_DECLINED',
    'ORDER_PAYMENT_FAILED',
    'SUBSCRIPTION_INITIATED',
    'SUBSCRIPTION_FINISHED',
    'SUBSCRIPTION_CANCELLED',
    'SUBSCRIPTION_OVERDUE',
    'PAYOUT_INITIATED',
    'PAYOUT_COMPLETED',
    'PAYOUT_FAILED',
    'DISPUTE_ACTION_REQUIRED',
    'DISPUTE_UNDER_REVIEW',
    'DISPUTE_WON',
    'DISPUTE_LOST',
    'DISBURSEMENT_COMPLETED',
    'DISBURSEMENT_DECLINED',
    'DISBURSEMENT_REFUND_COMPLETED',
  ]).annotate({ description: 'The available event types your can listen to.' }),
)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      'List of event types that the webhook is configured to listen to.\n\nEach event is related to status changes of a specific object in the Merchant API:\n\n  | Object | Event types |\n  | --------- | ----------- |\n  | `Order`   | <ul> <li>`ORDER_COMPLETED`</li> <li>`ORDER_AUTHORISED`</li> <li>`ORDER_CANCELLED`</li> <li>`ORDER_FAILED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_DECLINED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_FAILED`</li> </ul> |\n  | `Payment` | <ul> <li>`ORDER_PAYMENT_AUTHENTICATION_CHALLENGED`</li> <li>`ORDER_PAYMENT_AUTHENTICATED`</li> <li>`ORDER_PAYMENT_AUTHORISATION_STARTED`</li> <li>`ORDER_PAYMENT_DECLINED`</li> <li>`ORDER_PAYMENT_FAILED`</li> </ul> |\n  | `Subscription`  | <ul> <li>`SUBSCRIPTION_INITIATED`</li> <li>`SUBSCRIPTION_FINISHED`</li> <li>`SUBSCRIPTION_CANCELLED`</li> <li>`SUBSCRIPTION_OVERDUE`</li></ul> |\n  | `Payout`  | <ul> <li>`PAYOUT_INITIATED`</li> <li>`PAYOUT_COMPLETED`</li> <li>`PAYOUT_FAILED`</li> </ul> |\n  | `Dispute`  | <ul> <li>`DISPUTE_ACTION_REQUIRED`</li> <li>`DISPUTE_UNDER_REVIEW`</li> <li>`DISPUTE_WON`</li> <li>`DISPUTE_LOST`</li></ul> |\n  | `Disbursement`  | <ul> <li>`DISBURSEMENT_COMPLETED`</li> <li>`DISBURSEMENT_DECLINED`</li> </ul> |\n  | `Disbursement refund`  | <ul> <li>`DISBURSEMENT_REFUND_COMPLETED`</li> </ul> |',
  })

export type WebhookEventsSchema = Schema.Schema.Type<typeof WebhookEventsSchema>

export const WebhookSigningSecretSchema = Schema.String.annotate({
  description:
    "The signing secret for the webhook. Use it to verify the signature for the webhook request's payload.",
})

export type WebhookSigningSecretSchema = Schema.Schema.Type<typeof WebhookSigningSecretSchema>

export const WebhookV2Schema = Schema.Struct({
  id: WebhookIdSchema,
  url: WebhookUrlSchema,
  events: WebhookEventsSchema,
  signing_secret: WebhookSigningSecretSchema,
}).annotate({
  description:
    'A webhook object.\n\nUnlike the legacy API, `signing_secret` is included in all webhook responses, not only on creation.',
})

export type WebhookV2Schema = Schema.Schema.Type<typeof WebhookV2Schema>

export const WebhooksSchema = Schema.Struct({
  webhooks: Schema.Array(WebhookV2Schema)
    .check(Schema.isMaxLength(10))
    .annotate({ description: 'List of webhooks.' }),
}).annotate({ description: 'A list of configured webhooks for the merchant.' })

export type WebhooksSchema = Schema.Schema.Type<typeof WebhooksSchema>

export const WebhookCreationSchema = Schema.Struct({
  url: WebhookUrlSchema,
  events: WebhookEventsSchema,
}).annotate({
  description:
    'Request body for creating or updating a webhook, including the endpoint URL and subscribed events.',
})

export type WebhookCreationSchema = Schema.Schema.Type<typeof WebhookCreationSchema>

export const WebhookUpdateSchema = Schema.Struct({
  url: Schema.optionalKey(WebhookUrlSchema),
  events: Schema.optionalKey(WebhookEventsSchema),
}).annotate({
  description:
    'The request body for updating a webhook.\n\nAll fields are optional. Only the fields provided in the request will be updated.',
})

export type WebhookUpdateSchema = Schema.Schema.Type<typeof WebhookUpdateSchema>

export const SynchronousWebhookSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the synchronous webhook object.',
  }),
  signing_key: Schema.String.check(Schema.isPattern(/^swsk_[a-zA-Z0-9]{32}$/)).annotate({
    description:
      'A randomly generated signing key, which can be used by merchants to authenticate requests from Revolut by verifying the signature. For more information, see: [Payload Signature](https://developer.revolut.com/docs/api/merchant#authentication).',
  }),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.isPattern(/^https:\/{2}.+/),
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({
    description:
      'The valid URL of the endpoint, that uses HTTPS URL schema. Revolut sends the shipping address of the customer to this URL for validation.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
  }),
  event_type: Schema.Literal('fast_checkout.validate_address').annotate({
    description:
      'Type of event this synchronous webhook is configured for.\n\n:::note\nAt the moment, synchronous webhooks only support address validation events. \n:::',
  }),
  location_id: Schema.optionalKey(LocationIdSchema),
}).annotate({
  description:
    'A synchronous webhook configuration for real-time address validation during fast checkout.',
})

export type SynchronousWebhookSchema = Schema.Schema.Type<typeof SynchronousWebhookSchema>

export const SynchronousWebhookCreationSchema = Schema.Struct({
  event_type: Schema.Literal('fast_checkout.validate_address').annotate({
    description:
      'Type of event this synchronous webhook is configured for.\n\n:::note\nAt the moment, synchronous webhooks only support address validation events. \n:::',
  }),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.isPattern(/^https:\/{2}.+/),
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({
    description:
      'The valid URL of the endpoint, that uses HTTPS URL schema. Revolut sends the shipping address of the customer to this URL for validation.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
  }),
  location_id: Schema.optionalKey(LocationIdSchema),
}).annotate({
  description:
    'The `SynchronousWebhook` object allows merchants to register endpoints on their backend for receiving predefined event types. Currently, only address validation events are available.\n\nIn addition, merchants can specify locations representing their online stores, enabling them to set up different webhooks for different stores.',
})

export type SynchronousWebhookCreationSchema = Schema.Schema.Type<
  typeof SynchronousWebhookCreationSchema
>

export const LocationNameSchema = Schema.String.annotate({
  description:
    "Name of the location. \n\n:::warning\nThe `name` parameter's value must be unique across all locations.\n:::",
})

export type LocationNameSchema = Schema.Schema.Type<typeof LocationNameSchema>

export const LocationTypeSchema = Schema.Literals(['online', 'physical']).annotate({
  description:
    'Type of the location.\n\n| Value | Description |\n| ----- | ----------- |\n| `online` | Represents an online store. |\n| `physical` | Represents a physical point of sale. |',
})

export type LocationTypeSchema = Schema.Schema.Type<typeof LocationTypeSchema>

export const LocationOnlineDetailsSchema = Schema.Struct({
  domain: Schema.String.annotate({
    description: 'Domain address of the location. Required for online locations.',
  }),
}).annotate({ description: 'Additional details of the location.' })

export type LocationOnlineDetailsSchema = Schema.Schema.Type<typeof LocationOnlineDetailsSchema>

export const LocationOnlineSchema = Schema.Struct({
  id: LocationIdSchema,
  name: LocationNameSchema,
  type: LocationTypeSchema,
  details: LocationOnlineDetailsSchema,
}).annotate({
  description: 'An online merchant location, including its ID, name, type, and details.',
})

export type LocationOnlineSchema = Schema.Schema.Type<typeof LocationOnlineSchema>

export const GeoLocationSchema = Schema.Struct({
  lat: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-90),
    Schema.isLessThanOrEqualTo(90),
  ).annotate({ description: 'The latitude of the location, in decimal degrees.' }),
  lon: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-180),
    Schema.isLessThanOrEqualTo(180),
  ).annotate({ description: 'The longitude of the location, in decimal degrees.' }),
}).annotate({ description: 'Coordinates of the location.' })

export type GeoLocationSchema = Schema.Schema.Type<typeof GeoLocationSchema>

export const DayOpeningHoursSchema = Schema.Array(
  Schema.Struct({
    from: Schema.String.check(
      Schema.isPattern(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ),
    ).annotate({
      description:
        'The local time when the interval begins.\n\n:::note\nThe format is `hh:mm[:ss]`; seconds are optional and must be `00` if provided.\n:::',
      jsonSchemaExamples: ['09:00:00'],
    }),
    to: Schema.String.check(
      Schema.isPattern(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ),
    ).annotate({
      description:
        'The local time when the interval ends.\n\n:::note\nThe format is `hh:mm[:ss]`; seconds are optional and must be `00` if provided.\n:::',
      jsonSchemaExamples: ['18:00:00'],
    }),
  }),
).annotate({
  description:
    'A list of one or more time intervals for a single day. \n\nA day can have multiple intervals (e.g., closing for a lunch break).',
})

export type DayOpeningHoursSchema = Schema.Schema.Type<typeof DayOpeningHoursSchema>

export const OpeningHoursSchema = Schema.Struct({
  monday: Schema.optionalKey(
    DayOpeningHoursSchema.annotate({ description: 'Opening hours for Monday.' }),
  ),
  tuesday: Schema.optionalKey(
    DayOpeningHoursSchema.annotate({ description: 'Opening hours for Tuesday.' }),
  ),
  wednesday: Schema.optionalKey(
    DayOpeningHoursSchema.annotate({ description: 'Opening hours for Wednesday.' }),
  ),
  thursday: Schema.optionalKey(
    DayOpeningHoursSchema.annotate({ description: 'Opening hours for Thursday.' }),
  ),
  friday: Schema.optionalKey(
    DayOpeningHoursSchema.annotate({ description: 'Opening hours for Friday.' }),
  ),
  saturday: Schema.optionalKey(
    DayOpeningHoursSchema.annotate({ description: 'Opening hours for Saturday.' }),
  ),
  sunday: Schema.optionalKey(
    DayOpeningHoursSchema.annotate({ description: 'Opening hours for Sunday.' }),
  ),
}).annotate({
  description:
    'An object containing the opening hours for each day of the week.\n\nA day can have multiple intervals (e.g., closing for a lunch break).',
})

export type OpeningHoursSchema = Schema.Schema.Type<typeof OpeningHoursSchema>

export const LocationPhysicalDetailsSchema = Schema.Struct({
  address: AddressV3Schema,
  geo_location: Schema.optionalKey(GeoLocationSchema),
  opening_hours: OpeningHoursSchema,
}).annotate({
  description:
    'Additional details of a physical location, as returned in API responses.\n\n:::note\nThe `geo_location` field may be absent for locations created outside the API, for example in the Revolut Dashboard.\n:::',
})

export type LocationPhysicalDetailsSchema = Schema.Schema.Type<typeof LocationPhysicalDetailsSchema>

export const LocationPhysicalSchema = Schema.Struct({
  id: LocationIdSchema,
  name: LocationNameSchema,
  type: LocationTypeSchema,
  details: LocationPhysicalDetailsSchema,
}).annotate({
  description: 'A physical merchant location, including its ID, name, type, and details.',
})

export type LocationPhysicalSchema = Schema.Schema.Type<typeof LocationPhysicalSchema>

export const LocationSchema = Schema.Union([
  (() => {
    const M0 = LocationOnlineSchema
    const M1 = Schema.Struct({ type: Schema.Literal('online') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = LocationPhysicalSchema
    const M1 = Schema.Struct({ type: Schema.Literal('physical') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: 'Location object represents merchant locations depending on type.' })

export type LocationSchema = Schema.Schema.Type<typeof LocationSchema>

export const LocationCreationOnlineSchema = Schema.Struct({
  name: LocationNameSchema,
  type: LocationTypeSchema,
  details: LocationOnlineDetailsSchema,
}).annotate({ description: 'Request body for creating an online merchant location.' })

export type LocationCreationOnlineSchema = Schema.Schema.Type<typeof LocationCreationOnlineSchema>

export const LocationCreationPhysicalDetailsSchema = Schema.Struct({
  address: AddressV3Schema,
  geo_location: GeoLocationSchema,
  opening_hours: OpeningHoursSchema,
}).annotate({
  description: 'Additional details of the physical location to create. All fields are required.',
})

export type LocationCreationPhysicalDetailsSchema = Schema.Schema.Type<
  typeof LocationCreationPhysicalDetailsSchema
>

export const LocationCreationPhysicalSchema = Schema.Struct({
  name: LocationNameSchema,
  type: LocationTypeSchema,
  details: LocationCreationPhysicalDetailsSchema,
}).annotate({ description: 'Request body for creating a physical merchant location.' })

export type LocationCreationPhysicalSchema = Schema.Schema.Type<
  typeof LocationCreationPhysicalSchema
>

export const LocationCreationSchema = Schema.Union([
  (() => {
    const M0 = LocationCreationOnlineSchema
    const M1 = Schema.Struct({ type: Schema.Literal('online') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = LocationCreationPhysicalSchema
    const M1 = Schema.Struct({ type: Schema.Literal('physical') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'Request body for creating a location. The structure of the `details` object depends on the `type` of the location.',
})

export type LocationCreationSchema = Schema.Schema.Type<typeof LocationCreationSchema>

export const LocationUpdateOnlineDetailsSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Domain address of the location.' }),
  ),
}).annotate({
  description:
    'Additional details of the online location to update. Only the fields provided in the request are updated; any omitted fields retain their current values.',
})

export type LocationUpdateOnlineDetailsSchema = Schema.Schema.Type<
  typeof LocationUpdateOnlineDetailsSchema
>

export const LocationUpdateOnlineSchema = Schema.Struct({
  name: Schema.optionalKey(LocationNameSchema),
  type: Schema.Literal('online').annotate({ description: 'Type of the location to update.' }),
  details: Schema.optionalKey(LocationUpdateOnlineDetailsSchema),
}).annotate({ description: 'Request body for updating an online merchant location.' })

export type LocationUpdateOnlineSchema = Schema.Schema.Type<typeof LocationUpdateOnlineSchema>

export const LocationUpdatePhysicalDetailsSchema = Schema.Struct({
  address: Schema.optionalKey(AddressV3Schema),
  geo_location: Schema.optionalKey(GeoLocationSchema),
  opening_hours: Schema.optionalKey(OpeningHoursSchema),
}).annotate({
  description:
    'Additional details of the physical location to update. Only the fields provided in the request are updated; any omitted fields retain their current values.\n\nEach provided object replaces the stored value in full. For example, an `opening_hours` update replaces the complete weekly schedule; days not included in the request are removed.',
})

export type LocationUpdatePhysicalDetailsSchema = Schema.Schema.Type<
  typeof LocationUpdatePhysicalDetailsSchema
>

export const LocationUpdatePhysicalSchema = Schema.Struct({
  name: Schema.optionalKey(LocationNameSchema),
  type: Schema.Literal('physical').annotate({ description: 'Type of the location to update.' }),
  details: Schema.optionalKey(LocationUpdatePhysicalDetailsSchema),
}).annotate({ description: 'Request body for updating a physical merchant location.' })

export type LocationUpdatePhysicalSchema = Schema.Schema.Type<typeof LocationUpdatePhysicalSchema>

export const LocationUpdateSchema = Schema.Union([
  (() => {
    const M0 = LocationUpdateOnlineSchema
    const M1 = Schema.Struct({ type: Schema.Literal('online') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = LocationUpdatePhysicalSchema
    const M1 = Schema.Struct({ type: Schema.Literal('physical') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({
  description:
    'Request body for updating a location. The structure of the `details` object depends on the `type` of the location.',
})

export type LocationUpdateSchema = Schema.Schema.Type<typeof LocationUpdateSchema>

export const TerminalOperationModeSchema = Schema.Literals(['pos', 'payment_acceptance']).annotate({
  description:
    'The operation mode of the terminal.\n\n  | Value | Description |\n|-------|-------------|\n| `pos` | Returns only terminals in Pay at Counter mode |\n| `payment_acceptance` | Returns only terminals in standard checkout mode |',
})

export type TerminalOperationModeSchema = Schema.Schema.Type<typeof TerminalOperationModeSchema>

export const TerminalIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The unique identifier of the terminal.',
})

export type TerminalIdSchema = Schema.Schema.Type<typeof TerminalIdSchema>

export const TerminalNameSchema = Schema.String.annotate({
  description: 'The name of the terminal device.',
})

export type TerminalNameSchema = Schema.Schema.Type<typeof TerminalNameSchema>

export const TerminalTypeSchema = Schema.Literals([
  'youtransactor_ucube_touch',
  'newland_n950',
  'newland_n750',
  'newland_r25p',
]).annotate({ description: 'The hardware type/model of the terminal device.' })

export type TerminalTypeSchema = Schema.Schema.Type<typeof TerminalTypeSchema>

export const TerminalSerialNumberSchema = Schema.String.annotate({
  description: 'The serial number of the terminal device.',
  jsonSchemaExamples: ['RT-00123456'],
})

export type TerminalSerialNumberSchema = Schema.Schema.Type<typeof TerminalSerialNumberSchema>

export const TerminalBatteryLevelSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
).annotate({ description: 'The current battery level of the terminal as a percentage (0-100).' })

export type TerminalBatteryLevelSchema = Schema.Schema.Type<typeof TerminalBatteryLevelSchema>

export const TerminalOnlineSchema = Schema.Boolean.annotate({
  description:
    'Indicates whether the terminal is currently online and connected.\n\n| Value | Description |\n|-------|-------------|\n| `true` | Terminal is online and available |\n| `false` | Terminal is offline |',
})

export type TerminalOnlineSchema = Schema.Schema.Type<typeof TerminalOnlineSchema>

export const TerminalLastOnlineAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'The date and time when the terminal was last seen online.' })

export type TerminalLastOnlineAtSchema = Schema.Schema.Type<typeof TerminalLastOnlineAtSchema>

export const TerminalDeviceIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The unique identifier of the Revolut app installed on the terminal, assigned during device pairing. Only returned for Newland terminal types.',
})

export type TerminalDeviceIdSchema = Schema.Schema.Type<typeof TerminalDeviceIdSchema>

export const TerminalSchema = Schema.Struct({
  id: TerminalIdSchema,
  name: Schema.optionalKey(TerminalNameSchema),
  type: TerminalTypeSchema,
  serial_number: TerminalSerialNumberSchema,
  battery_level: Schema.optionalKey(TerminalBatteryLevelSchema),
  online: TerminalOnlineSchema,
  last_online_at: Schema.optionalKey(TerminalLastOnlineAtSchema),
  device_id: Schema.optionalKey(TerminalDeviceIdSchema),
}).annotate({ description: 'Represents a Revolut Terminal device.' })

export type TerminalSchema = Schema.Schema.Type<typeof TerminalSchema>

export const TerminalsSchema = Schema.Array(TerminalSchema).annotate({
  description: 'List of terminal devices.',
})

export type TerminalsSchema = Schema.Schema.Type<typeof TerminalsSchema>

export const TerminalsResponseSchema = Schema.Struct({ terminals: TerminalsSchema }).annotate({
  description: 'Response containing a list of terminals.',
})

export type TerminalsResponseSchema = Schema.Schema.Type<typeof TerminalsResponseSchema>

export const PaymentIntentAmountSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'The payment amount expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
  })

export type PaymentIntentAmountSchema = Schema.Schema.Type<typeof PaymentIntentAmountSchema>

export const PaymentIntentCreationSchema = Schema.Struct({
  amount: PaymentIntentAmountSchema,
  terminal_id: TerminalIdSchema,
}).annotate({ description: 'Request body for creating a payment intent to push to a terminal.' })

export type PaymentIntentCreationSchema = Schema.Schema.Type<typeof PaymentIntentCreationSchema>

export const PaymentIntentIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The unique identifier of the payment intent.',
})

export type PaymentIntentIdSchema = Schema.Schema.Type<typeof PaymentIntentIdSchema>

export const PaymentIntentStateSchema = Schema.Literals([
  'pending',
  'processing',
  'completed',
  'cancelled',
  'failed',
]).annotate({
  description:
    'The current state of the payment intent.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Payment intent created and sent to terminal, customer has not yet started interacting |\n| `processing` | Customer is actively interacting with the terminal (e.g., inserting card, entering PIN) |\n| `completed` | Payment authorization is complete, includes a `payment_id` in the response |\n| `cancelled` | Payment intent was cancelled (by system or customer) |\n| `failed` | Payment intent failed due to technical issues (timeout, terminal unavailable, network error) |',
})

export type PaymentIntentStateSchema = Schema.Schema.Type<typeof PaymentIntentStateSchema>

export const PaymentIntentSchema = Schema.Struct({
  id: PaymentIntentIdSchema,
  state: PaymentIntentStateSchema,
  terminal_id: TerminalIdSchema,
  order_id: OrderIdSchema,
  payment_id: Schema.optionalKey(PaymentIdSchema),
  amount: PaymentIntentAmountSchema,
  currency: CurrencySchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the payment intent was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the payment intent was last updated.' }),
}).annotate({
  description:
    'Represents a payment intent that has been pushed to a Revolut Terminal device.\n\nWhen the payment intent reaches `completed` state, it includes a `payment_id` that can be used to [retrieve the final payment status](https://developer.revolut.com/docs/api/merchant#retrieve-payment-details).',
})

export type PaymentIntentSchema = Schema.Schema.Type<typeof PaymentIntentSchema>

export const WebhookCallbackEventSchema = Schema.Literals([
  'ORDER_COMPLETED',
  'ORDER_AUTHORISED',
  'ORDER_CANCELLED',
  'ORDER_FAILED',
  'ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED',
  'ORDER_INCREMENTAL_AUTHORISATION_DECLINED',
  'ORDER_INCREMENTAL_AUTHORISATION_FAILED',
  'ORDER_PAYMENT_AUTHENTICATION_CHALLENGED',
  'ORDER_PAYMENT_AUTHENTICATED',
  'ORDER_PAYMENT_AUTHORISATION_STARTED',
  'ORDER_PAYMENT_DECLINED',
  'ORDER_PAYMENT_FAILED',
  'SUBSCRIPTION_INITIATED',
  'SUBSCRIPTION_FINISHED',
  'SUBSCRIPTION_CANCELLED',
  'SUBSCRIPTION_OVERDUE',
  'PAYOUT_INITIATED',
  'PAYOUT_COMPLETED',
  'PAYOUT_FAILED',
  'DISPUTE_ACTION_REQUIRED',
  'DISPUTE_UNDER_REVIEW',
  'DISPUTE_WON',
  'DISPUTE_LOST',
  'DISBURSEMENT_COMPLETED',
  'DISBURSEMENT_DECLINED',
  'DISBURSEMENT_REFUND_COMPLETED',
]).annotate({
  description:
    "The event type of the webhook notification that's sent by Revolut to your webhook URL.\n\nEach event is related to status changes of a specific object in the Merchant API:\n\n  | Object | Event types |\n  | --------- | ----------- |\n  | `Order`   | <ul> <li>`ORDER_COMPLETED`</li> <li>`ORDER_AUTHORISED`</li> <li>`ORDER_CANCELLED`</li> <li>`ORDER_FAILED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_DECLINED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_FAILED`</li> </ul> |\n  | `Payment` | <ul> <li>`ORDER_PAYMENT_AUTHENTICATION_CHALLENGED`</li> <li>`ORDER_PAYMENT_AUTHENTICATED`</li> <li>`ORDER_PAYMENT_AUTHORISATION_STARTED`</li> <li>`ORDER_PAYMENT_DECLINED`</li> <li>`ORDER_PAYMENT_FAILED`</li> </ul> |\n  | `Subscription`  | <ul> <li>`SUBSCRIPTION_INITIATED`</li> <li>`SUBSCRIPTION_FINISHED`</li> <li>`SUBSCRIPTION_CANCELLED`</li> <li>`SUBSCRIPTION_OVERDUE`</li></ul> |\n  | `Payout`  | <ul> <li>`PAYOUT_INITIATED`</li> <li>`PAYOUT_COMPLETED`</li> <li>`PAYOUT_FAILED`</li> </ul> |\n  | `Dispute`  | <ul> <li>`DISPUTE_ACTION_REQUIRED`</li> <li>`DISPUTE_UNDER_REVIEW`</li> <li>`DISPUTE_WON`</li> <li>`DISPUTE_LOST`</li></ul> |\n  | `Disbursement`  | <ul> <li>`DISBURSEMENT_COMPLETED`</li> <li>`DISBURSEMENT_DECLINED`</li> </ul> |\n  | `Disbursement refund`  | <ul> <li>`DISBURSEMENT_REFUND_COMPLETED`</li> </ul> |",
})

export type WebhookCallbackEventSchema = Schema.Schema.Type<typeof WebhookCallbackEventSchema>

export const WebhookOrderEventSchema = Schema.Struct({
  event: WebhookCallbackEventSchema,
  order_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the order the event is related to.',
  }),
  merchant_order_ext_ref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The information sent during order creation in the\n`merchant_order_data.reference` field.',
    }),
  ),
  incremental_authorisation_ext_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference sent in the `reference` field of the [Increment authorisation](https://developer.revolut.com/docs/api/merchant#increment-authorisation) request. Only present for incremental authorisation events.',
    }),
  ),
}).annotate({
  description:
    'A webhook event payload for order-related events, including the order ID and optional reference fields.',
})

export type WebhookOrderEventSchema = Schema.Schema.Type<typeof WebhookOrderEventSchema>

export const WebhookSubscriptionEventSchema = Schema.Struct({
  event: WebhookCallbackEventSchema,
  subscription_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the subscription the event is related to.',
  }),
  external_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The information sent in the `external_reference` field of the [Create a subscription](https://developer.revolut.com/docs/api/merchant#create-subscription) request.',
    }),
  ),
}).annotate({
  description:
    'A webhook event payload for subscription-related events, including the subscription ID and external reference.',
})

export type WebhookSubscriptionEventSchema = Schema.Schema.Type<
  typeof WebhookSubscriptionEventSchema
>

export const WebhookPayoutEventSchema = Schema.Struct({
  event: WebhookCallbackEventSchema,
  payout_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the payout the event is related to.',
  }),
}).annotate({
  description: 'A webhook event payload for payout-related events, including the payout ID.',
})

export type WebhookPayoutEventSchema = Schema.Schema.Type<typeof WebhookPayoutEventSchema>

export const WebhookDisputeEventSchema = Schema.Struct({
  event: WebhookCallbackEventSchema,
  dispute_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the dispute the event is related to.',
  }),
}).annotate({
  description: 'A webhook event payload for dispute-related events, including the dispute ID.',
})

export type WebhookDisputeEventSchema = Schema.Schema.Type<typeof WebhookDisputeEventSchema>

export const DisbursementReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({
  description:
    'A custom reference for the disbursement, useful for reconciliation. For example, a withdrawal ID from your system.',
})

export type DisbursementReferenceSchema = Schema.Schema.Type<typeof DisbursementReferenceSchema>

export const WebhookDisbursementEventSchema = Schema.Struct({
  event: WebhookCallbackEventSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the disbursement the event is related to.',
  }),
  reference: Schema.optionalKey(DisbursementReferenceSchema),
}).annotate({
  description:
    'A webhook event payload for disbursement-related events, including the disbursement ID.',
})

export type WebhookDisbursementEventSchema = Schema.Schema.Type<
  typeof WebhookDisbursementEventSchema
>

export const WebhookDisbursementRefundEventSchema = Schema.Struct({
  event: WebhookCallbackEventSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the disbursement refund the event is related to.',
  }),
  original_disbursement_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the disbursement that was refunded.',
  }),
  original_reference: Schema.optionalKey(DisbursementReferenceSchema),
}).annotate({
  description:
    'A webhook event payload for disbursement-refund-related events, including the disbursement refund ID.',
})

export type WebhookDisbursementRefundEventSchema = Schema.Schema.Type<
  typeof WebhookDisbursementRefundEventSchema
>
