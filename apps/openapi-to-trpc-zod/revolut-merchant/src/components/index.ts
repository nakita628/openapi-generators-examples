import * as z from 'zod'

export const MerchantOrderExternalReferenceSchema = z
  .string()
  .meta({
    description:
      'Merchant order ID for external reference.\n\nUse this field to set the ID that your own system can use to easily track orders.',
  })

export type MerchantOrderExternalReferenceSchema = z.infer<
  typeof MerchantOrderExternalReferenceSchema
>

export const OrderStateSchema = z
  .enum(['pending', 'processing', 'authorised', 'completed', 'cancelled', 'failed'])
  .meta({
    description:
      'The state of the order in its lifecycle.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Order created, awaiting payment |\n| `processing` | Payment is being processed |\n| `authorised` | Payment authorised but not yet captured (for manual capture) |\n| `completed` | Payment successfully captured and settled |\n| `cancelled` | Order was cancelled |\n| `failed` | Payment failed |\n\n:::info\nFor more information, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle)\n:::',
    examples: ['authorised'],
  })

export type OrderStateSchema = z.infer<typeof OrderStateSchema>

export const OrderIdSchema = z
  .uuid()
  .meta({
    description:
      'Permanent order ID used to retrieve, capture, cancel, or refund an order after authorization.',
  })

export type OrderIdSchema = z.infer<typeof OrderIdSchema>

export const OrderTokenSchema = z
  .string()
  .meta({
    description:
      'Temporary ID for the order, which expires when the payment is authorised.\n\nThe order `token` is used for [token-based initialisation](https://developer.revolut.com/docs/sdks/merchant-web-sdk/initialisation/token-based), and is returned by the `createOrder` callback in the following payment methods:\n\n- [Embedded Checkout](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/embedded-checkout#embeddedcheckoutoptions-interface)\n- [Revolut Pay](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/revolut-pay#widgetpaymentsrevolutpayoptions)\n- [Apple Pay and Google Pay](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/apple-pay-google-pay#paymentrequestoptions-interface)\n- [Pay by Bank](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/pay-by-bank#paybybankoptions-interface)',
  })

export type OrderTokenSchema = z.infer<typeof OrderTokenSchema>

export const OrderTypeV2Schema = z
  .enum([
    'payment',
    'payment_request',
    'refund',
    'chargeback',
    'chargeback_reversal',
    'credit_reimbursement',
  ])
  .meta({ description: 'The type of the order.' })

export type OrderTypeV2Schema = z.infer<typeof OrderTypeV2Schema>

export const OrderAmountV2Schema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      "The order total expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\n- Conversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n- If `line_items` are provided, the order `amount` must equal the sum of all line items' `total_amount`.\n- For card payments with a non-zero amount, the order `amount` must be at least **$0.005** (or equivalent in different currencies, calculated using Revolut's exchange rate on the payment date). Otherwise, card payments can't be performed.\n:::",
  })

export type OrderAmountV2Schema = z.infer<typeof OrderAmountV2Schema>

export const CurrencySchema = z
  .string()
  .length(3)
  .meta({
    description:
      '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
  })

export type CurrencySchema = z.infer<typeof CurrencySchema>

export const OutstandingAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The amount not yet paid for a given order (in minor currency units). For example, `7034` represents €70.34. \n\nThe value in this field may differ from `amount` if there are partial payments associated with the order.',
  })

export type OutstandingAmountSchema = z.infer<typeof OutstandingAmountSchema>

export const CaptureModeV2Schema = z
  .enum(['automatic', 'manual'])
  .default('automatic')
  .meta({
    description:
      'The capture mode of the order. `automatic` is used by default.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `automatic` | The order is captured automatically after payment authorisation. |\n| `manual` | The order is not captured automatically. You must manually capture the order later. |\n\n:::info\nFor more information, see [Capture an order](https://developer.revolut.com/docs/api/merchant#capture-order).\n:::',
  })

export type CaptureModeV2Schema = z.infer<typeof CaptureModeV2Schema>

export const EnforceChallengeV2Schema = z
  .enum(['automatic', 'forced'])
  .default('automatic')
  .meta({
    description:
      'The enforce challenge mode. `automatic` is used by default.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `automatic` | The payments created for an order will have challenge requirement calculated by our fraud mechanisms. Not all payments will trigger a 3DS challenge. |\n| `forced` | The payments created for an order will always require a 3DS challenge. Currently only supported for card payments. |',
  })

export type EnforceChallengeV2Schema = z.infer<typeof EnforceChallengeV2Schema>

export const AuthorisationTypeSchema = z
  .enum(['final', 'pre_authorisation'])
  .default('final')
  .meta({
    description:
      "The type of authorisation for the order. Used with manual capture mode. If omitted, `final` is used by default.\n\n### Pre-authorisation\n\nPre-authorisation allows you to reserve funds on a customer's card without immediately capturing them. This is useful for scenarios like:\n\n- Hotel bookings where the final amount may vary\n- Car rentals where additional charges may apply\n- Deposits that need to be held temporarily\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `final` | Standard authorisation for immediate or near-immediate capture. |\n| `pre_authorisation` | Reserve funds for later capture, used with manual capture mode. |\n\n:::info\nPre-authorisation must be used with `capture_mode: manual`. For more information, see [Capture an order](https://developer.revolut.com/docs/api/merchant#capture-order).\n:::",
  })

export type AuthorisationTypeSchema = z.infer<typeof AuthorisationTypeSchema>

export const OrderDescriptionSchema = z
  .string()
  .meta({ description: 'The description of the order.' })

export type OrderDescriptionSchema = z.infer<typeof OrderDescriptionSchema>

export const MetadataSchema = z
  .record(
    z.string(),
    z
      .string()
      .max(500)
      .meta({
        description: 'Additional metadata value provided with the corresponding metadata key.',
      }),
  )
  .meta({
    description:
      'Additional information to track your orders in your system, by providing custom metadata using `"<key>" : "<value>"` pairs.\n\n:::warning\n**Restrictions:**\n\n- Both keys and values must be `string`s\n- Values cannot be `null`.\n- Max number of key-value pairs: `50`\n- Max length of values: `500` characters\n- Format of keys: Must start with a letter and contain only letters, digits, and underscores. Max 40 characters. Pattern: `^[a-zA-Z][a-zA-Z\\\\d_]{0,39}$`\n:::',
    examples: [
      {
        order_reference: 'ORD-12345',
        customer_segment: 'premium',
        internal_note: 'VIP customer - priority handling',
      },
    ],
  })

export type MetadataSchema = z.infer<typeof MetadataSchema>

export const RelatedOrderIdSchema = z
  .uuid()
  .meta({
    description:
      'The unique ID of the original order that was refunded and this refund is associated with. You can use this ID to get more information about the related order using the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) operation.\n\n:::note\nThis field is only returned for orders with `type: refund`.\n:::',
  })

export type RelatedOrderIdSchema = z.infer<typeof RelatedOrderIdSchema>

export const SubscriptionIdSchema = z
  .uuid()
  .meta({ description: 'Unique identifier for the subscription.' })

export type SubscriptionIdSchema = z.infer<typeof SubscriptionIdSchema>

export const SubscriptionActiveCycleIdSchema = z
  .uuid()
  .meta({
    description:
      'The unique identifier of the active (pre-paid) subscription cycle that this order collects payment for.\n\nThis is the current billing cycle whose recurring charges are being collected in advance by this order. For example, if a subscription cycle covers 1-31 July and the order is generated on 1 July, this field identifies that July cycle.',
  })

export type SubscriptionActiveCycleIdSchema = z.infer<typeof SubscriptionActiveCycleIdSchema>

export const SubscriptionSettledCycleIdSchema = z
  .uuid()
  .meta({
    description:
      'The unique identifier of the settled (post-paid) subscription cycle whose usage-based charges this order collects.\n\nThis is the previous billing cycle whose usage is being settled by this order. For example, if a subscription cycle covers usage from 1-30 June and the order is generated on 10 July, this field identifies that June cycle.',
  })

export type SubscriptionSettledCycleIdSchema = z.infer<typeof SubscriptionSettledCycleIdSchema>

export const SubscriptionOrderBillingReasonSchema = z
  .enum(['cycle_billing', 'final_settlement', 'setup_intent'])
  .meta({
    description:
      'The reason this subscription order was created.\n\n| Value | Description |\n| ----- | ----------- |\n| `cycle_billing` | The order was automatically generated to collect payment for an ongoing subscription cycle. `active_cycle_id` is present; `settled_cycle_id` is present if the previous cycle included usage-based products. |\n| `final_settlement` | The order was automatically generated after the subscription ended to collect outstanding usage-based charges. `active_cycle_id` is absent; `settled_cycle_id` is present. |\n| `setup_intent` | The order was manually created by the merchant or customer to update the payment method on file. `active_cycle_id` is absent; `settled_cycle_id` is absent. |',
  })

export type SubscriptionOrderBillingReasonSchema = z.infer<
  typeof SubscriptionOrderBillingReasonSchema
>

export const SubscriptionDataSchema = z
  .object({
    subscription_id: SubscriptionIdSchema,
    active_cycle_id: SubscriptionActiveCycleIdSchema.exactOptional(),
    settled_cycle_id: SubscriptionSettledCycleIdSchema.exactOptional(),
    billing_reason: SubscriptionOrderBillingReasonSchema,
  })
  .meta({
    description:
      'Subscription details linked to the order. Use this object to match an order with its underlying subscription and understand the billing context in which the order was created.\n\nOnly present on orders created by a subscription.',
  })

export type SubscriptionDataSchema = z.infer<typeof SubscriptionDataSchema>

export const CustomerIdSchema = z
  .uuid()
  .meta({ description: 'Unique identifier for the customer.' })

export type CustomerIdSchema = z.infer<typeof CustomerIdSchema>

export const EmailSchema = z.email().meta({ description: 'The email address of the customer.' })

export type EmailSchema = z.infer<typeof EmailSchema>

export const PhoneSchema = z
  .string()
  .meta({
    description:
      'The phone number of the customer in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
  })

export type PhoneSchema = z.infer<typeof PhoneSchema>

export const FullNameSchema = z.string().meta({ description: 'The full name of the customer.' })

export type FullNameSchema = z.infer<typeof FullNameSchema>

export const DateOfBirthSchema = z.iso
  .date()
  .meta({ description: 'The birth date of the customer.' })

export type DateOfBirthSchema = z.infer<typeof DateOfBirthSchema>

export const OrderCustomerV2Schema = z
  .object({
    id: CustomerIdSchema,
    email: EmailSchema.exactOptional(),
    phone: PhoneSchema.exactOptional(),
    full_name: FullNameSchema.exactOptional(),
    date_of_birth: DateOfBirthSchema.exactOptional(),
  })
  .meta({
    description:
      'A lightweight customer object embedded in an order.\n\nThis is a simplified representation intended for the order context. For the full customer object including all payment methods, use the [Retrieve a customer](https://developer.revolut.com/docs/api/merchant#retrieve-customer) endpoint.',
  })

export type OrderCustomerV2Schema = z.infer<typeof OrderCustomerV2Schema>

export const QuantitySchema = z
  .object({
    value: z.number().min(0).meta({ description: 'The number of units of the line item.' }),
    unit: z
      .string()
      .max(100)
      .meta({ description: 'The measurement unit for the quantity, such as `cm`, or `kg`.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Object representing the quantity details of a line item, including the amount and its associated unit of measurement.',
  })

export type QuantitySchema = z.infer<typeof QuantitySchema>

export const DiscountSchema = z
  .object({
    name: z
      .string()
      .max(100)
      .meta({
        description: 'The specific name or label of the discount applied to the line item.',
      }),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'The monetary value of the discount. ' }),
  })
  .meta({
    description:
      'Details of a discount applied to the line item, including its name and monetary value.',
  })

export type DiscountSchema = z.infer<typeof DiscountSchema>

export const TaxSchema = z
  .object({
    name: z
      .string()
      .max(100)
      .meta({
        description: 'The specific name or designation of the tax applied to the line item.',
      }),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description: 'The monetary value of the tax in minor currency units (e.g., cents for EUR).',
      }),
  })
  .meta({
    description:
      'Details about a tax applied to the line item, including its name and the corresponding amount.',
  })

export type TaxSchema = z.infer<typeof TaxSchema>

export const ImageUrlSchema = z
  .url()
  .regex(/^https?:\/{2}.+/)
  .max(2000)
  .meta({
    description:
      'URL to an image associated with the line item.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
  })

export type ImageUrlSchema = z.infer<typeof ImageUrlSchema>

export const LineItemSchema = z
  .object({
    name: z.string().max(250).meta({ description: 'Name of the line item.' }),
    type: z.enum(['physical', 'service']).meta({ description: 'Type of the line item.' }),
    quantity: QuantitySchema,
    unit_price_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'The unit price of the line item.' }),
    total_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total amount to be paid for the line item, including taxes and discounts.',
      }),
    external_id: z
      .string()
      .max(250)
      .meta({ description: "Unique identifier of line item in the merchant's system." })
      .exactOptional(),
    discounts: z
      .array(DiscountSchema)
      .max(50)
      .meta({
        description:
          'A list of discounts applied to the line item. Each discount should be subtracted from the total amount payable for the item.',
      })
      .exactOptional(),
    taxes: z
      .array(TaxSchema)
      .max(50)
      .meta({
        description:
          'A list of taxes applied to the line item. Each tax should be added to the total amount payable for the item.',
      })
      .exactOptional(),
    image_urls: z
      .array(ImageUrlSchema)
      .max(50)
      .meta({
        description:
          'A list of URLs pointing to images related to the line item. These images can provide visual details or representations of the item.',
      })
      .exactOptional(),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Description of the line item.' })
      .exactOptional(),
    url: z
      .url()
      .regex(/^https?:\/{2}.+/)
      .max(2000)
      .meta({
        description:
          'An HTTP/HTTPS URL that links to more information about the line item, such as a product page or details.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single line item in an order, describing a product or service with its quantity and price details.',
  })

export type LineItemSchema = z.infer<typeof LineItemSchema>

export const LineItemsSchema = z
  .array(LineItemSchema)
  .max(250)
  .meta({
    description:
      'An array of line items included in the order. Each line item represents an individual product or service, along with its quantity, price, taxes, and discounts.\n\n:::note\nRequired for merchants collecting payment for one or multiple products/services in one transaction. Omitting this information may trigger additional scrutiny and risk mitigation actions by Revolut.\n:::',
  })

export type LineItemsSchema = z.infer<typeof LineItemsSchema>

export const MerchantOrderUrlSchema = z
  .url()
  .regex(/^https?:\/{2}.+/)
  .max(2000)
  .meta({
    description:
      "The URL of the order stored in the merchant's order management system.\n\nThis URL will be included in the order confirmation email for payments made via Revolut Pay. If specified, this URL will override the default link to the merchant's **Business website** configured in the Revolut Business account.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
  })

export type MerchantOrderUrlSchema = z.infer<typeof MerchantOrderUrlSchema>

export const MerchantOrderDataSchema = z
  .object({
    url: MerchantOrderUrlSchema.exactOptional(),
    reference: MerchantOrderExternalReferenceSchema.exactOptional(),
  })
  .meta({
    description:
      "Object for providing additional information stored in the merchant's order management system. ",
  })

export type MerchantOrderDataSchema = z.infer<typeof MerchantOrderDataSchema>

export const LocationIdSchema = z
  .uuid()
  .meta({
    description:
      'Unique ID representing the location where merchants sells products.\n\n:::info\nFor more information, see: [Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::        ',
  })

export type LocationIdSchema = z.infer<typeof LocationIdSchema>

export const RedirectUrlSchema = z
  .url()
  .regex(/^https?:\/{2}.+/)
  .max(2000)
  .meta({
    description:
      'The URL your customer will be redirected to after completing a payment flow.\n\n- **Hosted Checkout Page** (`checkout_url`): This is the post-success URL - the customer is redirected only after a successful payment.\n- **Embedded Revolut Pay** (Revolut Checkout widget): This URL is used for all redirect outcomes - success, failure, and cancellation.\n\n:::warning [Restrictions]\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::\n\n:::note [Revolut Checkout]\n- Revolut Pay will not appear in the widget on mobile devices unless redirect targets are configured - either via this `redirect_url` parameter or the SDK-level `revolutPayOptions.mobileRedirectUrls` option.\n- If `redirect_url` is set on the order, it takes precedence over `revolutPayOptions.mobileRedirectUrls` and is used for all redirect outcomes (success, failure, cancel).\n:::\n\n:::info\nFor more information, see:\n- [Hosted Checkout Page: Custom redirection](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/hosted-checkout-page/api#1-create-an-order)\n- [Revolut Checkout: Configure mobile redirects](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-checkout/web#35-configure-revolut-pay-mobile-redirects)\n:::',
  })

export type RedirectUrlSchema = z.infer<typeof RedirectUrlSchema>

export const CancelAuthorisedAfterSchema = z.iso
  .duration()
  .meta({
    description:
      'Automatic cancellation period for uncaptured orders, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \n\nAfter this period, the authorised payment is automatically cancelled and the order is cancelled. Maximum: 7 days = `P7D`.\n\n:::note\nThe following limitations apply:\n  - Cannot be a negative value.\n  - Cannot be updated if the new value is less than or equal to the elapsed time since authorisation. \n\n    **Failing scenario:**\n      - Original value: 7 days\n      - Time since authorisation: 3 days\n      - Update value: 2 days\n      \n    In this scenario, an error is returned.\n    \n    **Successful scenario:**\n      - Original value: 7 days\n      - Time since authorisation: 3 days\n      - Update value: 4 days\n\n    In this scenario, the parameter can be updated.\n\n  - Cannot be updated if cancellation is ≤ 30 minutes away.\n\n    **Failing scenario:**\n      - Original value: 12 hours\n      - Time since authorisation: 11 hours 40 minutes\n                        \n    In this scenario, an error is returned.\n    \n    **Successful scenario:** \n      - Original value: 12 hours\n      - Time since authorisation: 11 hours 20 minutes\n\n    In this scenario, the parameter can be updated.\n:::',
  })

export type CancelAuthorisedAfterSchema = z.infer<typeof CancelAuthorisedAfterSchema>

export const StatementDescriptorSuffixSchema = z
  .string()
  .regex(/^[^*\n\r\\]+$/)
  .min(1)
  .max(19)
  .meta({
    description:
      'You can set a dynamic statement descriptor for your orders by providing a custom suffix. \n\nA statement descriptor is the text shown on cardholders\' bank or card statements, helping them recognise a transaction or merchant. This field can be used to send extra information with the statement descriptor for card transactions.\n\nThe complete descriptor is built using the following format: `{base}*{suffix}`, where:\n  \n  - **`{base}`** is the existing descriptor configured in the Revolut Business dashboard (**Settings > Business account > Merchant profile > Statement descriptor**).  \n  - **`{suffix}`** is defined by the `statement_descriptor_suffix` field.\n\n:::note\n- If the combined descriptor\'s length (base + suffix) exceeds the character limits of card scheme providers, the final value will be truncated. For example if the limit is 22 characters, the base descriptor is `"base"` and the suffix is `"testdescriptorsuffix"`, the final descriptor becomes `"base*testdescriptorsuf"`.\n- The final statement descriptor shown on a cardholder\'s statement may vary by issuing bank, as some banks apply their own custom formatting or truncation rules.\n:::',
  })

export type StatementDescriptorSuffixSchema = z.infer<typeof StatementDescriptorSuffixSchema>

export const OrderSimplifiedV2Schema = z
  .object({
    id: OrderIdSchema,
    token: OrderTokenSchema.exactOptional(),
    type: OrderTypeV2Schema,
    state: OrderStateSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the order was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the order was last updated.' }),
    amount: OrderAmountV2Schema,
    currency: CurrencySchema,
    outstanding_amount: OutstandingAmountSchema,
    capture_mode: CaptureModeV2Schema,
    enforce_challenge: EnforceChallengeV2Schema,
    authorisation_type: AuthorisationTypeSchema.exactOptional(),
    description: OrderDescriptionSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    related_order_id: RelatedOrderIdSchema.exactOptional(),
    subscription_data: SubscriptionDataSchema.exactOptional(),
    customer: OrderCustomerV2Schema.exactOptional(),
    line_items: LineItemsSchema.exactOptional(),
    merchant_order_data: MerchantOrderDataSchema.exactOptional(),
    location_id: LocationIdSchema.exactOptional(),
    redirect_url: RedirectUrlSchema.exactOptional(),
    cancel_authorised_after: CancelAuthorisedAfterSchema.exactOptional(),
    statement_descriptor_suffix: StatementDescriptorSuffixSchema.exactOptional(),
  })
  .meta({
    description:
      'A simplified order object returned in list responses.\n\nTo get the full details of an order, use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint.',
  })

export type OrderSimplifiedV2Schema = z.infer<typeof OrderSimplifiedV2Schema>

export const OrdersV2Schema = z
  .object({ orders: z.array(OrderSimplifiedV2Schema).meta({ description: 'List of orders.' }) })
  .meta({ description: 'A paginated list of orders.' })

export type OrdersV2Schema = z.infer<typeof OrdersV2Schema>

export const ErrorV2Schema = z
  .object({
    code: z
      .xor([z.string(), z.int()])
      .meta({
        description:
          'An identifier for the error. This can be either a string (e.g., `"validation"`, `"bad_state"`) or an integer (e.g., `1005`, `2054`). Share this code with Revolut support for troubleshooting.',
      }),
    message: z
      .string()
      .meta({ description: 'Human-readable text describing what went wrong. Not always present.' })
      .exactOptional(),
    timestamp: z
      .int()
      .meta({
        description:
          'The [UNIX timestamp](https://www.unixtimestamp.com/) (in milliseconds) of when the error occurred.',
      }),
    errorId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the error instance. Share this ID with Revolut support for troubleshooting. Not always present.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An error response returned by the API.' })

export type ErrorV2Schema = z.infer<typeof ErrorV2Schema>

export const SettlementCurrencySchema = z
  .string()
  .meta({
    description:
      "[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. \n\nIf `settlement_currency` is different from the value of `currency`, the money will be exchanged when the amount is settled to your merchant account. In case of a refund or chargeback, the money will be exchanged to the order's initial `currency`.\n\nIf `settlement_currency` is not specified, this value is taken from `currency`.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::",
  })

export type SettlementCurrencySchema = z.infer<typeof SettlementCurrencySchema>

export const CustomerV2Schema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          "Permanent ID of a customer used to retrieve, update, delete a customer. This ID can also be used to link customer to an order.\n\n:::note\nIf you provide the customer's ID during order creation, no other customer data is required, they will be parsed automatically from the referenced customer object.\n:::",
      })
      .exactOptional(),
    full_name: FullNameSchema.exactOptional(),
    phone: PhoneSchema.exactOptional(),
    email: EmailSchema.exactOptional(),
    date_of_birth: DateOfBirthSchema.exactOptional(),
  })
  .meta({
    description:
      "Object containing information about a customer.\n\nIf you have it, we strongly advise providing at least either `id`, `phone`, or `email`.\n\nUsing the [Customers operations](https://developer.revolut.com/docs/api/merchant#tag-customers), you can manage customer instances.\n\nThe following behaviours apply to different use cases:\n\n  | Use case | API behavior |\n  | -------- | ------------ |\n  | Existing customer | If `id` was provided, we ignore other customer details and associate the customer with the order.<br/><br/>If either `email`, `phone`, or `full_name` was provided (without an existing customer's `id`), we always create a new customer, irrespective of another, existing customer object having the same details. |\n  | New customer | If either `email`, `phone`, or `full_name` was provided, we create a new customer, irrespective of another customer object having the same details. <br/><br/>If `id` of a non-existent customer was provided, we return a `404` error, irrespective of other details provided. |\n\n:::info\nTo avoid unintentional duplication of customer records, search for an existing customer by email or phone using the [List customers](https://developer.revolut.com/docs/api/merchant#retrieve-customer-list) endpoint first, then provide `customer.id` in the order.\n:::",
  })

export type CustomerV2Schema = z.infer<typeof CustomerV2Schema>

export const AddressV3Schema = z
  .object({
    street_line_1: z.string().max(100).meta({ description: 'Primary address line.' }),
    street_line_2: z
      .string()
      .max(100)
      .meta({ description: 'Secondary address line, such as floor and apartment number.' })
      .exactOptional(),
    region: z
      .string()
      .max(100)
      .meta({ description: 'State or province of the address.' })
      .exactOptional(),
    city: z.string().max(100).meta({ description: 'City of the address.' }),
    country_code: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({ description: 'ISO 2-letter country code.' }),
    postcode: z.string().max(100).meta({ description: 'Postal code of the address.' }),
  })
  .meta({ description: 'Details of a physical address.' })

export type AddressV3Schema = z.infer<typeof AddressV3Schema>

export const ContactSchema = z
  .object({
    name: z
      .string()
      .max(250)
      .meta({ description: 'Full name of the contact person.' })
      .exactOptional(),
    email: z.email().meta({ description: 'Email address of the contact person.' }).exactOptional(),
    phone: z.string().meta({ description: 'Phone number of the contact person.' }).exactOptional(),
  })
  .meta({
    description:
      'Contact details for someone responsible for the shipment.\n\n:::warning\nAt least `email` or `phone` is required.\n:::',
  })

export type ContactSchema = z.infer<typeof ContactSchema>

export const ShipmentSchema = z
  .object({
    shipping_company_name: z
      .string()
      .max(250)
      .meta({ description: 'Name of the company handling the shipment.' }),
    tracking_number: z
      .string()
      .max(500)
      .meta({ description: 'Unique tracking number for the shipment.' }),
    estimated_delivery_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Estimated delivery date and time for the shipment. \nThe time should also include the customer's timezone.",
      })
      .exactOptional(),
    tracking_url: z
      .url()
      .regex(/^https?:\/{2}.+/)
      .max(2000)
      .meta({
        description:
          'An HTTP/HTTPS URL where the shipment can be tracked.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an individual shipment.' })

export type ShipmentSchema = z.infer<typeof ShipmentSchema>

export const ShipmentsSchema = z
  .array(ShipmentSchema)
  .max(50)
  .meta({ description: 'List of individual shipment details.' })

export type ShipmentsSchema = z.infer<typeof ShipmentsSchema>

export const ShippingSchema = z
  .object({
    address: AddressV3Schema.exactOptional(),
    contact: ContactSchema.exactOptional(),
    shipments: ShipmentsSchema.exactOptional(),
  })
  .meta({
    description:
      'Details about the shipping related to the order, including address, contact information, and individual shipments.\n\n:::note\nRequired for merchants shipping physical goods. Omitting this information may trigger additional scrutiny and risk mitigation actions by Revolut.\n:::',
  })

export type ShippingSchema = z.infer<typeof ShippingSchema>

export const ExpirePendingAfterSchema = z.iso
  .duration()
  .meta({
    description:
      'Automatic expiration period for pending orders, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nOrders in `pending` state will be automatically failed if they stay unpaid for longer than the period specified.\n\nWhen the order expires, it transitions to the `failed` state and an `ORDER_FAILED` webhook event is triggered.\n\n:::note\n- This field can only be set during order creation and cannot be updated afterward.\n- Must be between `PT1M` (1 minute) and `PT720H` (30 days).\n- Cannot be a negative value.\n:::',
    examples: ['PT15M'],
  })

export type ExpirePendingAfterSchema = z.infer<typeof ExpirePendingAfterSchema>

export const IndustryDataTypeSchema = z
  .enum(['airline', 'car_rental', 'crypto', 'event', 'lodging', 'marketplace'])
  .meta({
    description:
      "Type of the industry-specific data object, determining what additional data is expected.\n\nAvailable types:\n\n  | Object type   | Description |\n  | ------------- | ----------- |\n  | `airline`     | Object containing information about a specific airline ticket purchase. |\n  | `car_rental`  | Object containing information about a car rental booking associated with the order. |\n  | `crypto`      | Object containing information about crypto transactions associated with the order. |\n  | `marketplace` | This object is required by Mastercard and Visa for merchants operating as marketplaces under the **Merchant Category Code (MCC):** `5262`. The marketplace object ensures compliance with the card schemes' regulations by providing detailed information about the subseller involved in the transaction. |\n  | `event` | Object containing information about event ticket bookings associated with the order. |\n  | `lodging` | Object containing information about lodging bookings associated with the order. |",
  })

export type IndustryDataTypeSchema = z.infer<typeof IndustryDataTypeSchema>

export const BookingIdSchema = z
  .string()
  .meta({
    description:
      "A unique identifier provided by the merchant associated with the order. \n\nThis `booking_id` is used to reference and correlate booking information with the Merchant API and the merchant's internal system.",
  })

export type BookingIdSchema = z.infer<typeof BookingIdSchema>

export const RefundabilitySchema = z
  .enum(['refundable', 'non_refundable', 'partially_refundable'])
  .meta({
    description:
      'Parameter indicating whether the booking is refundable, partially refundable, or not refundable.',
  })

export type RefundabilitySchema = z.infer<typeof RefundabilitySchema>

export const PassengerSchema = z
  .object({
    first_name: z.string().meta({ description: "Passenger's first name." }),
    last_name: z.string().meta({ description: "Passenger's last name." }),
  })
  .meta({ description: "A passenger's first and last name, used in travel-related order data." })

export type PassengerSchema = z.infer<typeof PassengerSchema>

export const PassengersSchema = z
  .array(PassengerSchema)
  .meta({ description: 'Array containing information of passengers associated with the booking.' })

export type PassengersSchema = z.infer<typeof PassengersSchema>

export const JourneyLegSchema = z
  .object({
    sequence: z
      .int()
      .meta({
        description:
          'Sequence of the journey legs. Increment by 1 for each flight included in the ticket.\n\nFor example: For a `FRA > LHR > DUB > LHR > FRA` journey the sequence will be assigned as:\n  - `FRA > LHR`: 1\n  - `LHR > DUB`: 2\n  - `DUB > LHR`: 3\n  - `LHR > FRA`: 4',
      }),
    departure_airport_code: z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/en/services/codes) 3-letter airport code for the departure airport.',
      }),
    arrival_airport_code: z
      .string()
      .meta({
        description:
          'The [IATA](https://www.iata.org/en/services/codes) 3-letter airport code for the arrival airport.',
      }),
    flight_number: z
      .string()
      .meta({ description: 'The flight identifier, without airline code.' })
      .exactOptional(),
    fare_base_code: z
      .string()
      .meta({ description: 'The fare base code for the given journey leg.' })
      .exactOptional(),
    travel_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The UTC date and time of the flight departure for the given journey leg.',
      }),
    airline_name: z
      .string()
      .meta({ description: 'The name of the airline associated with the journey leg.' }),
    airline_code: z
      .string()
      .meta({
        description:
          'The IATA 2-letter accounting code identifying the airline associated with the journey leg.',
      }),
    pnr: z
      .string()
      .regex(/^[a-zA-Z0-9]*$/)
      .max(20)
      .meta({
        description:
          'The Passenger Name Record (PNR) for the journey leg issued by the airline. \n\nPNR is a unique identifier for the booking, acting as a digital certificate allowing passengers to retrieve or manage their booking details.\n\n:::warning\nThis is a required field for OTAs.\n:::',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single leg of a journey, including departure and arrival airports, flight details, and airline information.',
  })

export type JourneyLegSchema = z.infer<typeof JourneyLegSchema>

export const JourneyLegsSchema = z
  .array(JourneyLegSchema)
  .meta({
    description:
      'Array containing information of journey legs associated with the booking.\n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app. \n\nThis information is used to compile a tracking widget that provides real-time updates on flight status and sends notifications, such as a check-in reminders, boarding alerts, and notifications for cancellations or delays. \n\nTo enable the widget the following fields are required on order creation or update, before capturing the order:\n\n  ```\n  sequence,\n  departure_airport_code,\n  arrival_airport_code,\n  flight_number,\n  travel_date,\n  airline_name,\n  airline_code,\n  ```\n:::',
  })

export type JourneyLegsSchema = z.infer<typeof JourneyLegsSchema>

export const AirlineDataSchema = z
  .object({
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    fulfillment_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The UTC date and time of the final journey leg.\n\n:::warning\nThe following limitations apply:\n  - When creating or updating an order, `fulfillment_date` cannot be set to a date in the past.\n  - When updating an order, if the current `fulfillment_date` value is already in the past, it cannot be modified. The date must remain as is to maintain data integrity for completed transactions.\n:::',
      })
      .exactOptional(),
    tickets_purchase: z
      .boolean()
      .meta({
        description:
          'Flag indicating whether the order includes actual ticket purchases. Set to `true` if the order contains ticket purchases, and `false` if it does not (e.g., it **only** contains seat reservations, or baggage upgrades). \n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app.\n\nProvide the info on order creation or update, before capturing the order.\n:::',
      })
      .exactOptional(),
    ticket_type: z
      .enum(['fixed', 'flexible'])
      .meta({
        description:
          'The type of the ticket.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `fixed`         | Non-modifiable once confirmed. |\n| `flexible`      | Allows modifications or cancellations under specified conditions. |',
      })
      .exactOptional(),
    crs_code: z
      .string()
      .max(4)
      .meta({
        description:
          'The code of the Computer Reservation System (CRS) used to make the booking and purchase the ticket.',
      })
      .exactOptional(),
    ticket_change_indicator: z
      .enum(['new', 'modification'])
      .meta({
        description:
          'Parameter indicating whether this order is related to a new ticket reservation or a modification of an existing one.',
      })
      .exactOptional(),
    refundability: RefundabilitySchema.exactOptional(),
    passengers: PassengersSchema.exactOptional(),
    journey_legs: JourneyLegsSchema.exactOptional(),
    booking_url: z
      .url()
      .regex(/^https?:\/{2}.+/)
      .max(2000)
      .meta({
        description:
          'URL to the online portal for managing the airline booking, which includes check-in functionality. This URL may be a personalised, pre-populated check-in link specific to the user or a generic link, and it is essential for enabling direct access to booking details within the Revolut app.\n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app. \n\nProvide the info on order creation or update, before capturing the order.\n:::\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Object containing additional information about an airline booking associated with the order. \n\nUse this object to provide required data to enable **Revolut Flight Alerts**. This feature allows users to receive real-time flight updates such as check-in reminders, boarding alerts, and notifications for cancellations or delays in the Revolut app.\n\nTo enable **Revolut Flight Alerts** functionalities in the Revolut app, the following fields are **required** on order creation or update, before capturing the order:\n  ```\n  tickets_purchase,\n  journey_legs,\n  booking_url\n  ```\n\n:::note\nThese are the specific data field requirements for merchants who must provide airline data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n| Required for airline/charter merchants | Required for OTA merchants |\n| -------------------------------------- | -------------------------- |\n| <ul><li>`booking_id`</li><li>`fulfillment_date`</li><li>`passengers[].first_name`</li><li>`passengers[].last_name`</li><li>`journey_legs[].pnr`</li><li>`journey_legs[].sequence`</li><li>`journey_legs[].flight_number`</li><li>`journey_legs[].travel_date`</li><li>`journey_legs[].airline_code`</li><li>`journey_legs[].departure_airport_code`</li><li>`journey_legs[].arrival_airport_code`</li></ul> | <ul><li>`booking_id`</li><li>`fulfillment_date`</li><li>`passengers[].first_name`</li><li>`passengers[].last_name`</li><li>`journey_legs[].pnr`</li><li>`journey_legs[].arrival_airport_code`</li></ul> |\n:::',
  })

export type AirlineDataSchema = z.infer<typeof AirlineDataSchema>

export const CryptoTransactionSchema = z
  .looseObject({
    id: z
      .string()
      .max(255)
      .meta({ description: 'The public transaction hash of the crypto transaction.' }),
    status: z
      .enum(['pending', 'failed', 'cancelled', 'completed'])
      .meta({ description: 'The status of the crypto transaction.' }),
    recipient_wallet_id: z
      .string()
      .max(255)
      .meta({
        description:
          'The wallet ID of the recipient.\n\n:::note\nAt least one of the parameters: `recipient_user_id` or `recipient_wallet_id` is required.\n::: ',
      })
      .exactOptional(),
    recipient_user_id: z
      .string()
      .max(255)
      .meta({
        description:
          'The user ID of the recipient.\n\n:::note\nAt least one of the parameters: `recipient_user_id` or `recipient_wallet_id` is required.\n:::              ',
      })
      .exactOptional(),
  })
  .refine((val) => ['recipient'].every((key) => key in val))
  .meta({
    description:
      'Details of a crypto transaction, including the transaction hash, status, and recipient information.',
  })

export type CryptoTransactionSchema = z.infer<typeof CryptoTransactionSchema>

export const CryptoTransactionsSchema = z
  .object({
    type: IndustryDataTypeSchema,
    transactions: z
      .array(CryptoTransactionSchema)
      .min(1)
      .meta({ description: 'Array of crypto transaction data associated with the order.' }),
    subseller_mcc: z
      .string()
      .regex(/^\d{4}$/)
      .length(4)
      .meta({
        description:
          "A string representing the four-digit [Merchant Category Code (MCC)](https://en.wikipedia.org/wiki/Merchant_category_code) of the subseller. \n\nThis code should be provided when a customer completes a payment on a subseller's website rather than directly on the merchant's website, providing insight into the type of business conducted by the subseller.",
      })
      .exactOptional(),
    subseller_url: z
      .url()
      .regex(/^https?:\/{2}.+/)
      .max(2000)
      .meta({
        description:
          "The URL of the subseller's website.\n\nThis parameter should be provided when a customer completes a payment on a subseller's website rather than directly on the merchant's website, providing additional insight into the type of business conducted by the subseller.\n\n:::warning\nRestrictions: \n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Object containing information about crypto transactions associated with the order.\n\n:::note\nThese are the specific data field requirements for merchants offering crypto services. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\ntransactions[].id\ntransactions[].status\ntransactions[].recipient_wallet_id\nsubseller_mcc\nsubseller_url\ncustomer.full_name\ncustomer.date_of_birth\n```\n:::',
  })

export type CryptoTransactionsSchema = z.infer<typeof CryptoTransactionsSchema>

export const AddressV4Schema = z
  .object({
    street_line_1: z.string().max(100).meta({ description: 'Primary address line.' }),
    street_line_2: z
      .string()
      .max(100)
      .meta({ description: 'Secondary address line, such as floor and apartment number.' })
      .exactOptional(),
    region: z
      .string()
      .max(100)
      .meta({ description: 'State or province of the address.' })
      .exactOptional(),
    city: z.string().max(100).meta({ description: 'City of the address.' }),
    country_code: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({ description: 'ISO 2-letter country code.' }),
    country_subdivision_code: z
      .string()
      .regex(/^[A-Z]{2}-[A-Z0-9]{1,3}$/)
      .min(5)
      .max(6)
      .meta({
        description:
          'The subdivision code represents the state, province, or region within the country, following the [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) standard. This code uniquely identifies subdivisions within a country. \n\nFor example, for London in the United Kingdom, use `GB-LND`.\n\n:::warning\nRequired when the `country_code` is a country with [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivisions. For countries without subdivisions, omit this parameter. The two-letter prefix must match the `country_code`. Empty values are not accepted.\n:::',
      })
      .exactOptional(),
    postcode: z.string().max(100).meta({ description: 'Postal code of the address.' }),
  })
  .meta({ description: 'Details of a physical address.' })

export type AddressV4Schema = z.infer<typeof AddressV4Schema>

export const SubsellerSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .max(15)
      .meta({ description: "The ID of the subseller in the marketplace's internal system." }),
    name: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The business or legal name of the subseller.' }),
    website: z
      .url()
      .regex(/^https?:\/{2}.+/)
      .max(255)
      .meta({
        description:
          'The URL of the website of the subseller.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `255`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    phone: z.string().meta({ description: 'The phone number of the subseller.' }),
    address: AddressV4Schema,
  })
  .meta({ description: 'Information about the subseller related to this order.' })

export type SubsellerSchema = z.infer<typeof SubsellerSchema>

export const MarketplaceSchema = z
  .object({ type: IndustryDataTypeSchema, subseller: SubsellerSchema })
  .meta({
    description:
      "This object is required by Mastercard and Visa for merchants operating as marketplaces under the Merchant Category Code (MCC) `5262`. The marketplace object ensures compliance with the card schemes' regulations by providing detailed information about the subseller involved in the transaction.\n\n:::note\nThese are the specific data field requirements for merchants who must provide marketplace data.\n\n```\nsubseller.id\nsubseller.name\nsubseller.website\nsubseller.phone\nsubseller.address\n```\n:::",
  })

export type MarketplaceSchema = z.infer<typeof MarketplaceSchema>

export const SupplierPaymentDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the funds are released to merchants.',
  })

export type SupplierPaymentDateSchema = z.infer<typeof SupplierPaymentDateSchema>

export const TicketSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A unique identifier provided by the merchant associated with the ticket.',
      }),
    transferable: z
      .boolean()
      .meta({ description: 'Indicates whether the ticket is transferable to another buyer.' })
      .exactOptional(),
    refundability: RefundabilitySchema.exactOptional(),
  })
  .meta({
    description: 'Object containing information about a ticket associated with the booking.',
  })

export type TicketSchema = z.infer<typeof TicketSchema>

export const EventSchema = z
  .object({
    start_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the event starts.',
      })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the event ends.',
      })
      .exactOptional(),
    supplier: z
      .string()
      .meta({ description: 'Legal name of the ticket vendor/event organiser.' })
      .exactOptional(),
    supplier_payment_date: SupplierPaymentDateSchema.exactOptional(),
    name: z.string().meta({ description: 'The name of the event.' }).exactOptional(),
    location: AddressV3Schema.meta({
      description: 'The address of the event location.',
    }).exactOptional(),
    category: z
      .enum([
        'concert',
        'conference',
        'convention',
        'exhibition',
        'festival',
        'party',
        'performance',
        'other',
      ])
      .meta({ description: 'The type of the event.' })
      .exactOptional(),
    market: z
      .enum(['primary', 'secondary'])
      .meta({
        description:
          'Indicates the relationship between the ticket vendor and the event organiser. \n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `primary`       | The merchant is the organiser and primary distributor of the tickets. |\n| `secondary`     | The merchant is a reseller, only distributing the tickets. |',
      })
      .exactOptional(),
    tickets: z
      .array(TicketSchema)
      .meta({ description: 'A list of tickets associated with the booking.' })
      .exactOptional(),
  })
  .meta({ description: 'Object containing booking information about a specific event. ' })

export type EventSchema = z.infer<typeof EventSchema>

export const EventsSchema = z
  .object({
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    events: z
      .array(EventSchema)
      .meta({ description: 'A list of events associated with the booking.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Object containing booking information for a list of event tickets associated with the order.\n\n:::note\nThese are the specific data field requirements for merchants who must provide event data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\nbooking_id\nevents[].start_date\nevents[].end_date\nevents[].supplier\nevents[].tickets[].id\n```\n:::',
  })

export type EventsSchema = z.infer<typeof EventsSchema>

export const GuestSchema = z
  .object({
    first_name: z.string().meta({ description: "Guest's first name." }),
    last_name: z.string().meta({ description: "Guest's last name." }),
  })
  .meta({ description: "A guest's first and last name, used in travel-related order data." })

export type GuestSchema = z.infer<typeof GuestSchema>

export const GuestsSchema = z
  .array(GuestSchema)
  .meta({ description: 'List of guests associated with the booking.' })

export type GuestsSchema = z.infer<typeof GuestsSchema>

export const LodgingSchema = z
  .object({
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    check_in_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time of the check-in.',
      })
      .exactOptional(),
    check_out_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time of the check-out.',
      })
      .exactOptional(),
    supplier_payment_date: SupplierPaymentDateSchema.exactOptional(),
    category: z
      .enum(['bed_and_breakfast', 'hostel', 'hotel', 'short_term_rental', 'other'])
      .meta({ description: 'The type of the accommodation associated with the booking.' })
      .exactOptional(),
    booking_type: z
      .enum(['fixed', 'flexible'])
      .meta({
        description:
          'Indicates whether the booking terms are fixed or flexible.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `fixed`         | Non-modifiable once confirmed. |\n| `flexible`      | Allows modifications or cancellations under specified conditions. |',
      })
      .exactOptional(),
    refundability: RefundabilitySchema.exactOptional(),
    location: z
      .object({
        street_line_1: z.string().max(100).meta({ description: 'Primary address line.' }),
        street_line_2: z
          .string()
          .max(100)
          .meta({ description: 'Secondary address line, such as floor and apartment number.' })
          .exactOptional(),
        region: z
          .string()
          .max(100)
          .meta({ description: 'State or province of the address.' })
          .exactOptional(),
        city: z.string().max(100).meta({ description: 'City of the address.' }),
        country_code: z
          .string()
          .regex(/^[A-Z]{2}$/)
          .length(2)
          .meta({ description: 'ISO 2-letter country code.' }),
        postcode: z.string().max(100).meta({ description: 'Postal code of the address.' }),
      })
      .meta({ description: 'Address of the accommodation.' })
      .exactOptional(),
    guests: GuestsSchema.exactOptional(),
  })
  .meta({
    description:
      'Object containing details of a lodging booking.\n\n:::note\nThese are the specific data field requirements for merchants who must provide lodging data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\nbooking_id\ncheck_in_date\ncheck_out_date\nsupplier_payment_date\n```\n:::',
  })

export type LodgingSchema = z.infer<typeof LodgingSchema>

export const IndustryDataSchema = z
  .xor([
    z.intersection(AirlineDataSchema, z.object({ type: z.literal('airline') })),
    z.intersection(CryptoTransactionsSchema, z.object({ type: z.literal('crypto') })),
    z.intersection(MarketplaceSchema, z.object({ type: z.literal('marketplace') })),
    z.intersection(EventsSchema, z.object({ type: z.literal('event') })),
    z.intersection(LodgingSchema, z.object({ type: z.literal('lodging') })),
  ])
  .meta({
    description:
      'Object containing industry-specific information associated with the order.\n\n:::note\nIn the following cases, industry-specific info is required. Omitting this information may trigger additional scrutiny and risk mitigation actions by the Revolut risk team.\n\n  | Transaction type | Required for | \n  | ---------------- | ----------- |\n  | `airline`        | Airlines and Online Travel Agencies (OTAs). |\n  | `crypto`         | Crypto merchants. |\n  | `marketplace`    | Marketplace merchants. |\n  | `event`          | Event ticket sellers. |\n  | `lodging`        | Lodging providers and OTAs. |\n:::',
  })

export type IndustryDataSchema = z.infer<typeof IndustryDataSchema>

export const UpcomingPaymentSchema = z
  .object({
    date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) when the upcoming payment is scheduled to be executed.',
      }),
    payment_method_id: z
      .string()
      .meta({
        description:
          "The unique ID of the customer's payment method used to complete the scheduled payment.\n\n:::info\nFor more information about operations related to customer's payment methods, see:\n  - [Retrieve payment method list of a customer](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method-list)\n  - [Retrieve a customer's payment method](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method)\n  - [Update a customer's payment method](https://developer.revolut.com/docs/api/merchant#update-payment-method)\n  - [Delete a customer's payment method](https://developer.revolut.com/docs/api/merchant#delete-payment-method)\n:::",
      }),
  })
  .meta({
    description: 'Object containing information about upcoming payments associated with the order.',
  })

export type UpcomingPaymentSchema = z.infer<typeof UpcomingPaymentSchema>

export const OrderCreationV4Schema = z
  .object({
    amount: OrderAmountV2Schema,
    currency: CurrencySchema,
    settlement_currency: SettlementCurrencySchema.exactOptional(),
    description: OrderDescriptionSchema.exactOptional(),
    customer: CustomerV2Schema.exactOptional(),
    enforce_challenge: EnforceChallengeV2Schema.exactOptional(),
    line_items: LineItemsSchema.exactOptional(),
    shipping: ShippingSchema.exactOptional(),
    capture_mode: CaptureModeV2Schema.exactOptional(),
    authorisation_type: AuthorisationTypeSchema.exactOptional(),
    cancel_authorised_after: CancelAuthorisedAfterSchema.exactOptional(),
    expire_pending_after: ExpirePendingAfterSchema.exactOptional(),
    location_id: LocationIdSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    industry_data: IndustryDataSchema.exactOptional(),
    merchant_order_data: MerchantOrderDataSchema.exactOptional(),
    upcoming_payment_data: UpcomingPaymentSchema.exactOptional(),
    redirect_url: RedirectUrlSchema.exactOptional(),
    statement_descriptor_suffix: StatementDescriptorSuffixSchema.exactOptional(),
  })
  .meta({
    description:
      'Object schema containing information about order creation body request parameters.',
  })

export type OrderCreationV4Schema = z.infer<typeof OrderCreationV4Schema>

export const RefundedAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The amount that was refunded from the order (in minor currency units). For example, `7034` represents €70.34. \n\nThis applies to orders that have been refunded (i.e., orders of type `payment` that have a related `refund` order).',
  })

export type RefundedAmountSchema = z.infer<typeof RefundedAmountSchema>

export const PaymentIdSchema = z.uuid().meta({ description: 'The ID of the payment.' })

export type PaymentIdSchema = z.infer<typeof PaymentIdSchema>

export const PaymentStateV2Schema = z
  .enum([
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
  ])
  .meta({ description: 'The status of the payment.' })

export type PaymentStateV2Schema = z.infer<typeof PaymentStateV2Schema>

export const DeclineReasonV2Schema = z
  .enum([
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
  ])
  .meta({
    description:
      'The reason for a `failed` or `declined` payment.\n\nA failed or declined payment can result from multiple reasons. To learn more, check our [failure reasons](https://developer.revolut.com/docs/guides/merchant/reference/error-codes/decline-reasons).',
  })

export type DeclineReasonV2Schema = z.infer<typeof DeclineReasonV2Schema>

export const BankMessageSchema = z
  .string()
  .meta({
    description:
      'The reason for a `failed` or `declined` payment, sent by the financial institution processing the payment.',
  })

export type BankMessageSchema = z.infer<typeof BankMessageSchema>

export const PaymentCreatedSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'The date and time the payment was created.' })

export type PaymentCreatedSchema = z.infer<typeof PaymentCreatedSchema>

export const PaymentUpdatedSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'The date and time the payment was last updated.' })

export type PaymentUpdatedSchema = z.infer<typeof PaymentUpdatedSchema>

export const PaymentTokenSchema = z
  .uuid()
  .meta({
    description:
      'Temporary token of the payment used to fetch the reward offer during checkout and link user registrations to the given offers. \n\nThe token is only valid for a limited time.',
  })

export type PaymentTokenSchema = z.infer<typeof PaymentTokenSchema>

export const PaymentAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(0n))
  .meta({
    description:
      'The payment amount in minor units (e.g., cents). The value of this field depends on the payment type and state.\n\n| Payment type | State | Amount value |\n|--------------|-------|--------------|\n| Standard payment | Any | Total payment amount |\n| Pre-authorised payment | `authorisation_started` | New amount being authorised (during increment processing) |\n| Pre-authorised payment | `authorised` | Currently authorised amount (equals `authorised_amount`) |\n\n:::note\nFor pre-authorised payments, see the `authorised_amount` field for tracking the currently authorised amount separately.\n:::',
    examples: [600],
  })

export type PaymentAmountSchema = z.infer<typeof PaymentAmountSchema>

export const PaymentAuthorisedAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The currently authorised amount for this payment (in minor units).\n\nFor pre-authorised payments with incremental authorization:\n- Initially equals the `amount` field\n- Remains unchanged during increment processing\n- Updates to new amount upon successful increment\n- Remains at original amount if increment is declined\n\nFor standard payments, this field may not be present or will equal the `amount` field.',
    examples: [600],
  })

export type PaymentAuthorisedAmountSchema = z.infer<typeof PaymentAuthorisedAmountSchema>

export const PaymentSettledAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The amount of the settled payment (minor currency unit). For example, `7034` stands for €70.34.',
  })

export type PaymentSettledAmountSchema = z.infer<typeof PaymentSettledAmountSchema>

export const PaymentSettledCurrencySchema = z
  .string()
  .meta({
    description:
      'The currency of the settled payment. [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
  })

export type PaymentSettledCurrencySchema = z.infer<typeof PaymentSettledCurrencySchema>

export const SavedPaymentMethodIdSchema = z
  .uuid()
  .meta({
    description:
      'ID of the saved payment method.\n\n:::note\nThe `id` parameter is only returned when the payment method is saved.\n:::',
  })

export type SavedPaymentMethodIdSchema = z.infer<typeof SavedPaymentMethodIdSchema>

export const PaymentMethodTypeSchema = z
  .enum([
    'apple_pay',
    'card',
    'google_pay',
    'revolut_pay_card',
    'revolut_pay_account',
    'sepa_direct_debit',
  ])
  .meta({
    description:
      'The type of payment method used to pay for the order.\n\nAvailable values:\n\n| Payment method `type` | Description |\n| --------------------- | ----------- |\n| `apple_pay` | The customer paid the order using Apple Pay. |\n| `card` | The customer paid the order using their credit or debit card. |\n| `google_pay` | The customer paid the order using Google Pay. |\n| `revolut_pay_card` | The customer paid the order via Revolut Pay using their credit or debit card. |\n| `revolut_pay_account` | The customer paid the order via Revolut Pay using their Revolut account. |\n| `sepa_direct_debit` | The customer paid the order using SEPA Direct Debit. |',
  })

export type PaymentMethodTypeSchema = z.infer<typeof PaymentMethodTypeSchema>

export const PaymentMethodCommercialSchema = z
  .boolean()
  .meta({
    description:
      'Indicates whether the customer paid with a commercial payment method, for example a business card or a commercial Revolut account.\n\n:::note\nIf the commercial classification is unavailable, the field is omitted for card payments and returned as `false` for Revolut Pay account payments.\n:::',
  })

export type PaymentMethodCommercialSchema = z.infer<typeof PaymentMethodCommercialSchema>

export const CardChecksV2Schema = z
  .object({
    three_ds: z
      .object({
        eci: z
          .string()
          .meta({
            description:
              'The Electronic Commerce Indicator (ECI) value corresponds to the authentication result and indicates the level of security used when the payment information was provided.',
          })
          .exactOptional(),
        state: z
          .enum(['verified', 'failed', 'challenge', 'declined'])
          .meta({
            description:
              'The result of 3D Secure check.\n\n| Parameter value | Description |\n| ----- | ----------- |\n| `verified` | 3D Secure authentication completed successfully |\n| `failed` | 3D Secure authentication failed |\n| `challenge` | A 3D Secure challenge is required to complete the authentication |\n| `declined` | 3D Secure authentication was declined by the issuer |',
          })
          .exactOptional(),
        version: z.int().meta({ description: 'The 3D Secure version.' }).exactOptional(),
      })
      .meta({
        description:
          'The details of the 3D Secure check. Only for orders with successful payments.\n\n:::note\nNot returned for Apple Pay and Google Pay payments.\n:::',
      })
      .exactOptional(),
    cvv_verification: z
      .enum(['match', 'not_match', 'incorrect', 'not_processed'])
      .meta({
        description:
          "The result of CVV verification.\n\n| Parameter value | Description |\n| ----- | ----------- |\n| `match` | CVV matches the card's CVV |\n| `not_match` | CVV does not match the card's CVV |\n| `incorrect` | CVV format is incorrect for this type of card |\n| `not_processed` | CVV verification was not performed |",
      })
      .exactOptional(),
    address: z
      .enum(['match', 'not_match', 'n_a', 'invalid'])
      .meta({ description: 'The result of address verification.' })
      .exactOptional(),
    postcode: z
      .enum(['match', 'not_match', 'n_a', 'invalid'])
      .meta({ description: 'The result of postcode verification.' })
      .exactOptional(),
    cardholder: z
      .enum(['match', 'not_match', 'n_a', 'invalid'])
      .meta({ description: 'The result of cardholder verification.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The details of the check for card payment. Only for orders with successful payments.',
  })

export type CardChecksV2Schema = z.infer<typeof CardChecksV2Schema>

export const AuthorisationCodeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{2,6}$/)
  .min(2)
  .max(6)
  .meta({
    description:
      "The authorisation code (or auth code) is a short, alphanumeric code returned by the cardholder's issuing bank to the merchant's terminal or payment gateway.\n\nIt serves as confirmation that the transaction has been approved and funds are available.",
    examples: ['T483XF'],
  })

export type AuthorisationCodeSchema = z.infer<typeof AuthorisationCodeSchema>

export const ArnSchema = z
  .string()
  .length(23)
  .meta({
    description:
      'Acquirer Reference Number (ARN) of the payment.\n\n:::note\nOnly returned for refund payments made by a card.\n:::',
    examples: ['74839572049583726403928'],
  })

export type ArnSchema = z.infer<typeof ArnSchema>

export const CaptureDeadlineSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      "The date and time by which the payment must be captured. For pre-authorisation orders, this deadline is intentionally set one day before the card scheme's authorisation validity expires, to allow time for payment clearing.\n\nAfter this deadline, the authorised funds may be automatically released by the card issuer.",
  })

export type CaptureDeadlineSchema = z.infer<typeof CaptureDeadlineSchema>

export const TerminalHardwareIdSchema = z
  .string()
  .meta({
    description:
      'The hardware identifier of the Revolut Terminal device used to process the payment.\n\n:::note\nOnly present for card-present transactions processed via Revolut Terminal.\n:::',
  })

export type TerminalHardwareIdSchema = z.infer<typeof TerminalHardwareIdSchema>

export const FingerprintSchema = z
  .string()
  .length(44)
  .meta({
    description:
      "A unique identifier for a payment method, always 44 characters long. This fingerprint can be used to uniquely identify various payment methods.\n\n#### Fingerprint generation\n\n| Payment method | Description |\n| -------- | ----------- |\n| **All payment methods** | A fingerprint is generated for all payment methods, including cards, Revolut Pay (card, account-to-account payments), Apple Pay, and Google Pay. |\n| **Cards (Revolut Pay & Card Gateway)** | For cards, the fingerprint is based on the PAN. Cards processed via Revolut Pay and our card gateway will share the same fingerprint. Renewed cards (new expiry/CVV) retain the same fingerprint for efficient blocking. |\n| **Apple Pay & Google Pay** | Since Apple Pay and Google Pay provide us Device PANs (DPAN), the fingerprint is based on the DPAN provided by Apple/Google, not the connected card's PAN. This means that a new DPAN (and fingerprint) is generated for cards in case they are re-added to the customer's digital wallet, or added to different devices. |\n\n#### Detecting duplicate payment methods\n\nFingerprints are a valuable tool for detecting duplicate payment methods by identifying if a payment method has been seen before. This capability, in turn, helps in preventing various types of misuse (e.g., exploitation of free trials, or association with known problematic accounts, which can be a form of fraud). To effectively use fingerprints for this purpose, you will need to create and maintain your own lists (e.g., blocklists of known problematic fingerprints, allowlists for trusted customers, or tracking frequently used fingerprints). \n\nThe ideal way to utilise fingerprints is by combining them with a manual capture process. While automatic capture with subsequent refunds for problematic payments is possible, manual capture based on fingerprint validation is recommended.\n\nDuring your manual capture workflow, after a payment was authorised:\n  \n  - Check the fingerprint status by comparing it against your maintained lists and internal business rules.\n  - If you decide to proceed with the payment (e.g., the fingerprint is not on a blocklist, or matches a trusted customer's previous payment method): [Capture the order](https://developer.revolut.com/docs/api/merchant#capture-order).\n  - If you decide not to proceed with the payment (e.g., the fingerprint matches a known fraudulent fingerprint, or exhibits suspicious patterns): [Cancel the order](https://developer.revolut.com/docs/api/merchant#cancel-order).",
    examples: ['1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY='],
  })

export type FingerprintSchema = z.infer<typeof FingerprintSchema>

export const NetworkTransactionIdSchema = z
  .string()
  .meta({
    description:
      'The Network Transaction ID (NTI) is a unique identifier assigned by the card scheme (e.g., Visa or Mastercard) to a card transaction.\n\nIt can be used to trace the transaction across the payment network, link recurring or instalment payments to the original authorisation, and support dispute resolution.',
  })

export type NetworkTransactionIdSchema = z.infer<typeof NetworkTransactionIdSchema>

export const ApplePaySchema = z
  .object({
    id: SavedPaymentMethodIdSchema.exactOptional(),
    type: PaymentMethodTypeSchema,
    card_brand: z
      .enum(['visa', 'mastercard', 'american_express'])
      .meta({ description: 'The type of the card.' })
      .exactOptional(),
    funding: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({ description: 'The type of card funding.' })
      .exactOptional(),
    commercial: PaymentMethodCommercialSchema.exactOptional(),
    card_country_code: z
      .string()
      .meta({ description: 'The 2-letter country code of the country where the card was issued.' })
      .exactOptional(),
    card_bin: z.string().length(6).meta({ description: 'The BIN of the card.' }).exactOptional(),
    card_last_four: z
      .string()
      .length(4)
      .meta({ description: 'The last four digits of the card number.' })
      .exactOptional(),
    card_expiry: z
      .string()
      .meta({ description: 'The expiry date of the card in the format of MM/YY.' })
      .exactOptional(),
    cardholder_name: z
      .string()
      .meta({ description: 'The name of the cardholder.' })
      .exactOptional(),
    checks: CardChecksV2Schema.exactOptional(),
    authorisation_code: AuthorisationCodeSchema.exactOptional(),
    arn: ArnSchema.exactOptional(),
    capture_deadline: CaptureDeadlineSchema.exactOptional(),
    terminal_hardware_id: TerminalHardwareIdSchema.exactOptional(),
    fingerprint: FingerprintSchema.exactOptional(),
    network_transaction_id: NetworkTransactionIdSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of a card used via Apple Pay.' })

export type ApplePaySchema = z.infer<typeof ApplePaySchema>

export const CardSchema = z
  .object({
    id: SavedPaymentMethodIdSchema.exactOptional(),
    type: PaymentMethodTypeSchema,
    card_brand: z
      .enum(['visa', 'mastercard', 'american_express'])
      .meta({ description: 'The type of the card.' })
      .exactOptional(),
    funding: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({ description: 'The type of card funding.' })
      .exactOptional(),
    commercial: PaymentMethodCommercialSchema.exactOptional(),
    card_country_code: z
      .string()
      .meta({ description: 'The 2-letter country code of the country where the card was issued.' })
      .exactOptional(),
    card_bin: z.string().length(6).meta({ description: 'The BIN of the card.' }).exactOptional(),
    card_last_four: z
      .string()
      .length(4)
      .meta({ description: 'The last four digits of the card number.' })
      .exactOptional(),
    card_expiry: z
      .string()
      .meta({ description: 'The expiry date of the card in the format of MM/YY.' })
      .exactOptional(),
    cardholder_name: z
      .string()
      .meta({ description: 'The name of the cardholder.' })
      .exactOptional(),
    checks: CardChecksV2Schema.exactOptional(),
    authorisation_code: AuthorisationCodeSchema.exactOptional(),
    arn: ArnSchema.exactOptional(),
    capture_deadline: CaptureDeadlineSchema.exactOptional(),
    terminal_hardware_id: TerminalHardwareIdSchema.exactOptional(),
    fingerprint: FingerprintSchema.exactOptional(),
    network_transaction_id: NetworkTransactionIdSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of the card used for the payment.' })

export type CardSchema = z.infer<typeof CardSchema>

export const GooglePaySchema = z
  .object({
    id: SavedPaymentMethodIdSchema.exactOptional(),
    type: PaymentMethodTypeSchema,
    card_brand: z
      .enum(['visa', 'mastercard', 'american_express'])
      .meta({ description: 'The type of the card.' })
      .exactOptional(),
    funding: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({ description: 'The type of card funding.' })
      .exactOptional(),
    commercial: PaymentMethodCommercialSchema.exactOptional(),
    card_country_code: z
      .string()
      .meta({ description: 'The 2-letter country code of the country where the card was issued.' })
      .exactOptional(),
    card_bin: z.string().length(6).meta({ description: 'The BIN of the card.' }).exactOptional(),
    card_last_four: z
      .string()
      .length(4)
      .meta({ description: 'The last four digits of the card number.' })
      .exactOptional(),
    card_expiry: z
      .string()
      .meta({ description: 'The expiry date of the card in the format of MM/YY.' })
      .exactOptional(),
    cardholder_name: z
      .string()
      .meta({ description: 'The name of the cardholder.' })
      .exactOptional(),
    checks: CardChecksV2Schema.exactOptional(),
    authorisation_code: AuthorisationCodeSchema.exactOptional(),
    arn: ArnSchema.exactOptional(),
    capture_deadline: CaptureDeadlineSchema.exactOptional(),
    terminal_hardware_id: TerminalHardwareIdSchema.exactOptional(),
    fingerprint: FingerprintSchema.exactOptional(),
    network_transaction_id: NetworkTransactionIdSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of a card used via Google Pay.' })

export type GooglePaySchema = z.infer<typeof GooglePaySchema>

export const RevolutPayCardSchema = z
  .object({
    id: SavedPaymentMethodIdSchema.exactOptional(),
    type: PaymentMethodTypeSchema,
    card_brand: z
      .enum(['visa', 'mastercard', 'american_express'])
      .meta({ description: 'The type of the card.' })
      .exactOptional(),
    funding: z
      .enum(['credit', 'debit', 'prepaid'])
      .meta({ description: 'The type of card funding.' })
      .exactOptional(),
    commercial: PaymentMethodCommercialSchema.exactOptional(),
    card_country_code: z
      .string()
      .meta({ description: 'The 2-letter country code of the country where the card was issued.' })
      .exactOptional(),
    card_bin: z.string().length(6).meta({ description: 'The BIN of the card.' }).exactOptional(),
    card_last_four: z
      .string()
      .length(4)
      .meta({ description: 'The last four digits of the card number.' })
      .exactOptional(),
    card_expiry: z
      .string()
      .meta({ description: 'The expiry date of the card in the format of MM/YY.' })
      .exactOptional(),
    cardholder_name: z
      .string()
      .meta({ description: 'The name of the cardholder.' })
      .exactOptional(),
    checks: CardChecksV2Schema.exactOptional(),
    authorisation_code: AuthorisationCodeSchema.exactOptional(),
    arn: ArnSchema.exactOptional(),
    capture_deadline: CaptureDeadlineSchema.exactOptional(),
    terminal_hardware_id: TerminalHardwareIdSchema.exactOptional(),
    fingerprint: FingerprintSchema.exactOptional(),
    network_transaction_id: NetworkTransactionIdSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of a card used via Revolut Pay.' })

export type RevolutPayCardSchema = z.infer<typeof RevolutPayCardSchema>

export const RevolutPayAccountSchema = z
  .object({
    id: SavedPaymentMethodIdSchema.exactOptional(),
    type: PaymentMethodTypeSchema,
    commercial: PaymentMethodCommercialSchema.exactOptional(),
    fingerprint: FingerprintSchema.exactOptional(),
  })
  .meta({
    description:
      'Revolut Pay account payment method details, including the saved payment method ID and fingerprint.',
  })

export type RevolutPayAccountSchema = z.infer<typeof RevolutPayAccountSchema>

export const SepaDirectDebitDebtorIbanLastFourSchema = z
  .string()
  .length(4)
  .meta({ description: "The last four digits of the debtor's IBAN." })

export type SepaDirectDebitDebtorIbanLastFourSchema = z.infer<
  typeof SepaDirectDebitDebtorIbanLastFourSchema
>

export const SepaDirectDebitDebtorNameSchema = z
  .string()
  .meta({ description: 'The full name of the debtor as provided in the mandate.' })

export type SepaDirectDebitDebtorNameSchema = z.infer<typeof SepaDirectDebitDebtorNameSchema>

export const SepaDirectDebitMandateReferenceSchema = z
  .string()
  .meta({
    description:
      'The unique mandate reference generated by Revolut. Include this in pre-debit notifications sent to your customers.',
  })

export type SepaDirectDebitMandateReferenceSchema = z.infer<
  typeof SepaDirectDebitMandateReferenceSchema
>

export const SepaDirectDebitSchema = z
  .object({
    id: SavedPaymentMethodIdSchema.exactOptional(),
    type: PaymentMethodTypeSchema,
    debtor_iban_last_four: SepaDirectDebitDebtorIbanLastFourSchema.exactOptional(),
    debtor_name: SepaDirectDebitDebtorNameSchema.exactOptional(),
    mandate_reference: SepaDirectDebitMandateReferenceSchema.exactOptional(),
  })
  .meta({
    description:
      'Object containing details of a SEPA Direct Debit payment.\n\n:::info\nFor more information, see: [SEPA Direct Debit server-to-server integration](https://developer.revolut.com/docs/guides/merchant/accept-payments/payment-methods/sepa-direct-debit/server-to-server)\n:::',
  })

export type SepaDirectDebitSchema = z.infer<typeof SepaDirectDebitSchema>

export const PaymentMethodV2Schema = z
  .xor([
    z.intersection(ApplePaySchema, z.object({ type: z.literal('apple_pay') })),
    z.intersection(CardSchema, z.object({ type: z.literal('card') })),
    z.intersection(GooglePaySchema, z.object({ type: z.literal('google_pay') })),
    z.intersection(RevolutPayCardSchema, z.object({ type: z.literal('revolut_pay_card') })),
    z.intersection(RevolutPayAccountSchema, z.object({ type: z.literal('revolut_pay_account') })),
    z.intersection(SepaDirectDebitSchema, z.object({ type: z.literal('sepa_direct_debit') })),
  ])
  .meta({ description: 'The details of the payment method used to make the payment.' })

export type PaymentMethodV2Schema = z.infer<typeof PaymentMethodV2Schema>

export const AuthenticationChallengeTypeSchema = z
  .enum(['three_ds', 'three_ds_fingerprint'])
  .meta({ description: 'Type of the authentication challenge the payment triggers.' })

export type AuthenticationChallengeTypeSchema = z.infer<typeof AuthenticationChallengeTypeSchema>

export const ThreeDsSchema = z
  .object({
    type: AuthenticationChallengeTypeSchema,
    acs_url: z.url().meta({ description: 'The URL of the authentication challenge.' }),
  })
  .meta({ description: 'Information about the 3DS challenge.' })

export type ThreeDsSchema = z.infer<typeof ThreeDsSchema>

export const ThreeDsFingerprintSchema = z
  .object({
    type: AuthenticationChallengeTypeSchema,
    fingerprint_url: z
      .url()
      .meta({ description: 'The URL of the fingerprint. (Used only internally by Revolut.)' }),
    fingerprint_data: z
      .string()
      .meta({
        description:
          'Data about the fingerprint used for authentication. (Used only internally\nby Revolut.)',
      }),
  })
  .meta({ description: 'Information about the 3DS fingerprint challenge.' })

export type ThreeDsFingerprintSchema = z.infer<typeof ThreeDsFingerprintSchema>

export const AuthenticationChallengeSchema = z
  .xor([
    z.intersection(ThreeDsSchema, z.object({ type: z.literal('three_ds') })),
    z.intersection(ThreeDsFingerprintSchema, z.object({ type: z.literal('three_ds_fingerprint') })),
  ])
  .meta({
    description:
      "Details about the authentication challenge that should be performed to complete the authentication process. For more information about Revolut's 3DS solution, see: [3D Secure overview](https://developer.revolut.com/docs/guides/merchant/reference/3d-secure).\n\nOnly returned if the payment's state is `authentication_challenge`.",
  })

export type AuthenticationChallengeSchema = z.infer<typeof AuthenticationChallengeSchema>

export const AddressV2Schema = z
  .object({
    street_line_1: z
      .string()
      .max(100)
      .meta({ description: 'Street line 1 information.' })
      .exactOptional(),
    street_line_2: z
      .string()
      .max(100)
      .meta({ description: 'Street line 2 information.' })
      .exactOptional(),
    region: z
      .string()
      .max(100)
      .meta({ description: 'The region associated with the address.' })
      .exactOptional(),
    city: z
      .string()
      .max(100)
      .meta({ description: 'The city associated with the address.' })
      .exactOptional(),
    country_code: z
      .string()
      .max(2)
      .meta({
        description: 'The 2-letter country code of the country associated with the address.',
      }),
    postcode: z
      .string()
      .max(100)
      .meta({ description: 'The postcode associated with the address.' }),
  })
  .meta({ description: 'Object containing address details.' })

export type AddressV2Schema = z.infer<typeof AddressV2Schema>

export const PaymentRiskLevelSchema = z
  .enum(['low', 'high'])
  .meta({
    description:
      'The risk level of the card.\n\nIf the risk level is `high`, the payment might be declined.',
  })

export type PaymentRiskLevelSchema = z.infer<typeof PaymentRiskLevelSchema>

export const FeeSchema = z
  .object({
    type: z
      .enum(['fx', 'acquiring'])
      .meta({ description: 'The type of the order fee.' })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount of the payment fee (minor currency unit). For example, enter `7034` for €70.34 in the field.',
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the payment fee. [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
      })
      .exactOptional(),
  })
  .meta({ description: 'A fee applied to an order, including its type, amount, and currency.' })

export type FeeSchema = z.infer<typeof FeeSchema>

export const FeesSchema = z.array(FeeSchema).meta({ description: 'The details of the order fee.' })

export type FeesSchema = z.infer<typeof FeesSchema>

export const PayerSchema = z
  .object({
    email: EmailSchema.meta({
      description: 'The email of the person who made the payment.',
    }).exactOptional(),
    phone: PhoneSchema.meta({
      description:
        'The phone number of the payer in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
    }).exactOptional(),
  })
  .meta({
    description:
      'The person who made the payment. This object is present when an email or phone number is provided during the payment flow.\n\nCapturing payer details lets you identify exactly who authorised the charge, reach the right person for receipts or refund queries, and support compliance or fraud-review workflows where the paying identity matters.',
  })

export type PayerSchema = z.infer<typeof PayerSchema>

export const PaymentV2Schema = z
  .object({
    id: PaymentIdSchema,
    state: PaymentStateV2Schema,
    decline_reason: DeclineReasonV2Schema.exactOptional(),
    bank_message: BankMessageSchema.exactOptional(),
    created_at: PaymentCreatedSchema,
    updated_at: PaymentUpdatedSchema,
    token: PaymentTokenSchema.exactOptional(),
    amount: PaymentAmountSchema,
    authorised_amount: PaymentAuthorisedAmountSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    settled_amount: PaymentSettledAmountSchema.exactOptional(),
    settled_currency: PaymentSettledCurrencySchema.exactOptional(),
    payment_method: PaymentMethodV2Schema.exactOptional(),
    authentication_challenge: AuthenticationChallengeSchema.exactOptional(),
    billing_address: AddressV2Schema.exactOptional(),
    risk_level: PaymentRiskLevelSchema.exactOptional(),
    fees: FeesSchema.exactOptional(),
    payer: PayerSchema.exactOptional(),
  })
  .meta({
    description:
      'Represents a payment for an order.\n\nFor pre-authorised payments, the `authorised_amount` field tracks the currently authorised amount, which may differ from `amount` during incremental authorisation processing.',
  })

export type PaymentV2Schema = z.infer<typeof PaymentV2Schema>

export const IncrementReferenceSchema = z
  .string()
  .max(255)
  .meta({
    description:
      'External reference for this incremental authorisation.\n\n:::tip\nUse your internal charge or invoice ID. This reference is returned in webhooks for easy matching to your system.\n:::',
    examples: ['CHG-67890'],
  })

export type IncrementReferenceSchema = z.infer<typeof IncrementReferenceSchema>

export const IncrementalAuthorisationSchema = z
  .object({
    new_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The new total amount requested in this increment (in minor units).',
        examples: [600],
      })
      .exactOptional(),
    old_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The previously authorised amount before this increment (in minor units).',
        examples: [500],
      })
      .exactOptional(),
    state: z
      .enum(['pending', 'processing', 'authorised', 'declined', 'failed'])
      .meta({
        description:
          'The state of this incremental authorization attempt.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Increment registered in system, not yet submitted to card network |\n| `processing` | Increment is being processed by card network |\n| `authorised` | Increment was successfully authorised |\n| `declined` | Increment was declined by card issuer |\n| `failed` | Increment failed due to technical error (not an issuer decline) |',
      })
      .exactOptional(),
    reference: IncrementReferenceSchema.exactOptional(),
    line_items: z
      .array(LineItemSchema)
      .meta({
        description:
          'Line items associated with this increment (if provided).\n\n:::note\nIf the increment is successful, these line items will override the existing order line items.\n:::',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'Reason why increment was declined or failed.\n\n:::note\nOnly present when `state` is `declined` or `failed`.\n:::',
        examples: ['insufficient_funds'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single incremental authorisation attempt on an order.\n\nThe `incremental_authorisations` array tracks all increment attempts (successful and failed) in chronological order.',
  })

export type IncrementalAuthorisationSchema = z.infer<typeof IncrementalAuthorisationSchema>

export const IncrementalAuthorisationsSchema = z
  .array(IncrementalAuthorisationSchema)
  .meta({
    description:
      'History of incremental authorisation attempts for this order.\n\nOnly present for orders with `authorisation_type: pre_authorisation`.\n\nContains all increment attempts in chronological order.',
  })

export type IncrementalAuthorisationsSchema = z.infer<typeof IncrementalAuthorisationsSchema>

export const CheckoutUrlSchema = z
  .url()
  .meta({ description: 'Link to a checkout page hosted by Revolut.' })

export type CheckoutUrlSchema = z.infer<typeof CheckoutUrlSchema>

export const OrderV4Schema = z
  .object({
    id: OrderIdSchema.exactOptional(),
    token: OrderTokenSchema.exactOptional(),
    type: OrderTypeV2Schema.exactOptional(),
    state: OrderStateSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the order was created.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the order was last updated.' })
      .exactOptional(),
    description: OrderDescriptionSchema.exactOptional(),
    capture_mode: CaptureModeV2Schema.exactOptional(),
    authorisation_type: AuthorisationTypeSchema.exactOptional(),
    cancel_authorised_after: CancelAuthorisedAfterSchema.exactOptional(),
    amount: OrderAmountV2Schema.exactOptional(),
    outstanding_amount: OutstandingAmountSchema.exactOptional(),
    refunded_amount: RefundedAmountSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    settlement_currency: SettlementCurrencySchema.exactOptional(),
    customer: CustomerV2Schema.exactOptional(),
    payments: z
      .array(PaymentV2Schema)
      .meta({
        description:
          'The details of all the payments that have been made towards this order (successful or unsuccessful). If no payment attempts have been submitted towards this order, this array is omitted from the response.',
      })
      .exactOptional(),
    incremental_authorisations: IncrementalAuthorisationsSchema.exactOptional(),
    location_id: LocationIdSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    industry_data: IndustryDataSchema.exactOptional(),
    merchant_order_data: MerchantOrderDataSchema.exactOptional(),
    upcoming_payment_data: UpcomingPaymentSchema.exactOptional(),
    checkout_url: CheckoutUrlSchema.exactOptional(),
    redirect_url: RedirectUrlSchema.exactOptional(),
    shipping: ShippingSchema.exactOptional(),
    enforce_challenge: EnforceChallengeV2Schema.exactOptional(),
    line_items: LineItemsSchema.exactOptional(),
    statement_descriptor_suffix: StatementDescriptorSuffixSchema.exactOptional(),
    related_order_id: RelatedOrderIdSchema.exactOptional(),
    subscription_data: SubscriptionDataSchema.exactOptional(),
  })
  .meta({
    description:
      'An order object with its current state, amount, and payment details. Use its unique `id` to retrieve, capture, cancel, or refund the order.',
  })

export type OrderV4Schema = z.infer<typeof OrderV4Schema>

export const OrderUpdateV4Schema = z
  .object({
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
  })
  .meta({ description: 'Object schema containing information about order update request.' })

export type OrderUpdateV4Schema = z.infer<typeof OrderUpdateV4Schema>

export const IncrementAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(1n))
  .meta({
    description:
      'The new total amount to be authorised (in minor units, e.g., cents).\n\nThis should be the **full new amount**, not the increment value.\nFor example, if the current authorised amount is `500` and you want to add 100, pass `600`.\n\n:::warning\n- Must be greater than or equal to the current authorised amount (incrementing with same amount allowed to extend capture deadline for Mastercard)\n- The sum of all increment amounts cannot exceed 5x the initial authorised amount (e.g., initial amount £100 allows up to £500 in total increments)\n:::',
    examples: [600],
  })

export type IncrementAmountSchema = z.infer<typeof IncrementAmountSchema>

export const IncrementalAuthorisationRequestSchema = z
  .object({
    amount: IncrementAmountSchema,
    reference: IncrementReferenceSchema.exactOptional(),
    line_items: LineItemsSchema.exactOptional(),
  })
  .meta({
    description:
      'Request body for incrementing an existing payment authorisation with additional amount, reference, or line items.',
  })

export type IncrementalAuthorisationRequestSchema = z.infer<
  typeof IncrementalAuthorisationRequestSchema
>

export const OrderCaptureAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'Specify an amount to capture, in minor currency units. The amount must not exceed the authorised amount.\n\nAn order can only be captured once. Partial capture is supported by sending an amount lower than the authorised amount. The uncaptured amount will be voided.\n\nIf you resend a capture request for an order that is already captured, no additional capture is performed. Resending with the same amount returns the current order state, while resending with a different amount returns an error.\n\nIf not provided, it defaults to the authorised amount (full capture will be executed).',
  })

export type OrderCaptureAmountSchema = z.infer<typeof OrderCaptureAmountSchema>

export const OrderCaptureV2Schema = z
  .object({
    amount: OrderCaptureAmountSchema.exactOptional(),
    line_items: LineItemsSchema.exactOptional(),
  })
  .meta({
    description:
      'Order capture request parameters.\n\nYou can optionally provide line items when capturing an order. This is useful when you need to adjust the final order details at capture time (for example, when doing partial captures with specific items, or when the final delivered items differ from the initial authorisation).\n\n:::warning\nIf you provide `line_items` when capturing, they will **overwrite** the original line items that were provided during order creation or update. Make sure to include all the items you want to be associated with the captured order.\n:::',
  })

export type OrderCaptureV2Schema = z.infer<typeof OrderCaptureV2Schema>

export const RefundAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The amount to be refunded, specified in the smallest currency unit (e.g., cents for USD, pence for GBP).',
    examples: [100],
  })

export type RefundAmountSchema = z.infer<typeof RefundAmountSchema>

export const RefundCurrencySchema = z
  .string()
  .length(3)
  .meta({
    description:
      '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n**Must match the `currency` of the original order to be refunded.**\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
  })

export type RefundCurrencySchema = z.infer<typeof RefundCurrencySchema>

export const OrderRefundV2Schema = z
  .object({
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
  })
  .meta({ description: 'The request body for creating a refund order.' })

export type OrderRefundV2Schema = z.infer<typeof OrderRefundV2Schema>

export const RevolutPayAccountLegacySchema = z
  .object({
    type: z
      .enum(['card', 'revolut_pay'])
      .meta({ description: 'The type of payment method used to pay for the order.' }),
    subtype: z
      .enum(['revolut_account', 'card'])
      .meta({
        description:
          'Indicates whether the customer used their card or Revolut account via Revolut Pay.',
      }),
    id: SavedPaymentMethodIdSchema.exactOptional(),
  })
  .meta({
    description:
      'Revolut Pay account payment method details, used when the customer paid via their Revolut account.',
  })

export type RevolutPayAccountLegacySchema = z.infer<typeof RevolutPayAccountLegacySchema>

export const RevolutPayCardLegacySchema = z
  .object({
    type: z
      .enum(['card', 'revolut_pay'])
      .meta({ description: 'The type of payment method used to pay for the order.' }),
    subtype: z
      .enum(['revolut_account', 'card'])
      .meta({
        description:
          'Indicates whether the customer used their card or Revolut account via Revolut Pay.',
      }),
    id: SavedPaymentMethodIdSchema.exactOptional(),
    brand: z.string().meta({ description: 'The type of the card.' }).exactOptional(),
    last_four: z
      .string()
      .meta({ description: 'The last four digits of the card number.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Revolut Pay card payment method details, used when the customer paid via a card through Revolut Pay.',
  })

export type RevolutPayCardLegacySchema = z.infer<typeof RevolutPayCardLegacySchema>

export const RevolutPaySchema = z
  .xor([
    z.intersection(
      RevolutPayAccountLegacySchema,
      z.object({ subtype: z.literal('revolut_pay_account') }),
    ),
    z.intersection(
      RevolutPayCardLegacySchema,
      z.object({ subtype: z.literal('revolut_pay_card') }),
    ),
  ])
  .meta({
    description:
      'Revolut Pay payment method details, discriminated by subtype into account or card variants.',
  })

export type RevolutPaySchema = z.infer<typeof RevolutPaySchema>

export const CardForPaymentDetailsSchema = z
  .object({
    type: z
      .enum(['card', 'revolut_pay'])
      .meta({ description: 'The type of payment method used to pay for the order.' }),
    brand: z.string().meta({ description: 'The type of the card.' }).exactOptional(),
    last_four: z
      .string()
      .meta({ description: 'The last four digits of the card number.' })
      .exactOptional(),
    id: SavedPaymentMethodIdSchema.exactOptional(),
  })
  .meta({ description: 'Card payment method details returned in the payment retrieval response.' })

export type CardForPaymentDetailsSchema = z.infer<typeof CardForPaymentDetailsSchema>

export const PaymentRetrievalSchema = z
  .object({
    id: PaymentIdSchema,
    order_id: OrderIdSchema,
    payment_method: z
      .xor([
        z.intersection(RevolutPaySchema, z.object({ type: z.literal('revolut_pay') })),
        z.intersection(CardForPaymentDetailsSchema, z.object({ type: z.literal('card') })),
        z.intersection(SepaDirectDebitSchema, z.object({ type: z.literal('sepa_direct_debit') })),
      ])
      .meta({ description: 'The payment method used to pay for the order.' }),
    token: PaymentTokenSchema.exactOptional(),
    amount: PaymentAmountSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    state: PaymentStateV2Schema.exactOptional(),
    decline_reason: DeclineReasonV2Schema.exactOptional(),
    authentication_challenge: AuthenticationChallengeSchema.exactOptional(),
  })
  .meta({
    description:
      'A payment object retrieved from the API, including its method, amount, state, and optional authentication challenge.',
  })

export type PaymentRetrievalSchema = z.infer<typeof PaymentRetrievalSchema>

export const BrowserEnvironmentSchema = z
  .object({
    type: z
      .literal('browser')
      .meta({
        description: 'Type of environment where the payment was made.',
        examples: ['browser'],
      }),
    time_zone_utc_offset: z
      .int()
      .meta({ description: 'Defines the offset to UTC in minutes.', examples: [180] }),
    color_depth: z
      .int()
      .meta({ description: "The browser's available colour depth.", examples: [32] }),
    screen_width: z
      .int()
      .meta({ description: "The browser's screen width in pixels.", examples: [1920] }),
    screen_height: z
      .int()
      .meta({ description: "The browser's screen height in pixels.", examples: [1080] }),
    java_enabled: z
      .boolean()
      .meta({ description: 'Indicates if the browser has Java enabled.', examples: [false] }),
    challenge_window_width: z
      .int()
      .meta({
        description:
          'Defines the width of the pop-up window where the authentication challenge appears.',
        examples: [640],
      })
      .exactOptional(),
    browser_url: z
      .url()
      .meta({
        description: 'The URL of the page where the payment was initiated.',
        examples: ['https://business.revolut.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Browser environment' })

export type BrowserEnvironmentSchema = z.infer<typeof BrowserEnvironmentSchema>

export const EnvironmentSchema = z
  .xor([z.intersection(BrowserEnvironmentSchema, z.object({ type: z.literal('browser') }))])
  .meta({
    description:
      'Environment object, indicating in which environment the payment was made.\n\n:::warning\nOnly required if `initiator: customer`.\n:::\n\n:::note\nOnly `browser` is available at the moment.\n:::',
  })

export type EnvironmentSchema = z.infer<typeof EnvironmentSchema>

export const SavedPaymentMethodSchema = z
  .object({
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
  })
  .meta({
    description:
      'A saved payment method used to pay for an order, including type, ID, initiator, and environment.',
  })

export type SavedPaymentMethodSchema = z.infer<typeof SavedPaymentMethodSchema>

export const NextPageTokenSchema = z
  .uuid()
  .meta({
    description:
      'Token for retrieving the next page of results. Use this token as the value of the `page_token` query parameter in your next request to retrieve the next page.\n\nIf not present, there are no more results to retrieve.',
  })

export type NextPageTokenSchema = z.infer<typeof NextPageTokenSchema>

export const CustomerSimplifiedSchema = z
  .object({
    id: CustomerIdSchema,
    full_name: FullNameSchema.exactOptional(),
    email: EmailSchema,
    phone: PhoneSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the customer was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the customer was last updated.' }),
  })
  .meta({ description: 'A customer object.' })

export type CustomerSimplifiedSchema = z.infer<typeof CustomerSimplifiedSchema>

export const CustomersSchema = z
  .object({
    next_page_token: NextPageTokenSchema.exactOptional(),
    customers: z.array(CustomerSimplifiedSchema).meta({ description: 'List of customers.' }),
  })
  .meta({ description: 'A paginated list of customers.' })

export type CustomersSchema = z.infer<typeof CustomersSchema>

export const CustomerCreationV2Schema = z
  .object({
    full_name: FullNameSchema.exactOptional(),
    email: EmailSchema,
    phone: PhoneSchema.exactOptional(),
    date_of_birth: DateOfBirthSchema.exactOptional(),
  })
  .meta({ description: 'The request body for creating a customer.' })

export type CustomerCreationV2Schema = z.infer<typeof CustomerCreationV2Schema>

export const CustomerCreatedSchema = z
  .object({
    id: CustomerIdSchema,
    full_name: FullNameSchema.exactOptional(),
    email: EmailSchema,
    phone: PhoneSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the customer was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the customer was last updated.' }),
  })
  .meta({ description: 'A customer object.' })

export type CustomerCreatedSchema = z.infer<typeof CustomerCreatedSchema>

export const PaymentMethodIdSchema = z
  .uuid()
  .meta({ description: 'Unique identifier for the payment method.' })

export type PaymentMethodIdSchema = z.infer<typeof PaymentMethodIdSchema>

export const PaymentMethodTypeV2Schema = z
  .enum(['card', 'revolut_pay', 'sepa_direct_debit'])
  .meta({ description: 'The type of the payment method.' })

export type PaymentMethodTypeV2Schema = z.infer<typeof PaymentMethodTypeV2Schema>

export const SavedForSchema = z
  .enum(['customer', 'merchant'])
  .meta({
    description:
      'Indicates in which case this saved payment method can be used for payments.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | This payment method can be used only when the customer is on the checkout page. |\n| `merchant` | This payment method can be used without the customer being on the checkout page, and the merchant can initiate transactions, for example, to take payments for recurring transactions. |',
  })

export type SavedForSchema = z.infer<typeof SavedForSchema>

export const PaymentMethodCreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'The date and time the payment method was added.' })

export type PaymentMethodCreatedAtSchema = z.infer<typeof PaymentMethodCreatedAtSchema>

export const CardBinSchema = z
  .string()
  .meta({
    description:
      'The BIN (Bank Identification Number) of the payment card, typically the first 6-8 digits.',
  })

export type CardBinSchema = z.infer<typeof CardBinSchema>

export const CardLastFourSchema = z
  .string()
  .length(4)
  .meta({ description: 'The last four digits of the payment card number.' })

export type CardLastFourSchema = z.infer<typeof CardLastFourSchema>

export const CardExpiryMonthSchema = z
  .int()
  .meta({ description: 'The expiry month of the payment card.' })

export type CardExpiryMonthSchema = z.infer<typeof CardExpiryMonthSchema>

export const CardExpiryYearSchema = z
  .int()
  .meta({ description: 'The expiry year of the payment card.' })

export type CardExpiryYearSchema = z.infer<typeof CardExpiryYearSchema>

export const CardholderNameSchema = z
  .string()
  .meta({ description: 'The name of the cardholder as it appears on the card.' })

export type CardholderNameSchema = z.infer<typeof CardholderNameSchema>

export const CardBrandV2Schema = z
  .enum(['visa', 'mastercard', 'american_express'])
  .meta({ description: 'The brand of the payment card.' })

export type CardBrandV2Schema = z.infer<typeof CardBrandV2Schema>

export const CardFundingV2Schema = z
  .enum(['debit', 'credit', 'prepaid'])
  .meta({ description: 'The funding type of the payment card.' })

export type CardFundingV2Schema = z.infer<typeof CardFundingV2Schema>

export const CardIssuerSchema = z
  .string()
  .meta({ description: 'The name of the card-issuing bank or institution.' })

export type CardIssuerSchema = z.infer<typeof CardIssuerSchema>

export const CardIssuerCountrySchema = z
  .string()
  .length(2)
  .meta({
    description:
      'The ISO 3166-1 alpha-2 country code of the country where the payment card was issued.',
  })

export type CardIssuerCountrySchema = z.infer<typeof CardIssuerCountrySchema>

export const BillingAddressSchema = z
  .object({
    street_line_1: z
      .string()
      .max(100)
      .meta({ description: 'Primary address line.' })
      .exactOptional(),
    street_line_2: z
      .string()
      .max(100)
      .meta({ description: 'Secondary address line, such as floor and apartment number.' })
      .exactOptional(),
    region: z
      .string()
      .max(100)
      .meta({ description: 'State or province of the address.' })
      .exactOptional(),
    city: z.string().max(100).meta({ description: 'City of the address.' }).exactOptional(),
    country_code: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({ description: 'ISO 2-letter country code.' }),
    postcode: z.string().max(100).meta({ description: 'Postal code of the address.' }),
  })
  .meta({ description: 'The billing address associated with the payment method.' })

export type BillingAddressSchema = z.infer<typeof BillingAddressSchema>

export const CardV2Schema = z
  .object({
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: SavedForSchema.exactOptional(),
    created_at: PaymentMethodCreatedAtSchema,
    bin: CardBinSchema.exactOptional(),
    last_four: CardLastFourSchema.exactOptional(),
    expiry_month: CardExpiryMonthSchema.exactOptional(),
    expiry_year: CardExpiryYearSchema.exactOptional(),
    cardholder_name: CardholderNameSchema.exactOptional(),
    brand: CardBrandV2Schema.exactOptional(),
    funding: CardFundingV2Schema.exactOptional(),
    issuer: CardIssuerSchema.exactOptional(),
    issuer_country: CardIssuerCountrySchema.exactOptional(),
    billing_address: BillingAddressSchema.exactOptional(),
    terminal_hardware_id: TerminalHardwareIdSchema.exactOptional(),
  })
  .meta({
    description:
      'A saved card payment method.\n\n:::note\nThe `checks` object (3DS, CVV, address verification) is not included as it is specific to the transactional payment context.\n:::',
  })

export type CardV2Schema = z.infer<typeof CardV2Schema>

export const RevolutPayV2Schema = z
  .object({
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: SavedForSchema.exactOptional(),
    created_at: PaymentMethodCreatedAtSchema,
  })
  .meta({
    description:
      'A saved Revolut Pay payment method on a customer profile.\n\nBoth Revolut Pay card-backed and account-to-account (A2A) variants are\nrepresented by this single type at the saved payment method level.\nNo underlying card details are exposed here; use the order-level\n`payments[].payment_method` object (types `revolut_pay_card` /\n`revolut_pay_account`) for per-transaction details.',
  })

export type RevolutPayV2Schema = z.infer<typeof RevolutPayV2Schema>

export const SepaDirectDebitV2Schema = z
  .object({
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: SavedForSchema.exactOptional(),
    debtor_iban_last_four: SepaDirectDebitDebtorIbanLastFourSchema.exactOptional(),
    debtor_name: SepaDirectDebitDebtorNameSchema.exactOptional(),
    mandate_reference: SepaDirectDebitMandateReferenceSchema.exactOptional(),
    billing_address: BillingAddressSchema.exactOptional(),
    created_at: PaymentMethodCreatedAtSchema,
  })
  .meta({
    description:
      'A saved SEPA Direct Debit payment method on a customer profile.\n\n:::info\nFor more information, see: [SEPA Direct Debit server-to-server integration](https://developer.revolut.com/docs/guides/merchant/accept-payments/payment-methods/sepa-direct-debit/server-to-server)\n:::',
  })

export type SepaDirectDebitV2Schema = z.infer<typeof SepaDirectDebitV2Schema>

export const PaymentMethodV4Schema = z
  .xor([
    z.intersection(CardV2Schema, z.object({ type: z.literal('card') })),
    z.intersection(RevolutPayV2Schema, z.object({ type: z.literal('revolut_pay') })),
    z.intersection(SepaDirectDebitV2Schema, z.object({ type: z.literal('sepa_direct_debit') })),
  ])
  .meta({
    description:
      'A saved payment method on a customer profile.\n\nUse the `type` field to determine the specific payment method variant.\n\n:::note\nThis schema represents a stored credential available for future charges and supports three types: `card`, `revolut_pay`, and `sepa_direct_debit`.\n\nIt differs from the `payment_method` object on a Payment, which is a transactional snapshot of how a specific charge was executed and includes additional detail such as wallet wrappers (`apple_pay`, `google_pay`) and Revolut Pay funding source (`revolut_pay_card` vs `revolut_pay_account`).\n:::',
  })

export type PaymentMethodV4Schema = z.infer<typeof PaymentMethodV4Schema>

export const CustomerV3Schema = z
  .object({
    id: CustomerIdSchema,
    full_name: FullNameSchema.exactOptional(),
    email: EmailSchema,
    phone: PhoneSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the customer was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the customer was last updated.' }),
    payment_methods: z
      .array(PaymentMethodV4Schema)
      .meta({
        description:
          'Saved payment methods associated with this customer. Each entry represents a\npayment method authorised for future charges. Two types are supported: `card`\n(with full card details) and `revolut_pay` (covers both card-backed and\naccount-to-account Revolut Pay variants). Use the `type` field on each item\nto identify the variant.',
      }),
  })
  .meta({ description: 'A customer object.' })

export type CustomerV3Schema = z.infer<typeof CustomerV3Schema>

export const CustomerUpdateV2Schema = z
  .object({
    full_name: FullNameSchema.exactOptional(),
    email: EmailSchema.exactOptional(),
    phone: PhoneSchema.exactOptional(),
    date_of_birth: DateOfBirthSchema.exactOptional(),
  })
  .meta({
    description:
      'The request body for updating a customer.\n\nAll fields are optional. Only the fields provided in the request will be updated.\n\n:::note\n`business_name` is not supported in this version of the API.\n:::',
  })

export type CustomerUpdateV2Schema = z.infer<typeof CustomerUpdateV2Schema>

export const CustomerPaymentMethodsV2Schema = z
  .object({
    payment_methods: z
      .array(PaymentMethodV4Schema)
      .meta({
        description:
          'Saved payment methods associated with this customer. Each entry represents a\npayment method authorised for future charges. Two types are supported: `card`\n(with full card details) and `revolut_pay` (covers both card-backed and\naccount-to-account Revolut Pay variants). Use the `type` field on each item\nto identify the variant.',
      }),
  })
  .meta({ description: 'A list of saved payment methods associated with a customer.' })

export type CustomerPaymentMethodsV2Schema = z.infer<typeof CustomerPaymentMethodsV2Schema>

export const PaymentMethodUpdateSchema = z
  .object({
    saved_for: z
      .literal('customer')
      .meta({
        description:
          'Update the value of `saved_for` from `merchant` to `customer`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT). It can only be used when the customer is present on the checkout page.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | Restrict this payment method to customer-initiated transactions only. |',
      })
      .exactOptional(),
  })
  .meta({ description: 'Fields to update on a saved payment method.' })

export type PaymentMethodUpdateSchema = z.infer<typeof PaymentMethodUpdateSchema>

export const DisputePaymentIdSchema = z
  .uuid()
  .meta({ description: 'The ID of the original payment that was disputed.' })

export type DisputePaymentIdSchema = z.infer<typeof DisputePaymentIdSchema>

export const DisputePaymentOrderIdSchema = z
  .uuid()
  .meta({ description: 'The ID of the order linked to the original disputed payment.' })

export type DisputePaymentOrderIdSchema = z.infer<typeof DisputePaymentOrderIdSchema>

export const DisputePaymentCreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the original disputed payment was created.',
  })

export type DisputePaymentCreatedAtSchema = z.infer<typeof DisputePaymentCreatedAtSchema>

export const DisputePaymentArnSchema = z
  .string()
  .meta({
    description:
      'Acquirer Reference Number (ARN) of the original payment.\n\n:::note\nOnly returned for payments made by a card.\n:::',
  })

export type DisputePaymentArnSchema = z.infer<typeof DisputePaymentArnSchema>

export const DisputePaymentAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'Amount of the original payment expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
  })

export type DisputePaymentAmountSchema = z.infer<typeof DisputePaymentAmountSchema>

export const DisputePaymentMethodTypeSchema = z
  .enum([
    'apple_pay',
    'apple_tap_to_pay',
    'card',
    'google_pay',
    'revolut_pay_account',
    'revolut_pay_card',
    'sepa_direct_debit',
  ])
  .meta({
    description:
      'Type of the payment method used for the original payment.\n\nAvailable values:\n\n| Payment method `type` | Description |\n| --------------------- | ----------- |\n| `apple_pay` | The customer paid the order using Apple Pay. |\n| `apple_tap_to_pay` | The customer paid the order using Apple Tap to Pay. |\n| `card` | The customer paid the order using their credit or debit card. |\n| `google_pay` | The customer paid the order using Google Pay. |\n| `revolut_pay_card` | The customer paid the order via Revolut Pay using their credit or debit card. |\n| `revolut_pay_account` | The customer paid the order via Revolut Pay using their Revolut account. |\n| `sepa_direct_debit` | The customer paid the order via SEPA Direct Debit. |',
  })

export type DisputePaymentMethodTypeSchema = z.infer<typeof DisputePaymentMethodTypeSchema>

export const DisputePaymentMethodApplePaySchema = z
  .object({
    type: DisputePaymentMethodTypeSchema,
    card_brand: CardBrandV2Schema.exactOptional(),
    card_last_four: CardLastFourSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of a card used via Apple Pay.' })

export type DisputePaymentMethodApplePaySchema = z.infer<typeof DisputePaymentMethodApplePaySchema>

export const DisputePaymentMethodAppleTapToPaySchema = z
  .object({ type: DisputePaymentMethodTypeSchema })
  .meta({ description: 'Object containing details of a payment made via Apple Tap to Pay.' })

export type DisputePaymentMethodAppleTapToPaySchema = z.infer<
  typeof DisputePaymentMethodAppleTapToPaySchema
>

export const DisputePaymentMethodCardSchema = z
  .object({
    type: DisputePaymentMethodTypeSchema,
    card_brand: CardBrandV2Schema.exactOptional(),
    card_last_four: CardLastFourSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of the card used for the payment.' })

export type DisputePaymentMethodCardSchema = z.infer<typeof DisputePaymentMethodCardSchema>

export const DisputePaymentMethodGooglePaySchema = z
  .object({
    type: DisputePaymentMethodTypeSchema,
    card_brand: CardBrandV2Schema.exactOptional(),
    card_last_four: CardLastFourSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of a card used via Google Pay.' })

export type DisputePaymentMethodGooglePaySchema = z.infer<
  typeof DisputePaymentMethodGooglePaySchema
>

export const DisputePaymentMethodRevolutPayAccountSchema = z
  .object({ type: DisputePaymentMethodTypeSchema })
  .meta({ description: 'Object containing details of a payment made via Revolut Pay account.' })

export type DisputePaymentMethodRevolutPayAccountSchema = z.infer<
  typeof DisputePaymentMethodRevolutPayAccountSchema
>

export const DisputePaymentMethodRevolutPayCardSchema = z
  .object({
    type: DisputePaymentMethodTypeSchema,
    card_brand: CardBrandV2Schema.exactOptional(),
    card_last_four: CardLastFourSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of a card used via Revolut Pay.' })

export type DisputePaymentMethodRevolutPayCardSchema = z.infer<
  typeof DisputePaymentMethodRevolutPayCardSchema
>

export const DisputePaymentMethodSepaDirectDebitSchema = z
  .object({
    type: DisputePaymentMethodTypeSchema,
    debtor_iban_last_four: SepaDirectDebitDebtorIbanLastFourSchema.exactOptional(),
    debtor_name: SepaDirectDebitDebtorNameSchema.exactOptional(),
    mandate_reference: SepaDirectDebitMandateReferenceSchema.exactOptional(),
  })
  .meta({ description: 'Object containing details of a SEPA Direct Debit payment.' })

export type DisputePaymentMethodSepaDirectDebitSchema = z.infer<
  typeof DisputePaymentMethodSepaDirectDebitSchema
>

export const DisputePaymentMethodSchema = z
  .xor([
    z.intersection(DisputePaymentMethodApplePaySchema, z.object({ type: z.literal('apple_pay') })),
    z.intersection(
      DisputePaymentMethodAppleTapToPaySchema,
      z.object({ type: z.literal('apple_tap_to_pay') }),
    ),
    z.intersection(DisputePaymentMethodCardSchema, z.object({ type: z.literal('card') })),
    z.intersection(
      DisputePaymentMethodGooglePaySchema,
      z.object({ type: z.literal('google_pay') }),
    ),
    z.intersection(
      DisputePaymentMethodRevolutPayAccountSchema,
      z.object({ type: z.literal('revolut_pay_account') }),
    ),
    z.intersection(
      DisputePaymentMethodRevolutPayCardSchema,
      z.object({ type: z.literal('revolut_pay_card') }),
    ),
    z.intersection(
      DisputePaymentMethodSepaDirectDebitSchema,
      z.object({ type: z.literal('sepa_direct_debit') }),
    ),
  ])
  .meta({
    description:
      'Payment method used for the original payment.\n\nUse the `type` field to determine the specific payment method variant.',
  })

export type DisputePaymentMethodSchema = z.infer<typeof DisputePaymentMethodSchema>

export const DisputePaymentSchema = z
  .object({
    id: DisputePaymentIdSchema.exactOptional(),
    order_id: DisputePaymentOrderIdSchema.exactOptional(),
    created_at: DisputePaymentCreatedAtSchema.exactOptional(),
    arn: DisputePaymentArnSchema.exactOptional(),
    amount: DisputePaymentAmountSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    payment_method: DisputePaymentMethodSchema.exactOptional(),
  })
  .meta({
    description:
      'Object containing the details of the original payment associated with the dispute.',
  })

export type DisputePaymentSchema = z.infer<typeof DisputePaymentSchema>

export const DisputeSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier of the dispute.' }).exactOptional(),
    state: z
      .enum(['needs_response', 'under_review', 'won', 'lost'])
      .meta({
        description:
          'Represents the state of the dispute.\n\nIt indicates either the final outcome of the dispute or if further action is required.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `needs_response` | Indicates that the dispute requires a response or action from the merchant. |\n| `under_review` | Indicates that the dispute is currently under review, and the outcome is pending. |\n| `won` | Indicates that the dispute has been resolved in favor of the merchant. |\n| `lost` | Indicates that the dispute has been resolved against the merchant. |',
      })
      .exactOptional(),
    substate: z
      .enum([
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
      ])
      .meta({
        description:
          'Provides additional granularity about the dispute state.\n\nIt details the progression of the dispute process, showing the current stage or phase.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `new` | The dispute has been recently created and is in the initial phase, awaiting further processing. |\n| `lost_expired` | The dispute has been lost due to expiration, likely because the merchant did not respond within the required timeframe. |\n| `pre_arbitration` | The dispute is in the pre-arbitration phase, where preliminary evidence is being gathered before a formal arbitration process. |\n| `won_pre_arbitration`| The merchant secured a win during the pre-arbitration phase based on the evidence provided. |\n| `lost_pre_arbitration` | The dispute was lost during the pre-arbitration phase, indicating that the preliminary review did not favor the merchant. |\n| `lost_accepted` | The loss has been accepted as final, implying that no further contestation is likely or needed. |\n| `arbitration` | The dispute has escalated to the arbitration stage, where a neutral third party is reviewing the evidence. |\n| `won_arbitration` | The merchant won the dispute during the arbitration process. |\n| `lost_arbitration` | The merchant lost the dispute during the arbitration process. |',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the dispute was created.',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the dispute was last updated.',
      })
      .exactOptional(),
    response_due_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time until when the merchant needs to respond to the dispute.\n\nThe response time by default is 15 days after the dispute is created. If no response is provided by this date, the dispute transitions to:\n  - `state: lost`\n  - `substate: lost_expired` ',
      })
      .exactOptional(),
    reason_code: z
      .string()
      .meta({
        description:
          'Dispute reason code from the payment scheme, following standard formats defined by individual providers.\n\n:::info\nFor complete, official lists of dispute codes, see:  \n- **Visa**: [Visa Core Rules and Visa Product and Service Rules](https://corporate.visa.com/content/dam/VCOM/download/about-visa/visa-rules-public.pdf) \n- **Mastercard**: [Chargeback Guide - Merchant Edition](https://www.mastercard.com/content/dam/public/mastercardcom/na/global-site/documents/chargeback-guide.pdf)\n- **American Express**: [Chargeback Codes](https://www.americanexpress.com/content/dam/amex/au/en/merchant/static/chargebackcodeguide.pdf)\n:::',
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({ description: 'Provides a human-readable explanation for the dispute reason codes.' })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Disputed amount expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
      })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
    payment: DisputePaymentSchema.exactOptional(),
  })
  .meta({
    description:
      'A dispute raised against a payment, including its state, reason, amount, and associated payment details.',
  })

export type DisputeSchema = z.infer<typeof DisputeSchema>

export const DisputesSchema = z
  .array(DisputeSchema)
  .meta({ description: 'An array containing a list of disputes.' })

export type DisputesSchema = z.infer<typeof DisputesSchema>

export const DisputeEvidenceCreationSchema = z
  .object({
    file: z
      .file()
      .meta({
        description:
          'The single evidence file to upload, sent as a multipart form part named `file`.\n\nThe part must include a `Content-Type` header specifying the media type of the file. Allowed types: `application/pdf`, `image/png`, `image/jpeg`.\n\nMaximum file size: `10MB`.',
      }),
  })
  .meta({ description: 'Request body for uploading a single piece of dispute evidence.' })

export type DisputeEvidenceCreationSchema = z.infer<typeof DisputeEvidenceCreationSchema>

export const DisputeEvidenceSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'The ID of the uploaded evidence.',
        examples: ['ad2ca3d0-67e9-4cea-b455-e39dd319113d'],
      }),
  })
  .meta({ description: 'The ID of an uploaded piece of dispute evidence.' })

export type DisputeEvidenceSchema = z.infer<typeof DisputeEvidenceSchema>

export const DisputeChallengeReasonSchema = z
  .enum(['product_already_delivered', 'refund_already_issued', 'disagree_with_customers_claim'])
  .meta({
    description: 'The reason for challenging the dispute.',
    examples: ['refund_already_issued'],
  })

export type DisputeChallengeReasonSchema = z.infer<typeof DisputeChallengeReasonSchema>

export const DisputeChallengeCommentSchema = z
  .string()
  .max(250)
  .meta({
    description: 'Additional explanation or comment for the challenge, if needed.',
    examples: ['Refund PDF attached as evidence.'],
  })

export type DisputeChallengeCommentSchema = z.infer<typeof DisputeChallengeCommentSchema>

export const DisputeChallengeEvidencesSchema = z
  .array(z.uuid().meta({ description: 'ID of a previously uploaded evidence file.' }))
  .min(1)
  .max(10)
  .refine((val) => new Set(val).size === val.length)
  .meta({
    description:
      'A list of IDs of previously uploaded evidence files to associate with this challenge.\n\n:::warning\nEach evidence ID can only be used for **a single challenge**. This means, that evidences already assigned to a challenge **cannot be reused** for other challenges.\n:::',
    examples: [['121ac27c-b00a-44d0-9120-efeeec7c912d', '0010e98d-0653-4dbe-8a4f-70cd5e9491f2']],
  })

export type DisputeChallengeEvidencesSchema = z.infer<typeof DisputeChallengeEvidencesSchema>

export const DisputeChallengeSchema = z
  .object({
    reason: DisputeChallengeReasonSchema,
    comment: DisputeChallengeCommentSchema.exactOptional(),
    evidences: DisputeChallengeEvidencesSchema,
  })
  .meta({
    description:
      'A dispute challenge response submitted by the merchant, including reason, comment, and supporting evidence.',
  })

export type DisputeChallengeSchema = z.infer<typeof DisputeChallengeSchema>

export const PaymentRetrievalV2Schema = z
  .object({
    order_id: z.uuid().meta({ description: 'The ID of the associated order.' }).exactOptional(),
    id: PaymentIdSchema,
    state: PaymentStateV2Schema,
    decline_reason: DeclineReasonV2Schema.exactOptional(),
    bank_message: BankMessageSchema.exactOptional(),
    created_at: PaymentCreatedSchema,
    updated_at: PaymentUpdatedSchema,
    token: PaymentTokenSchema.exactOptional(),
    amount: PaymentAmountSchema,
    authorised_amount: PaymentAuthorisedAmountSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    settled_amount: PaymentSettledAmountSchema.exactOptional(),
    settled_currency: PaymentSettledCurrencySchema.exactOptional(),
    payment_method: PaymentMethodV2Schema.exactOptional(),
    authentication_challenge: AuthenticationChallengeSchema.exactOptional(),
    billing_address: AddressV2Schema.exactOptional(),
    risk_level: PaymentRiskLevelSchema.exactOptional(),
    fees: FeesSchema.exactOptional(),
    payer: PayerSchema.exactOptional(),
  })
  .meta({
    description:
      'Represents a payment for an order.\n\nFor pre-authorised payments, the `authorised_amount` field tracks the currently authorised amount, which may differ from `amount` during incremental authorisation processing.',
  })

export type PaymentRetrievalV2Schema = z.infer<typeof PaymentRetrievalV2Schema>

export const SubscriptionPlanIdSchema = z
  .uuid()
  .meta({ description: 'Unique identifier for the subscription plan.' })

export type SubscriptionPlanIdSchema = z.infer<typeof SubscriptionPlanIdSchema>

export const SubscriptionPlanNameSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ description: 'The name of the subscription plan.' })

export type SubscriptionPlanNameSchema = z.infer<typeof SubscriptionPlanNameSchema>

export const SubscriptionPlanTrialDurationSchema = z.iso
  .duration()
  .regex(/^P[0-9]+D$/)
  .meta({
    description:
      'The default trial period duration for this subscription plan in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations) (e.g., "P14D" for 14 days).\n\nThis value serves as the default trial duration for all subscriptions created from this plan. Individual subscriptions can override this value at creation time.\n\n:::note\nOnly days (`D`) are allowed. Time components such as hours, minutes, or seconds are not permitted.\n:::',
    examples: ['P14D'],
  })

export type SubscriptionPlanTrialDurationSchema = z.infer<
  typeof SubscriptionPlanTrialDurationSchema
>

export const SubscriptionPlanStateSchema = z
  .enum(['active', 'deactivated'])
  .meta({
    description:
      'The state of the subscription plan.\n\n| State | Description |\n| ----- | ----------- |\n| `active` | The plan is active and can be used to create new subscriptions. |\n| `deactivated` | The plan has been deactivated and cannot be used for new subscriptions. |',
  })

export type SubscriptionPlanStateSchema = z.infer<typeof SubscriptionPlanStateSchema>

export const SubscriptionPlanCreatedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the subscription plan was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type SubscriptionPlanCreatedSchema = z.infer<typeof SubscriptionPlanCreatedSchema>

export const SubscriptionPlanUpdatedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the subscription plan was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type SubscriptionPlanUpdatedSchema = z.infer<typeof SubscriptionPlanUpdatedSchema>

export const SubscriptionPlanVariationIdSchema = z
  .uuid()
  .meta({ description: 'Unique identifier for the subscription plan variation.' })

export type SubscriptionPlanVariationIdSchema = z.infer<typeof SubscriptionPlanVariationIdSchema>

export const SubscriptionPlanPhaseIdSchema = z
  .uuid()
  .meta({ description: 'Unique identifier for the subscription plan phase.' })

export type SubscriptionPlanPhaseIdSchema = z.infer<typeof SubscriptionPlanPhaseIdSchema>

export const SubscriptionPlanOrdinalSchema = z
  .int()
  .min(1)
  .meta({
    description:
      'The sequential order of this phase in the subscription billing lifecycle.\n\nPhases execute in ascending order based on this value:\n- Phase with `ordinal=1` executes first\n- Phase with `ordinal=2` executes second, and so on\n\nWhen a phase completes its `cycle_count`, the subscription automatically progresses to the phase with the next `ordinal` value.\n\n**Example**: A subscription with phases ordered as `ordinal=1` (trial), `ordinal=2` (regular), `ordinal=3` (discounted) will progress through them in that sequence.',
  })

export type SubscriptionPlanOrdinalSchema = z.infer<typeof SubscriptionPlanOrdinalSchema>

export const CycleDurationSchema = z.iso
  .duration()
  .meta({
    description:
      'The length of each billing cycle for this phase in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nThis determines how often the customer is billed during this phase. The total time spent in a phase is `cycle_duration × cycle_count`.\n\n**Common durations**:\n\n| Duration | Description |\n| -------- | ----------- |\n| `P1M` | 1 month |\n| `P1Y` | 1 year |\n| `P15D` | 15 days |\n| `P1W` | 1 week |\n| `PT2H` | 2 hours |\n\n**Example**: If `cycle_duration=P1M` and `cycle_count=12`, the customer will be billed monthly for 12 months (1 year total).',
  })

export type CycleDurationSchema = z.infer<typeof CycleDurationSchema>

export const CycleCountSchema = z
  .int()
  .min(1)
  .nullable()
  .meta({
    description:
      'Number of billing cycles for this phase before moving to the next phase.\n\n| Value | Behavior |\n| ----- | -------- |\n| `null` or omitted | Phase continues indefinitely. The subscription remains in this phase with no automatic progression. |\n| Specific number (e.g., `1`, `3`, `12`) | After completing this many billing cycles, the subscription automatically moves to the next phase as determined by the `ordinal` field. |\n\n**Example**: If `cycle_count=3` and `cycle_duration=P1M`, the subscription will complete 3 monthly cycles then move to the phase with the next highest `ordinal` value.\n\n:::note\nIf no next phase exists in after a cycle with a specific `cycle_count`, the subscription will automatically stop when it completes its cycles.\n:::',
  })

export type CycleCountSchema = z.infer<typeof CycleCountSchema>

export const SubscriptionAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(0n))
  .meta({
    description:
      'Subscription amount in minor currency units (e.g., cents for USD, pence for GBP).\n\nFor example, `9900` in `GBP` represents £99.00.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
  })

export type SubscriptionAmountSchema = z.infer<typeof SubscriptionAmountSchema>

export const SubscriptionItemIdSchema = z
  .uuid()
  .meta({ description: 'The unique identifier of the subscription item.' })

export type SubscriptionItemIdSchema = z.infer<typeof SubscriptionItemIdSchema>

export const SubscriptionItemNameSchema = z
  .string()
  .max(250)
  .meta({ description: 'The name of the subscription item.', examples: ['Base Subscription Fee'] })

export type SubscriptionItemNameSchema = z.infer<typeof SubscriptionItemNameSchema>

export const SubscriptionItemTypeSchema = z
  .enum(['flat', 'usage'])
  .meta({ description: 'The type of subscription item.', examples: ['flat'] })

export type SubscriptionItemTypeSchema = z.infer<typeof SubscriptionItemTypeSchema>

export const SubscriptionItemPackageSizeSchema = z
  .number()
  .meta({
    description:
      'The number of units grouped together as a single billable package. Used to enable pricing of items that are too inexpensive to charge individually.\n\nFor example, a `package_size` of `1000` with a unit price of 10 minor units (£0.10 in GBP) lets you sell 1000 tokens for £0.10 — effectively pricing each token at £0.0001, below the minimum chargeable amount.\n\nSet to `1` to price each unit individually.',
    examples: [1],
  })

export type SubscriptionItemPackageSizeSchema = z.infer<typeof SubscriptionItemPackageSizeSchema>

export const SubscriptionItemUnitSchema = z
  .string()
  .max(100)
  .meta({ description: 'The unit of measurement for the item.', examples: ['subscription'] })

export type SubscriptionItemUnitSchema = z.infer<typeof SubscriptionItemUnitSchema>

export const SubscriptionItemQuantitySchema = z
  .number()
  .meta({ description: 'The quantity of the item.', examples: [1] })

export type SubscriptionItemQuantitySchema = z.infer<typeof SubscriptionItemQuantitySchema>

export const SubscriptionItemFlatSchema = z
  .object({
    id: SubscriptionItemIdSchema,
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: SubscriptionItemPackageSizeSchema.exactOptional(),
    unit: SubscriptionItemUnitSchema,
    quantity: SubscriptionItemQuantitySchema,
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Amount in minor currency units (e.g., cents for USD).',
        examples: [9900],
      }),
    currency: CurrencySchema,
  })
  .meta({ description: 'Object structure of flat subscription item.' })

export type SubscriptionItemFlatSchema = z.infer<typeof SubscriptionItemFlatSchema>

export const SubscriptionItemTierSchema = z
  .object({
    upper_quantity_threshold: z
      .number()
      .nullable()
      .meta({
        description: 'The upper bound of the tier (exclusive). Null means unlimited.',
        examples: [100],
      })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Per-unit amount in minor currency units (e.g., cents for USD) charged for usage within this tier's threshold range.",
        examples: [500],
      }),
  })
  .meta({
    description:
      'A pricing tier for a subscription item, defining a per-unit amount within a quantity range.',
  })

export type SubscriptionItemTierSchema = z.infer<typeof SubscriptionItemTierSchema>

export const SubscriptionItemCodeSchema = z
  .string()
  .max(250)
  .meta({
    description:
      'A merchant-defined identifier for a usage-based subscription item. You set this code on each usage item when creating a subscription plan, and supply it when reporting consumption on [Create a subscription usage endpoint](https://developer.revolut.com/docs/api/merchant#create-subscription-usage) to target the correct metered item.\n\nThis allows a subscription with multiple usage items (e.g., `api_calls` and `storage_gb`) to receive consumption reports against the right item without relying on internal IDs.\n\nThe code must be unique within a plan phase.',
    examples: ['api_calls'],
  })

export type SubscriptionItemCodeSchema = z.infer<typeof SubscriptionItemCodeSchema>

export const UsageAggregationMethodSchema = z
  .enum(['sum', 'latest', 'max'])
  .meta({
    description:
      'The method used to aggregate usage events over a billing cycle to calculate the chargeable amount.\n\n| Value | Behaviour |\n| ----- | --------- |\n| `sum` | Totals all reported usage events during the cycle. Use for cumulative metrics (e.g., API calls, data transferred). |\n| `latest` | Uses the most recently reported value at the end of the cycle. If no usage is reported in a cycle, `0` is used — values do not carry over from previous cycles. Use for gauge-style metrics (e.g., active seats). |\n| `max` | Uses the peak value reported during the cycle. Use for capacity-based billing (e.g., max concurrent connections). |',
    examples: ['sum'],
  })

export type UsageAggregationMethodSchema = z.infer<typeof UsageAggregationMethodSchema>

export const SubscriptionItemUsageSchema = z
  .object({
    id: SubscriptionItemIdSchema,
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: SubscriptionItemPackageSizeSchema.exactOptional(),
    unit: SubscriptionItemUnitSchema,
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Flat amount per unit in minor currency units. Mutually exclusive with `tiers`.',
        examples: [10],
      })
      .exactOptional(),
    currency: CurrencySchema,
    tiers: z
      .array(SubscriptionItemTierSchema)
      .meta({ description: 'Graduated pricing tiers. Mutually exclusive with `amount`.' })
      .exactOptional(),
    code: SubscriptionItemCodeSchema,
    usage_aggregation_method: UsageAggregationMethodSchema,
  })
  .meta({ description: 'Object structure of usage subscription item.' })

export type SubscriptionItemUsageSchema = z.infer<typeof SubscriptionItemUsageSchema>

export const SubscriptionItemSchema = z
  .xor([
    z.intersection(SubscriptionItemFlatSchema, z.object({ type: z.literal('flat') })),
    z.intersection(SubscriptionItemUsageSchema, z.object({ type: z.literal('usage') })),
  ])
  .meta({
    description:
      'A subscription item that defines a billing line within a plan phase. Can be either a fixed-fee (flat) item or a metered (usage) item.',
  })

export type SubscriptionItemSchema = z.infer<typeof SubscriptionItemSchema>

export const SubscriptionItemsSchema = z
  .array(SubscriptionItemSchema)
  .meta({ description: 'A list of subscription items for this phase.' })

export type SubscriptionItemsSchema = z.infer<typeof SubscriptionItemsSchema>

export const SubscriptionPlanPhaseSchema = z
  .object({
    id: SubscriptionPlanPhaseIdSchema,
    ordinal: SubscriptionPlanOrdinalSchema,
    cycle_duration: CycleDurationSchema,
    cycle_count: CycleCountSchema.exactOptional(),
    amount: SubscriptionAmountSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    subscription_items: SubscriptionItemsSchema.exactOptional(),
  })
  .meta({
    description:
      'A billing phase within a subscription plan variation, including its cycle duration, amount, and subscription items.',
  })

export type SubscriptionPlanPhaseSchema = z.infer<typeof SubscriptionPlanPhaseSchema>

export const SubscriptionPlanVariationSchema = z
  .object({
    id: SubscriptionPlanVariationIdSchema,
    phases: z
      .array(SubscriptionPlanPhaseSchema)
      .meta({ description: 'List of billing phases for this variation.' }),
  })
  .meta({ description: 'A subscription plan variation, including its ID and billing phases.' })

export type SubscriptionPlanVariationSchema = z.infer<typeof SubscriptionPlanVariationSchema>

export const SubscriptionPlanSchema = z
  .object({
    id: SubscriptionPlanIdSchema,
    name: SubscriptionPlanNameSchema,
    trial_duration: SubscriptionPlanTrialDurationSchema.exactOptional(),
    state: SubscriptionPlanStateSchema,
    created_at: SubscriptionPlanCreatedSchema,
    updated_at: SubscriptionPlanUpdatedSchema,
    variations: z
      .array(SubscriptionPlanVariationSchema)
      .meta({ description: 'List of subscription plan variations.' }),
  })
  .meta({ description: 'A subscription plan, including its name, state, and pricing variations.' })

export type SubscriptionPlanSchema = z.infer<typeof SubscriptionPlanSchema>

export const SubscriptionPlansSchema = z
  .object({
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description:
          'Token for retrieving the next page of results.\n\nIf not present, there are no more results to retrieve.',
      })
      .exactOptional(),
    subscription_plans: z
      .array(SubscriptionPlanSchema)
      .meta({ description: 'List of subscription plans.' }),
  })
  .meta({ description: 'A paginated list of subscription plans.' })

export type SubscriptionPlansSchema = z.infer<typeof SubscriptionPlansSchema>

export const SubscriptionItemFlatCreationSchema = z
  .object({
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: SubscriptionItemPackageSizeSchema.exactOptional(),
    unit: SubscriptionItemUnitSchema,
    quantity: SubscriptionItemQuantitySchema,
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Amount in minor currency units (e.g., cents for USD).',
        examples: [9900],
      }),
    currency: CurrencySchema,
  })
  .meta({ description: 'Object structure of flat subscription item.' })

export type SubscriptionItemFlatCreationSchema = z.infer<typeof SubscriptionItemFlatCreationSchema>

export const SubscriptionItemUsageCreationSchema = z
  .object({
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: SubscriptionItemPackageSizeSchema.exactOptional(),
    unit: SubscriptionItemUnitSchema,
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Flat amount per unit in minor currency units. Mutually exclusive with `tiers`.',
        examples: [10],
      })
      .exactOptional(),
    currency: CurrencySchema,
    tiers: z
      .array(SubscriptionItemTierSchema)
      .meta({ description: 'Graduated pricing tiers. Mutually exclusive with `amount`.' })
      .exactOptional(),
    code: SubscriptionItemCodeSchema,
    usage_aggregation_method: UsageAggregationMethodSchema,
  })
  .meta({ description: 'Object structure for usage subscription item.' })

export type SubscriptionItemUsageCreationSchema = z.infer<
  typeof SubscriptionItemUsageCreationSchema
>

export const SubscriptionItemCreationSchema = z
  .xor([
    z.intersection(SubscriptionItemFlatCreationSchema, z.object({ type: z.literal('flat') })),
    z.intersection(SubscriptionItemUsageCreationSchema, z.object({ type: z.literal('usage') })),
  ])
  .meta({
    description:
      'A subscription item for a plan phase. Can be either a fixed-fee (flat) item or a metered (usage) item.',
  })

export type SubscriptionItemCreationSchema = z.infer<typeof SubscriptionItemCreationSchema>

export const SubscriptionItemsCreationSchema = z
  .array(SubscriptionItemCreationSchema)
  .meta({ description: 'A list of subscription items for this phase.' })

export type SubscriptionItemsCreationSchema = z.infer<typeof SubscriptionItemsCreationSchema>

export const SubscriptionPlanPhaseCreationSchema = z
  .object({
    ordinal: SubscriptionPlanOrdinalSchema,
    cycle_duration: CycleDurationSchema,
    cycle_count: CycleCountSchema.exactOptional(),
    amount: SubscriptionAmountSchema,
    currency: CurrencySchema,
    subscription_items: SubscriptionItemsCreationSchema.exactOptional(),
  })
  .meta({
    description:
      'Request body for creating a billing phase within a subscription plan variation, including cycle duration, amount, and subscription items.',
  })

export type SubscriptionPlanPhaseCreationSchema = z.infer<
  typeof SubscriptionPlanPhaseCreationSchema
>

export const SubscriptionPlanVariationCreationSchema = z
  .object({
    phases: z
      .array(SubscriptionPlanPhaseCreationSchema)
      .min(1)
      .meta({ description: 'List of billing phases for this variation.' }),
  })
  .meta({
    description:
      'Request body for creating a subscription plan variation, including its billing phases.',
  })

export type SubscriptionPlanVariationCreationSchema = z.infer<
  typeof SubscriptionPlanVariationCreationSchema
>

export const SubscriptionPlanCreationSchema = z
  .object({
    name: SubscriptionPlanNameSchema,
    trial_duration: SubscriptionPlanTrialDurationSchema.exactOptional(),
    variations: z
      .array(SubscriptionPlanVariationCreationSchema)
      .min(1)
      .meta({
        description:
          'List of subscription plan variations (e.g., monthly, yearly pricing options).',
      }),
  })
  .meta({
    description:
      'Request body for creating a subscription plan, including its name and pricing variations.',
  })

export type SubscriptionPlanCreationSchema = z.infer<typeof SubscriptionPlanCreationSchema>

export const SubscriptionExternalReferenceSchema = z
  .string()
  .max(1024)
  .meta({
    description:
      "Optional external reference for the subscription.\n\nUse this field to store your own system's identifier for easy tracking and correlation.",
  })

export type SubscriptionExternalReferenceSchema = z.infer<
  typeof SubscriptionExternalReferenceSchema
>

export const SubscriptionStateSchema = z
  .enum(['pending', 'active', 'overdue', 'paused', 'cancelled', 'finished'])
  .meta({
    description:
      'The state of the subscription.\n\n| State | Description |\n| ----- | ----------- |\n| `pending` | The subscription has been created but is not yet active. This typically occurs when awaiting the first payment or setup completion. |\n| `active` | The subscription is currently active and billing cycles are processing normally. |\n| `overdue` | The subscription has a failed payment and is awaiting resolution. |\n| `paused` | The subscription has been temporarily paused and no billing will occur. |\n| `cancelled` | The subscription has been cancelled and will not renew. |\n| `finished` | The subscription has completed all billing cycles (for limited-duration subscriptions). |',
  })

export type SubscriptionStateSchema = z.infer<typeof SubscriptionStateSchema>

export const SubscriptionPaymentMethodTypeSchema = z
  .enum(['automatic', 'manual'])
  .meta({
    description:
      "The type of payment method used for the subscription.\n\n| Type | Description |\n| ---- | ----------- |\n| `automatic` | Payments are automatically charged to the customer's saved payment method. |\n| `manual` | Payments require manual processing by the customer. |",
  })

export type SubscriptionPaymentMethodTypeSchema = z.infer<
  typeof SubscriptionPaymentMethodTypeSchema
>

export const SubscriptionCreatedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the subscription was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type SubscriptionCreatedSchema = z.infer<typeof SubscriptionCreatedSchema>

export const SubscriptionUpdatedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the subscription was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type SubscriptionUpdatedSchema = z.infer<typeof SubscriptionUpdatedSchema>

export const SubscriptionStartDateSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description:
      'The date and time the subscription started in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nThis field is `null` until the subscription becomes active.',
  })

export type SubscriptionStartDateSchema = z.infer<typeof SubscriptionStartDateSchema>

export const SubscriptionCycleIdSchema = z
  .uuid()
  .meta({ description: 'Unique identifier for the subscription cycle.' })

export type SubscriptionCycleIdSchema = z.infer<typeof SubscriptionCycleIdSchema>

export const SubscriptionTrialDurationSchema = z.iso
  .duration()
  .regex(/^P[0-9]+D$/)
  .meta({
    description:
      'The trial period duration for this subscription in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations) (e.g., "P14D" for 14 days).\n\n### Override plan defaults\n\nSubscription plans can define a default trial duration. When creating a subscription, you can use this field to override the plan\'s default trial period:\n\n| Field value | Behaviour | Example |\n| ----------- | -------- | ------- |\n| **Not provided** | Uses the trial duration defined in the plan (if any) | Plan has `"P7D"` → subscription gets 7-day trial |\n| **Different value** | Overrides the plan\'s default trial duration | Plan has `"P7D"` → set to `"P30D"` for promotional offer, or `"P3D"` to reduce |\n| **`"P0D"`** | Explicitly skips the trial period | Plan has `"P7D"` → set to `"P0D"` to skip trial entirely |\n\n:::note\nOnly days (`D`) are allowed. Time components such as hours, minutes, or seconds are not permitted.\n:::',
    examples: ['P14D'],
  })

export type SubscriptionTrialDurationSchema = z.infer<typeof SubscriptionTrialDurationSchema>

export const SubscriptionTrialEndDateSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description:
      "The date and time when the subscription's trial period ends in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nThis value is automatically calculated by the system as: `start_date` + `trial_duration`\n\nThe `trial_duration` used in the calculation comes from either:\n- The subscription's custom `trial_duration` (if provided at creation time), or\n- The plan's default `trial_duration` (if no override was specified)\n\nThis field is `null` when the subscription has no trial period (e.g., when `trial_duration` is not set or is `\"P0D\"`).",
    examples: ['2025-06-19T21:00:00.036001Z'],
  })

export type SubscriptionTrialEndDateSchema = z.infer<typeof SubscriptionTrialEndDateSchema>

export const SetupOrderIdSchema = z
  .uuid()
  .meta({
    description:
      "The ID of the order created for handling the setup payment for the subscription.\n\nUse the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint with this ID to get order details, including the `checkout_url` for redirecting customers to the Hosted Payment Page or the `token` for widget integration.\n\n:::note\nThe order is created in parallel to the subscription and is used to collect the initial payment and save the customer's payment method for future billing cycles.\n:::",
  })

export type SetupOrderIdSchema = z.infer<typeof SetupOrderIdSchema>

export const SubscriptionScheduledActionTypeSchema = z
  .enum(['cancel', 'change_plan_variation'])
  .meta({
    description:
      'The type of the scheduled action.\n\n| Value | Description |\n| ----- | ----------- |\n| `cancel` | A cancellation scheduled to take effect at the end of the current billing cycle. |\n| `change_plan_variation` | A plan variation change scheduled to take effect at the end of the current billing cycle. |',
    examples: ['change_plan_variation'],
  })

export type SubscriptionScheduledActionTypeSchema = z.infer<
  typeof SubscriptionScheduledActionTypeSchema
>

export const SubscriptionChangePlanReasonSchema = z
  .enum(['customer_request', 'merchant_request'])
  .default('merchant_request')
  .meta({
    description:
      'The reason for the scheduled action. This field is informational and does not affect how the action is processed.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer_request` | The action was requested by the customer. |\n| `merchant_request` | The action was initiated by the merchant. |',
    examples: ['customer_request'],
  })

export type SubscriptionChangePlanReasonSchema = z.infer<typeof SubscriptionChangePlanReasonSchema>

export const SubscriptionScheduledActionCancelSchema = z
  .object({
    type: SubscriptionScheduledActionTypeSchema,
    reason: SubscriptionChangePlanReasonSchema,
  })
  .meta({
    description: 'A cancellation scheduled to take effect at the end of the current billing cycle.',
  })

export type SubscriptionScheduledActionCancelSchema = z.infer<
  typeof SubscriptionScheduledActionCancelSchema
>

export const SubscriptionScheduledActionChangePlanSchema = z
  .object({
    type: SubscriptionScheduledActionTypeSchema,
    reason: SubscriptionChangePlanReasonSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    plan_variation_phase_id: SubscriptionPlanPhaseIdSchema.exactOptional(),
  })
  .meta({
    description:
      'A plan variation change scheduled to take effect at the end of the current billing cycle.',
  })

export type SubscriptionScheduledActionChangePlanSchema = z.infer<
  typeof SubscriptionScheduledActionChangePlanSchema
>

export const SubscriptionScheduledActionSchema = z
  .xor([
    z.intersection(
      SubscriptionScheduledActionCancelSchema,
      z.object({ type: z.literal('cancel') }),
    ),
    z.intersection(
      SubscriptionScheduledActionChangePlanSchema,
      z.object({ type: z.literal('change_plan_variation') }),
    ),
  ])
  .meta({
    description:
      'A pending scheduled action on the subscription, applied at the end of the current billing cycle.',
  })

export type SubscriptionScheduledActionSchema = z.infer<typeof SubscriptionScheduledActionSchema>

export const SubscriptionSchema = z
  .object({
    id: SubscriptionIdSchema,
    external_reference: SubscriptionExternalReferenceSchema.exactOptional(),
    state: SubscriptionStateSchema,
    customer_id: CustomerIdSchema,
    plan_id: SubscriptionPlanIdSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    payment_method_type: SubscriptionPaymentMethodTypeSchema,
    payment_method_id: PaymentMethodIdSchema.exactOptional(),
    created_at: SubscriptionCreatedSchema,
    updated_at: SubscriptionUpdatedSchema,
    start_date: SubscriptionStartDateSchema.exactOptional(),
    current_cycle_id: SubscriptionCycleIdSchema,
    trial_duration: SubscriptionTrialDurationSchema.exactOptional(),
    trial_end_date: SubscriptionTrialEndDateSchema.exactOptional(),
    setup_order_id: SetupOrderIdSchema.exactOptional(),
    scheduled_action: SubscriptionScheduledActionSchema.exactOptional(),
  })
  .meta({
    description:
      'A subscription, including its state, plan, customer, payment method, and current billing cycle.',
  })

export type SubscriptionSchema = z.infer<typeof SubscriptionSchema>

export const SubscriptionsSchema = z
  .object({
    next_page_token: NextPageTokenSchema.exactOptional(),
    subscriptions: z.array(SubscriptionSchema).meta({ description: 'List of subscriptions.' }),
  })
  .meta({ description: 'A paginated list of subscriptions.' })

export type SubscriptionsSchema = z.infer<typeof SubscriptionsSchema>

export const SetupOrderRedirectURLSchema = z
  .url()
  .regex(/^https?:\/{2}.+/)
  .max(2000)
  .meta({
    description:
      'The URL to which the customer is redirected after completing the setup order on the Revolut Hosted Payment Page.\n\nWhen provided, the response will include a `setup_order_id`. Use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint with this `setup_order_id` to get the `checkout_url` for redirecting the customer to the Hosted Payment Page.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
  })

export type SetupOrderRedirectURLSchema = z.infer<typeof SetupOrderRedirectURLSchema>

export const SubscriptionCreationSchema = z
  .object({
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    customer_id: CustomerIdSchema,
    external_reference: SubscriptionExternalReferenceSchema.exactOptional(),
    setup_order_redirect_url: SetupOrderRedirectURLSchema.exactOptional(),
    trial_duration: SubscriptionTrialDurationSchema.exactOptional(),
  })
  .meta({
    description:
      'Request body for creating a new subscription, including the plan variation, customer, and optional trial configuration.',
  })

export type SubscriptionCreationSchema = z.infer<typeof SubscriptionCreationSchema>

export const SubscriptionUpdateSchema = z
  .object({ external_reference: SubscriptionExternalReferenceSchema.exactOptional() })
  .meta({ description: "Request body for updating a subscription's external reference." })

export type SubscriptionUpdateSchema = z.infer<typeof SubscriptionUpdateSchema>

export const SubscriptionChangePlanSchema = z
  .object({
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
  })
  .meta({
    description:
      "Request body for changing a subscription's plan variation, including the new variation ID and scheduling.",
  })

export type SubscriptionChangePlanSchema = z.infer<typeof SubscriptionChangePlanSchema>

export const SubscriptionUpdateRenewalDateSchema = z
  .object({
    renewal_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The new renewal date for the subscription, expressed as a UTC date-time value.\n\nMust be set to a date later than the current renewal date; earlier dates are rejected.',
        examples: ['2026-07-01T00:00:00Z'],
      }),
  })
  .meta({ description: "Request body for updating a subscription's renewal date." })

export type SubscriptionUpdateRenewalDateSchema = z.infer<
  typeof SubscriptionUpdateRenewalDateSchema
>

export const CycleNumberSchema = z
  .int()
  .min(1)
  .meta({
    description:
      'The sequential cycle number within the subscription.\n\nStarts at `1` for the first cycle and increments with each new billing cycle.',
  })

export type CycleNumberSchema = z.infer<typeof CycleNumberSchema>

export const PreviousCycleIdSchema = z
  .uuid()
  .nullable()
  .meta({
    description:
      'The unique identifier of the previous billing cycle.\n\nThis field is `null` for the first cycle in a subscription.',
  })

export type PreviousCycleIdSchema = z.infer<typeof PreviousCycleIdSchema>

export const SubscriptionCycleStateSchema = z
  .enum(['pending', 'active', 'finished'])
  .meta({
    description:
      'The state of the subscription cycle.\n\n| State | Description |\n| ----- | ----------- |\n| `pending` | The cycle has been created but has not yet started. A cycle can enter this state automatically when usage is reported for a future cycle via `POST /api/subscription-usages`. |\n| `active` | The cycle is currently active and in progress. |\n| `finished` | The cycle has completed. |',
  })

export type SubscriptionCycleStateSchema = z.infer<typeof SubscriptionCycleStateSchema>

export const SubscriptionCycleStartDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the subscription cycle starts in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type SubscriptionCycleStartDateSchema = z.infer<typeof SubscriptionCycleStartDateSchema>

export const SubscriptionCycleEndDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the subscription cycle ends in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  })

export type SubscriptionCycleEndDateSchema = z.infer<typeof SubscriptionCycleEndDateSchema>

export const SubscriptionCycleUsageCutoffDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      "The deadline for submitting or correcting usage records for this cycle, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nSet to 12 hours after the cycle's `end_date` by default. After this time, Revolut aggregates all reported usage records and creates the `post_billing_order_id` to initiate the charge.\n\n:::note\nOnly present for cycles that include usage-based subscription items.\n:::",
  })

export type SubscriptionCycleUsageCutoffDateSchema = z.infer<
  typeof SubscriptionCycleUsageCutoffDateSchema
>

export const SubscriptionCyclePostBillingOrderIdSchema = z
  .uuid()
  .meta({
    description:
      "The ID of the order created after the cycle's `usage_cutoff_date` to charge usage-based items accumulated during the cycle.\n\n| Scenario | Detail |\n| -------- | ------ |\n| Ongoing subscription | This order also acts as the next cycle's `order_id`, combining usage post-billing for the current cycle with pre-billing for the next. |\n| Last cycle | A standalone finishing order is created to charge all usage from this cycle. |\n| Subscription ended with unpaid cycles | The finishing order consolidates all outstanding usage charges, including any from previous cycles where payment failed. |\n\n:::note\nOnly present for cycles that include usage-based subscription items.\n:::",
  })

export type SubscriptionCyclePostBillingOrderIdSchema = z.infer<
  typeof SubscriptionCyclePostBillingOrderIdSchema
>

export const SubscriptionCycleTrialSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      "Indicates whether this billing cycle occurs during the subscription's trial period.\n\nThis value is automatically calculated by the system based on the cycle's timing relative to the subscription's trial period. Returns `true` if the cycle is within the trial period (before `trial_end_date`), otherwise `false`. \n\nTrial cycles typically have different billing behavior, such as reduced or zero charges.",
    examples: [false],
  })

export type SubscriptionCycleTrialSchema = z.infer<typeof SubscriptionCycleTrialSchema>

export const SubscriptionCycleSchema = z
  .object({
    id: SubscriptionCycleIdSchema,
    subscription_id: SubscriptionIdSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    plan_variation_phase_id: SubscriptionPlanPhaseIdSchema.exactOptional(),
    number: CycleNumberSchema,
    previous_cycle_id: PreviousCycleIdSchema.exactOptional(),
    state: SubscriptionCycleStateSchema,
    start_date: SubscriptionCycleStartDateSchema.exactOptional(),
    end_date: SubscriptionCycleEndDateSchema.exactOptional(),
    usage_cutoff_date: SubscriptionCycleUsageCutoffDateSchema.exactOptional(),
    order_id: OrderIdSchema.exactOptional(),
    post_billing_order_id: SubscriptionCyclePostBillingOrderIdSchema.exactOptional(),
    trial: SubscriptionCycleTrialSchema.exactOptional(),
  })
  .meta({
    description:
      'A single billing cycle of a subscription, including its state, dates, and associated order.',
  })

export type SubscriptionCycleSchema = z.infer<typeof SubscriptionCycleSchema>

export const SubscriptionCyclesSchema = z
  .object({
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description:
          'Token for retrieving the next page of results.\n\nIf not present, there are no more results to retrieve.',
      })
      .exactOptional(),
    cycles: z.array(SubscriptionCycleSchema).meta({ description: 'List of subscription cycles.' }),
  })
  .meta({ description: 'A paginated list of subscription billing cycles.' })

export type SubscriptionCyclesSchema = z.infer<typeof SubscriptionCyclesSchema>

export const SubscriptionUsageIdSchema = z
  .uuid()
  .meta({ description: 'The unique identifier of the usage record.' })

export type SubscriptionUsageIdSchema = z.infer<typeof SubscriptionUsageIdSchema>

export const SubscriptionUsageDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The timestamp indicating when the consumption actually occurred.\n\n| Constraint | Detail |\n| ---------- | ------ |\n| Format | [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date-time string (e.g., `YYYY-MM-DDTHH:mm:ssZ`). |\n| Timezone | Must be UTC. |\n| Validation | Revolut uses this to identify the applicable billing cycle. Accepted for the active cycle (`start_date ≤ usage_date < end_date`), for a recently ended cycle before its `usage_cutoff_date`, and for the one next upcoming cycle. Other dates are rejected. |',
    examples: ['2026-03-01T21:00:00Z'],
  })

export type SubscriptionUsageDateSchema = z.infer<typeof SubscriptionUsageDateSchema>

export const SubscriptionUsageQuantitySchema = z
  .number()
  .gt(0)
  .meta({
    description:
      'The quantity of consumption to record for this usage report. \n\nSupports up to 20 digits before and 20 digits after the decimal point.',
    examples: [100.5],
  })

export type SubscriptionUsageQuantitySchema = z.infer<typeof SubscriptionUsageQuantitySchema>

export const SubscriptionUsageMetadataSchema = z
  .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
  .meta({
    description:
      'Key-value pairs you can attach to a usage record for your own tracking and reporting purposes.\n\n| Constraint | Detail |\n| ---------- | ------ |\n| Keys | Maximum 50 keys per record. |\n| Value types | String, number, or boolean only. |\n| Number precision | Up to 20 digits before and 20 digits after the decimal point. |',
    examples: [{ user_id: '12345', api_version: 'v2', usage_rate: 1.5, is_trial: true }],
  })

export type SubscriptionUsageMetadataSchema = z.infer<typeof SubscriptionUsageMetadataSchema>

export const SubscriptionUsageCreatedDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the usage record was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    examples: ['2026-03-01T21:05:00Z'],
  })

export type SubscriptionUsageCreatedDateSchema = z.infer<typeof SubscriptionUsageCreatedDateSchema>

export const SubscriptionUsageUpdatedDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date and time the usage record was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    examples: ['2026-03-01T21:05:00Z'],
  })

export type SubscriptionUsageUpdatedDateSchema = z.infer<typeof SubscriptionUsageUpdatedDateSchema>

export const SubscriptionUsageSchema = z
  .object({
    id: SubscriptionUsageIdSchema,
    subscription_id: SubscriptionIdSchema,
    subscription_cycle_id: SubscriptionCycleIdSchema,
    subscription_item_code: SubscriptionItemCodeSchema,
    usage_date: SubscriptionUsageDateSchema,
    quantity: SubscriptionUsageQuantitySchema,
    metadata: SubscriptionUsageMetadataSchema.exactOptional(),
    created_at: SubscriptionUsageCreatedDateSchema,
    updated_at: SubscriptionUsageUpdatedDateSchema,
  })
  .meta({
    description:
      'A recorded usage entry for a subscription item, including quantity, date, and metadata.',
  })

export type SubscriptionUsageSchema = z.infer<typeof SubscriptionUsageSchema>

export const SubscriptionUsagesSchema = z
  .object({
    next_page_token: NextPageTokenSchema.exactOptional(),
    subscription_usages: z
      .array(SubscriptionUsageSchema)
      .meta({ description: 'List of subscription usages.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of subscription usage entries.' })

export type SubscriptionUsagesSchema = z.infer<typeof SubscriptionUsagesSchema>

export const SubscriptionUsageCreationSchema = z
  .object({
    subscription_id: SubscriptionIdSchema,
    subscription_item_code: SubscriptionItemCodeSchema,
    usage_date: SubscriptionUsageDateSchema,
    quantity: SubscriptionUsageQuantitySchema,
    metadata: SubscriptionUsageMetadataSchema.exactOptional(),
  })
  .meta({
    description:
      'Request body for recording usage against a subscription item, including the subscription ID, item code, date, and quantity.',
  })

export type SubscriptionUsageCreationSchema = z.infer<typeof SubscriptionUsageCreationSchema>

export const SubscriptionUsageUpdateSchema = z
  .object({
    quantity: SubscriptionUsageQuantitySchema.exactOptional(),
    metadata: SubscriptionUsageMetadataSchema.exactOptional(),
  })
  .meta({
    description:
      "Request body for updating a recorded subscription usage entry's quantity or metadata.",
  })

export type SubscriptionUsageUpdateSchema = z.infer<typeof SubscriptionUsageUpdateSchema>

export const PayoutStateSchema = z
  .enum(['processing', 'completed', 'failed'])
  .meta({ description: 'The state of the payout.' })

export type PayoutStateSchema = z.infer<typeof PayoutStateSchema>

export const PayoutIdSchema = z
  .uuid()
  .meta({ description: 'Permanent payout ID used for payouts operations.' })

export type PayoutIdSchema = z.infer<typeof PayoutIdSchema>

export const PayoutDestinationTypeSchema = z
  .enum(['current_pocket', 'external_beneficiary'])
  .meta({
    description:
      'The destination of the payout funds when a merchant initiates a withdrawal from their merchant account.\n\n| Destination type | Description |\n| ---------------- | ----------- |\n| `current_pocket` | The funds were moved from the merchant account to the business account within the platform. This indicates an **internal transfer**, allowing the merchant to access the funds within their own business account. |\n| `external_beneficiary` | The funds were transferred to an external bank account or beneficiary outside the platform. This indicates a **transfer to an external account**, enabling the merchant to withdraw funds to external financial institutions. |',
  })

export type PayoutDestinationTypeSchema = z.infer<typeof PayoutDestinationTypeSchema>

export const PayoutAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(1n))
  .meta({
    description:
      'The total amount of the payout in minor currency units. For example, `7034` represents €70.34.',
  })

export type PayoutAmountSchema = z.infer<typeof PayoutAmountSchema>

export const PayoutSchema = z
  .object({
    id: PayoutIdSchema,
    state: PayoutStateSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the payout was created.' }),
    destination_type: PayoutDestinationTypeSchema,
    amount: PayoutAmountSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
  })
  .meta({
    description:
      'A payout to a merchant, including its state, amount, currency, and destination type.',
  })

export type PayoutSchema = z.infer<typeof PayoutSchema>

export const ReportRunFromSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      "This parameter specifies the start boundary for filtering report data. It accepts ETC/UTC date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) and includes all matching records on or after this timestamp.\n\nCombined with the `to` parameter, this determines the report's timeframe, including all matching records between the two values.\n\nFor example, by setting the `from` parameter to `2021-01-01T00:00:00Z`, the report will include matching records from the first second of January 1, 2021, UTC, and onwards.",
  })

export type ReportRunFromSchema = z.infer<typeof ReportRunFromSchema>

export const ReportRunToSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'This parameter specifies the end boundary for filtering report data. It accepts ETC/UTC date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) and includes all matching records before this timestamp (exclusive).\n\nCombined with the `from` parameter, this determines the timeframe for the report, including all matching records between the two values.\n\nFor example, setting the `to` parameter to `2021-12-31T23:59:59Z` will include all matching records in the report up to, but not including, the last second of December 31, 2021, UTC.',
  })

export type ReportRunToSchema = z.infer<typeof ReportRunToSchema>

export const ReportRunEntityTypesSchema = z
  .array(z.enum(['payment', 'refund', 'dispute']))
  .meta({
    description:
      'Select source entity families to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `payment` | Include rows originating from payment settlement activity. |\n| `refund` | Include rows originating from refund activity. |\n| `dispute` | Include rows originating from dispute and chargeback activity. |\n\n:::note\nThese values are filter input categories. They do not map 1:1 to the CSV `type` output column. For example, a settlement report filtered with `payment`, `refund`, and `dispute` can still return CSV `type` values such as `SETTLEMENT`, `REFUND`, `CHARGEBACK`, and `CHARGEBACK_REVERSAL`.\n:::',
  })

export type ReportRunEntityTypesSchema = z.infer<typeof ReportRunEntityTypesSchema>

export const ReportRunEntityStatesSchema = z
  .array(z.enum(['completed', 'processing', 'cancelled', 'reverted']))
  .meta({
    description:
      'Select transactions by state to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `completed` | Include transactions that reached their final successful state. |\n| `processing` | Include transactions that are still being processed. |\n| `cancelled` | Include transactions that were cancelled before final completion. |\n| `reverted` | Include transactions that were reversed after initial creation. |\n\nIf not provided, only `completed` transactions will be included in the report.',
  })

export type ReportRunEntityStatesSchema = z.infer<typeof ReportRunEntityStatesSchema>

export const ReportRunCurrencySchema = z
  .string()
  .length(3)
  .meta({
    description:
      'Select transactions with specific currencies to include in the report. Provide [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
    examples: ['GBP'],
  })

export type ReportRunCurrencySchema = z.infer<typeof ReportRunCurrencySchema>

export const ReportRunLocationIdSchema = z
  .uuid()
  .meta({
    description:
      'Select transactions by location ID to be included in the report.\n\n:::info\nFor more information, see: [Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::        ',
  })

export type ReportRunLocationIdSchema = z.infer<typeof ReportRunLocationIdSchema>

export const ReportRunFilterSchema = z
  .object({
    from: ReportRunFromSchema,
    to: ReportRunToSchema,
    entity_types: ReportRunEntityTypesSchema.exactOptional(),
    entity_states: ReportRunEntityStatesSchema.exactOptional(),
    currency: ReportRunCurrencySchema.exactOptional(),
    location_id: ReportRunLocationIdSchema.exactOptional(),
  })
  .meta({
    description:
      'Filtering parameters to be applied to the report.\n\n:::note\nFor `settlement_report` and `custom_report`, `from` and `to` are evaluated against the transaction `created_date`, not the original payment-start timeframe or the `payment_created_date` and `payment_captured_date` columns.\n:::',
  })

export type ReportRunFilterSchema = z.infer<typeof ReportRunFilterSchema>

export const ReportRunFormatSchema = z
  .literal('csv')
  .meta({ description: 'Format of the generated report file.', examples: ['csv'] })

export type ReportRunFormatSchema = z.infer<typeof ReportRunFormatSchema>

export const ReportRunTypeSchema = z
  .enum([
    'settlement_report',
    'custom_report',
    'payments_report',
    'payout_statement_report',
    'icpp_fee_breakdown_report',
  ])
  .meta({
    description:
      'Type of the report.\n\n  | Report type | Description |\n  | -------------- | ----------- |\n  | `settlement_report` | All settled transactions associated with a Merchant account, with a configurable set of columns. |\n  | `custom_report` | Settled and processing transactions associated with a Merchant account, with a configurable set of columns. |\n  | `payments_report` | Payments report provides details of all payments associated with a Merchant account, including failed and declined payments. Supports filtering by `from` and `to` creation timestamps, and optionally by `entity_states`. |\n  | `payout_statement_report`    | Payout statement Reports provide a detailed breakdown of all transactions contributing to a specific payout amount. It requires the additional parameter `filter.payout_id`, which should be obtained from the payout ID retrieved via the [payout list endpoint](https://developer.revolut.com/docs/api/merchant#retrieve-payout-list) or from [webhook events](https://developer.revolut.com/docs/api/merchant#webhook-webhook-event). |\n  | `icpp_fee_breakdown_report`  | IC++ fee breakdown reports provide a detailed breakdown of fees for each IC++ transaction related to a payout. It requires the additional parameter `filter.icpp_charge_id`, which should be obtained from the `related_icpp_charge_id` column in the Payout statement report. A separate report should be generated for each IC++ transaction. |',
    examples: ['settlement_report'],
  })

export type ReportRunTypeSchema = z.infer<typeof ReportRunTypeSchema>

export const ReportRunTimezoneSchema = z
  .string()
  .meta({
    description:
      'Defaults to `ETC/UTC`. Defines the output timezone for all timestamps displayed in the report.\n\nHas no effect on `from` or `to` parameters.',
    examples: ['Europe/London'],
  })

export type ReportRunTimezoneSchema = z.infer<typeof ReportRunTimezoneSchema>

export const ReportRunSettlementOptionsSchema = z
  .object({
    timezone: ReportRunTimezoneSchema.exactOptional(),
    columns: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `transaction_id` | Unique identifier of the ledger transaction related to an order. |\n  | `order_id` | Unique identifier of the order. |\n  | `original_order_id` | Unique identifier of the original order. For refunds and chargebacks, references the order being reversed. |\n  | `started_date` | Start timestamp shown on the row. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. Separate from the report filter timeframe. |\n  | `updated_date` | Last update timestamp shown on the row. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. Separate from the report filter timeframe. |\n  | `completed_date` | Completion timestamp shown on the row. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. Separate from the report filter timeframe. |\n  | `payment_created_date` | Payment authorisation or creation timestamp for rows linked to a payment. Empty for refunds and non-payment-related rows where no payment timestamp applies. This is returned data, not the report filter key. |\n  | `payment_captured_date` | Payment capture timestamp for rows linked to a captured payment. Empty for refunds, non-payment-related rows, or payments not captured. This is returned data, not the report filter key. |\n  | `type` | Settlement report row type. A partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows, not a dedicated type. |\n  | `state` | State of the transaction. |\n  | `description` | Description of the order. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `amount` | Total amount of the order. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `payment_method` | Type of the payment method the customer used to pay for the order. |\n  | `fee_amount` | Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees). |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee. |\n  | `processing_fee_amount` | Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees. |\n  | `processing_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee. |\n  | `browser_url` | The URL where the customer initiated the payment. |\n  | `location_id` | Unique identifier of the location related to the transaction. |",
        examples: [
          [
            'transaction_id',
            'type',
            'amount',
            'currency',
            'settlement_amount',
            'settlement_currency',
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Further options to customise the report.' })

export type ReportRunSettlementOptionsSchema = z.infer<typeof ReportRunSettlementOptionsSchema>

export const ReportRunSettlementReportSchema = z
  .object({
    filter: ReportRunFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: ReportRunSettlementOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'A settlement report contains all the query information for generating reports of settled transactions associated with a Merchant account.',
  })

export type ReportRunSettlementReportSchema = z.infer<typeof ReportRunSettlementReportSchema>

export const ReportRunCustomOptionsSchema = z
  .object({
    timezone: ReportRunTimezoneSchema.exactOptional(),
    columns: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          "Names of the columns to include in the report.\n\nIf not specified, all available columns are included. An empty array returns an error.\n\nTo include custom order metadata, use `metadata.*` with the attribute name, for example `metadata.my_attribute`.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `transaction_id` | Unique identifier of the ledger transaction. Matches `transaction_id` in the settlement and payout reports. Use `order_id` to cross-reference with the payments report. |\n  | `related_transaction_id` | For refund and chargeback transactions, the ledger transaction ID of the original payment. Corresponds to `original_transaction_id` in the payout report. |\n  | `transaction_description` | Description of the transaction. |\n  | `payout_id` | Unique identifier of the payout that this transaction contributed to. |\n  | `dispute_id` | Unique identifier of the dispute associated with this transaction, if applicable. |\n  | `account_id` | Unique identifier of the merchant account. |\n  | `account_balance` | Account balance at the time of the transaction. |\n  | `order_id` | Unique identifier of the order. Use to cross-reference with the payments or payout reports. |\n  | `original_order_id` | For refunds and chargebacks, the order ID of the original payment. For settlement transactions, matches `order_id`. |\n  | `original_order_ext_ref` | Merchant's order identifier of the original order for external reference. |\n  | `order_description` | Description of the order. |\n  | `order_channel` | Channel through which the order was created. |\n  | `order_customer_note` | Note added by the customer at the time of the order. |\n  | `order_tip_amount` | Tip amount set at the order level. |\n  | `order_created_by` | Identifier of the user who created the order. |\n  | `payment_initiated_by` | Identifier of who initiated the payment. |\n  | `order_line_items` | Line items included in the order, if any. |\n  | `payout_reference` | Reference of the payout transfer associated with the transaction. |\n  | `invoice_reference` | Invoice reference associated with the order, if any. |\n  | `started_date` | Start timestamp shown on the row. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. Separate from the report filter timeframe. |\n  | `created_date` | Date and time the order was created. |\n  | `updated_date` | Last update timestamp shown on the row. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. Separate from the report filter timeframe. |\n  | `completed_date` | Completion timestamp shown on the row. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. Separate from the report filter timeframe. |\n  | `payment_created_date` | Payment authorisation or creation timestamp for rows linked to a payment. Empty for refunds and non-payment-related rows where no payment timestamp applies. This is returned data, not the report filter key. |\n  | `payment_captured_date` | Payment capture timestamp for rows linked to a captured payment. Empty for refunds, non-payment-related rows, or payments not captured. This is returned data, not the report filter key. |\n  | `type` | Category of the reported transaction row, indicating what kind of balance-affecting event the row represents. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `legacy_type` | Legacy type value for backwards compatibility. |\n  | `state` | State of the transaction. |\n  | `description` | Description of the transaction. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `amount` | Total amount of the order. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `exchange_rate` | Exchange rate applied if currency conversion occurred. |\n  | `refunded_amount` | Amount refunded for the order. |\n  | `statement_descriptor` | Statement descriptor shown on the customer's bank statement. |\n  | `tip_amount` | Tip amount included in the transaction. |\n  | `terminal_hardware_id` | Identifier of the card reader hardware used, for in-person payments. |\n  | `customer_name` | Name of the customer. |\n  | `customer_email` | Email address of the customer. |\n  | `customer_card_number` | Masked card number used for the payment. |\n  | `customer_card_brand` | Card brand used for the payment. Derived from BIN data. Example values: `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`. |\n  | `customer_card_type` | Card funding type of the card used for the payment, for example debit, credit, prepaid, deferred debit, or charge. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `customer_card_category` | Card commercial category. Values: `consumer` (personal card) and `commercial` (business or corporate card). |\n  | `payment_method` | Payment method the customer used to pay for the order. |\n  | `fee_amount` | Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees). |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee. |\n  | `processing_fee_amount` | Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees. |\n  | `processing_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee. |\n  | `fx_fee_amount` | Foreign exchange fee amount, if applicable. |\n  | `fx_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the FX fee. |\n  | `browser_url` | The URL where the customer initiated the payment. |\n  | `beneficiary_name` | Name of the beneficiary, for bank transfer payments. |\n  | `beneficiary_account_number` | Account number of the beneficiary, for bank transfer payments. |\n  | `location_id` | Unique identifier of the location related to the transaction. |\n  | `location_name` | Name of the location related to the transaction. |\n  | `surcharge_amount` | Surcharge amount applied to the transaction. Omitted when no surcharge applies. |\n  | `order_surcharge_amount` | Surcharge amount set at the order level. |\n  | `order_custom_field_name` | Name of a custom field set on the order. |\n  | `order_custom_field_value` | Value of a custom field set on the order. |\n  | `offline_payment_state` | State of an offline payment, if applicable. |\n  | `order_authorisation_type` | Authorisation type of the order, for example `FULL` or `PRE_AUTH`. |\n  | `metadata.*` | Custom order metadata. Replace `*` with the attribute name, for example `metadata.my_attribute`. |",
        examples: [['transaction_id', 'amount', 'currency', 'metadata.my_attribute']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Further options to customise the report.' })

export type ReportRunCustomOptionsSchema = z.infer<typeof ReportRunCustomOptionsSchema>

export const ReportRunCustomReportSchema = z
  .object({
    filter: ReportRunFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: ReportRunCustomOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'A custom report contains all the query information for generating reports of selected transactions associated with a Merchant account.',
  })

export type ReportRunCustomReportSchema = z.infer<typeof ReportRunCustomReportSchema>

export const ReportRunPaymentsEntityStatesSchema = z
  .array(z.enum(['completed', 'failed', 'declined', 'cancelled']))
  .meta({
    description:
      'Select payments by state to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `completed` | Include payments that completed successfully. |\n| `failed` | Include payments that failed during processing. |\n| `declined` | Include payments rejected by the issuer or payment flow. |\n| `cancelled` | Include payments cancelled before completion. |\n\nIf not provided, payments in all states will be included in the report.',
  })

export type ReportRunPaymentsEntityStatesSchema = z.infer<
  typeof ReportRunPaymentsEntityStatesSchema
>

export const ReportRunPaymentsFilterSchema = z
  .object({
    from: ReportRunFromSchema,
    to: ReportRunToSchema,
    entity_states: ReportRunPaymentsEntityStatesSchema.exactOptional(),
  })
  .meta({
    description:
      'Filtering parameters to be applied to the report.\n\n:::note\nFor `payments_report`, `from` and `to` are evaluated against the payment `created_date`. The `captured_date` column is returned data and does not change the filter key.\n:::',
  })

export type ReportRunPaymentsFilterSchema = z.infer<typeof ReportRunPaymentsFilterSchema>

export const ReportRunPaymentsOptionsSchema = z
  .object({
    timezone: ReportRunTimezoneSchema.exactOptional(),
    columns: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `payment_id` | Unique identifier of the payment. |\n  | `type` | Category of the payment row, indicating whether the row represents a payment attempt or a refund. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `description` | Description of the payment. |\n  | `original_payment_id` | For refunds, the unique identifier of the original payment. |\n  | `order_id` | Unique identifier of the order associated with the payment. |\n  | `state` | Lifecycle state of the payment. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `reason` | Reason for a failed or declined payment, for example: `Insufficient Funds`. |\n  | `amount` | Total amount of the payment. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the payment. |\n  | `surcharge_amount` | Surcharge amount applied to the payment, if any. |\n  | `tip_amount` | Tip amount included in the payment, if any. |\n  | `refunded_amount` | Amount refunded for the payment. |\n  | `created_date` | Date and time the payment was created. |\n  | `captured_date` | Date and time the payment was captured. Empty when the payment has not been captured. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `payment_method` | Payment method used, for example: `CARD` or `PAY_WITH_REVOLUT`. |\n  | `location_id` | Unique identifier of the location where the payment was made. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `customer_card_number` | Masked card number used for the payment. |\n  | `customer_card_country` | Country of the card used for the payment, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. |\n  | `customer_card_brand` | Card brand used for the payment, for example: `VISA` or `MASTERCARD_DEBIT`. |\n  | `customer_card_type` | Card funding type of the card used for the payment. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `customer_card_category` | Card commercial category. Values: `consumer` (personal card) and `commercial` (business or corporate card). |\n  | `customer_email` | Email address of the customer. |\n  | `fee_amount` | Total fee amount charged for the payment. |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. |",
        examples: [['payment_id', 'type', 'state', 'amount', 'currency']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Further options to customise the report.' })

export type ReportRunPaymentsOptionsSchema = z.infer<typeof ReportRunPaymentsOptionsSchema>

export const ReportRunPaymentsReportSchema = z
  .object({
    filter: ReportRunPaymentsFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: ReportRunPaymentsOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'A payments report contains all the query information for generating reports of payments associated with a Merchant account, including failed and declined payments.',
  })

export type ReportRunPaymentsReportSchema = z.infer<typeof ReportRunPaymentsReportSchema>

export const ReportRunPayoutFilterSchema = z
  .object({ payout_id: PayoutIdSchema })
  .meta({ description: 'Filtering parameters to be applied to the report.' })

export type ReportRunPayoutFilterSchema = z.infer<typeof ReportRunPayoutFilterSchema>

export const ReportRunPayoutOptionsSchema = z
  .object({
    timezone: ReportRunTimezoneSchema.exactOptional(),
    columns: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `created_date` | Date and time the transaction was created. |\n  | `completed_date` | Date and time the transaction was completed. |\n  | `payout_affected_date` | Date and time the payout was affected by this transaction. |\n  | `affected_payout_amount` | Boolean flag indicating whether this transaction contributed to the payout amount (`true`) or not (`false`). Despite the name, this is not a monetary value. |\n  | `transaction_id` | Unique identifier of the transaction. |\n  | `order_id` | Unique identifier of the order associated with the transaction. |\n  | `dispute_id` | Unique identifier of the dispute associated with a chargeback or chargeback reversal transaction. Empty for rows not related to a dispute. |\n  | `merchant_order_reference` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `type` | Type of the payout-related ledger event the row represents. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `related_icpp_charge_id` | Unique identifier of the IC++ charge related to the transaction, if applicable. |\n  | `transaction_amount` | Amount of the transaction in the transaction currency. |\n  | `transaction_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction. |\n  | `billing_amount` | Amount of the transaction in the billing currency. |\n  | `billing_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the billing amount. |\n  | `state` | State of the transaction. Possible values: `COMPLETED`, `PENDING`, `REVERTED`, `DECLINED`, `FAILED`. For `Irreducible balance hold` type transactions, only `PENDING` and `REVERTED` are possible. |\n  | `original_transaction_id` | Unique identifier of the original transaction. For refunds, references the transaction being refunded. |\n  | `original_transaction_amount` | Amount of the original transaction. |\n  | `original_transaction_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the original transaction. |\n  | `original_order_id` | Unique identifier of the original order. For refunds, references the order being refunded. |\n  | `original_order_channel` | Channel through which the original order was created. |\n  | `original_merchant_order_reference` | Merchant's order reference for the original order. The value of the `merchant_order_data.reference` field set when the original order was created. |\n  | `fee_amount` | Total fee amount charged for the transaction. |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `location_id` | Unique identifier of the location associated with the transaction. |\n  | `location_name` | Name of the location associated with the transaction. |\n  | `submerchant_id` | Unique identifier of the submerchant associated with the transaction. |\n  | `payout_transfer_reference` | Reference of the bank transfer for this payout. This value is the same across all rows in the report, as each report covers a single payout. |\n  | `payout_total_amount` | Total amount of this payout. This value is the same across all rows in the report, as each report covers a single payout. |\n  | `payout_date` | Date and time the payout covered by this report was created. This value is the same across all rows in the report, as each report covers a single payout. |",
        examples: [['transaction_id', 'type', 'transaction_amount', 'transaction_currency']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Further options to customise the report.' })

export type ReportRunPayoutOptionsSchema = z.infer<typeof ReportRunPayoutOptionsSchema>

export const ReportRunPayoutReportSchema = z
  .object({
    filter: ReportRunPayoutFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: ReportRunPayoutOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'A payout statement report contains all the query information for generating reports of a selected payout associated with a Merchant account.',
  })

export type ReportRunPayoutReportSchema = z.infer<typeof ReportRunPayoutReportSchema>

export const IcppChargeIdSchema = z
  .uuid()
  .meta({
    description:
      'Permanent ID of of the IC++ fee related to a payout transaction.\n\nThis ID can be obtained from the `related_icpp_charge_id` column of a payout statement report.',
  })

export type IcppChargeIdSchema = z.infer<typeof IcppChargeIdSchema>

export const ReportRunIcppFilterSchema = z
  .object({ icpp_charge_id: IcppChargeIdSchema })
  .meta({ description: 'Filtering parameters to be applied to the report.' })

export type ReportRunIcppFilterSchema = z.infer<typeof ReportRunIcppFilterSchema>

export const ReportRunIcppOptionsSchema = z
  .object({
    timezone: ReportRunTimezoneSchema.exactOptional(),
    columns: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `id` | Unique identifier of the payment. |\n  | `created_at` | Date and time the payment was created. |\n  | `operation` | IC++ transaction type. Values: `SALE` (payment sale), `REFUND` (refund), and `DISPUTE` (dispute-related transaction). |\n  | `amount` | Transaction amount. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction. |\n  | `settlement_amount` | Amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `payment_method` | Payment method used for the transaction. Returns `REVOLUT_PAY` for Revolut Pay payments, or the card scheme name for card payments. |\n  | `card_scheme` | Card BIN scheme. |\n  | `card_funding` | Card funding type, for example: `DEBIT` or `PREPAID`. |\n  | `order_description` | Description of the order. |\n  | `order_merchant_external_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `original_operation_id` | Unique identifier of the related original transaction. |\n  | `acquiring_fee_amount` | IC++ acquiring markup fee component. |\n  | `card_interchange_fee_amount` | Interchange fee component. Omitted for Revolut Pay transactions. |\n  | `card_scheme_fee_amount` | Card scheme fee component. Omitted for Revolut Pay transactions. |\n  | `card_type` | Card commercial category. Values: `COMMERCIAL` (business or corporate card) and `CONSUMER` (personal card). |\n  | `order_channel` | Channel through which the order was created. |\n  | `card_country` | Country of the card, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. |",
        examples: [
          [
            'id',
            'operation',
            'acquiring_fee_amount',
            'card_interchange_fee_amount',
            'card_scheme_fee_amount',
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Further options to customise the report.' })

export type ReportRunIcppOptionsSchema = z.infer<typeof ReportRunIcppOptionsSchema>

export const ReportRunIcppReportSchema = z
  .object({
    filter: ReportRunIcppFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: ReportRunIcppOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'A IC++ fee breakdown report contains all the query information for generating reports of fees for each IC++ transaction related to a payout.',
  })

export type ReportRunIcppReportSchema = z.infer<typeof ReportRunIcppReportSchema>

export const ReportRunSchema = z
  .object({
    report_run_id: z
      .uuid()
      .meta({
        description:
          'Unique ID used for accessing report details. Use this to check report generation status.',
      }),
    status: z
      .enum(['processing', 'completed', 'failed', 'expired'])
      .meta({
        description:
          'Current status of the report run.\n\n| Value | Description |\n| ----- | ----------- |\n| `processing` | Report generation is still in progress. |\n| `completed` | Report generation finished successfully and the file is available to download for 24 hours via `file_url`. |\n| `failed` | Report generation failed and no report file is available. |\n| `expired` | Report generation previously completed, but the 24-hour file availability window has elapsed and the file can no longer be downloaded. |',
      }),
    file_url: z
      .string()
      .meta({
        description:
          'Use this link to download the report file. Available only when `status` is `completed`, and only for 24 hours after report generation finishes.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `ReportRunDetails` object contains all information associated with a specific report run, identified by the `report_run_id`.',
  })

export type ReportRunSchema = z.infer<typeof ReportRunSchema>

export const ReportRunCsvSettlementSchema = z
  .object({
    transaction_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the payout statement report for the same event. Not the same as `payment_id` in the payments report — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the payments report.',
      })
      .exactOptional(),
    order_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the order. An order is the top-level entity that groups one or more payment attempts against it. `order_id` is consistent across all report types and can be used to cross-reference between the payments report and the settlement or payout reports.',
      })
      .exactOptional(),
    original_order_id: z
      .uuid()
      .meta({
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      })
      .exactOptional(),
    started_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Date and time the row's source record was started. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. This displayed value is separate from the report filter timeframe.",
      })
      .exactOptional(),
    updated_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Date and time the row's source record was last updated. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. This displayed value is separate from the report filter timeframe.",
      })
      .exactOptional(),
    completed_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Date and time the row's source record was completed. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. This displayed value is separate from the report filter timeframe.",
      })
      .exactOptional(),
    payment_created_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Payment authorisation or creation timestamp for rows linked to a payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds and non-payment-related rows where no payment timestamp applies. This displayed value is separate from the report filter timeframe.',
      })
      .exactOptional(),
    payment_captured_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Payment capture timestamp for rows linked to a captured payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds, non-payment-related rows, or payments not captured. This displayed value is separate from the report filter timeframe.',
      })
      .exactOptional(),
    type: z
      .enum(['SETTLEMENT', 'REFUND', 'CHARGEBACK', 'CHARGEBACK_REVERSAL'])
      .meta({
        description:
          'Type of the settlement report row.\n\nA partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows instead of a dedicated type.\n\n| Value | Description |\n| ----- | ----------- |\n| `SETTLEMENT` | Settlement of a payment into the merchant balance. |\n| `REFUND` | Refund entry reducing the merchant balance. |\n| `CHARGEBACK` | Dispute withdrawal entry reducing the merchant balance. |\n| `CHARGEBACK_REVERSAL` | Reversal of a previous chargeback, restoring funds to the merchant balance. |',
      })
      .exactOptional(),
    state: z.string().meta({ description: 'State of the transaction.' }).exactOptional(),
    description: z.string().meta({ description: 'Description of the order.' }).exactOptional(),
    merchant_order_ext_ref: z
      .string()
      .meta({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      })
      .exactOptional(),
    customer_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the customer related to an order.' })
      .exactOptional(),
    amount: z.number().meta({ description: 'Total amount of the order.' }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the order.',
        examples: ['GBP'],
      })
      .exactOptional(),
    settlement_amount: z
      .number()
      .meta({ description: "Total amount settled on the merchant's account." })
      .exactOptional(),
    settlement_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the settled amount.',
        examples: ['GBP'],
      })
      .exactOptional(),
    payment_method: z
      .string()
      .meta({
        description: 'Type of the payment method the customer used to pay for the order.',
        examples: ['CARD'],
      })
      .exactOptional(),
    fee_amount: z
      .number()
      .meta({
        description:
          'Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees).',
      })
      .exactOptional(),
    fee_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the total fee.',
        examples: ['GBP'],
      })
      .exactOptional(),
    processing_fee_amount: z
      .number()
      .meta({
        description:
          "Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees.",
      })
      .exactOptional(),
    processing_fee_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the acquiring markup fee.',
        examples: ['GBP'],
      })
      .exactOptional(),
    browser_url: z
      .url()
      .meta({ description: 'The URL where the customer initiated the payment.' })
      .exactOptional(),
    location_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the location related to the transaction.' })
      .exactOptional(),
  })
  .meta({
    description:
      "CSV output for `settlement_report`. Contains settled transactions associated with a Merchant account.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\nA partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows instead of a dedicated type.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  })

export type ReportRunCsvSettlementSchema = z.infer<typeof ReportRunCsvSettlementSchema>

export const ReportRunCsvCustomSchema = z
  .object({
    transaction_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the settlement and payout reports for the same event. Not the same as `payment_id` in the payments report — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the payments report.',
      })
      .exactOptional(),
    related_transaction_id: z
      .uuid()
      .meta({
        description:
          'For refund and chargeback transactions, the ledger transaction ID of the original payment that this transaction reverses. Corresponds to `original_transaction_id` in the payout statement report.',
      })
      .exactOptional(),
    transaction_description: z
      .string()
      .meta({ description: 'Description of the transaction.' })
      .exactOptional(),
    order_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the order. An order is the top-level entity that groups one or more payment attempts against it. `order_id` is consistent across all report types and can be used to cross-reference between the payments report and the settlement or payout reports.',
      })
      .exactOptional(),
    original_order_id: z
      .uuid()
      .meta({
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      })
      .exactOptional(),
    original_order_ext_ref: z
      .string()
      .meta({
        description: "Merchant's order identifier of the original order for external reference.",
      })
      .exactOptional(),
    order_description: z
      .string()
      .meta({ description: 'Description of the order.' })
      .exactOptional(),
    order_channel: z
      .string()
      .meta({
        description:
          'Channel through which the order was created.\n\nThe value depends on the order source and integration. It may reflect platform-specific or externally provided values, so the set of returned values should not be treated as a fixed enum.',
      })
      .exactOptional(),
    order_customer_note: z
      .string()
      .meta({ description: 'Note added by the customer at the time of the order.' })
      .exactOptional(),
    order_tip_amount: z
      .number()
      .meta({ description: 'Tip amount set at the order level.' })
      .exactOptional(),
    order_created_by: z
      .string()
      .meta({ description: 'Identifier of the user who created the order.' })
      .exactOptional(),
    payment_initiated_by: z
      .string()
      .meta({ description: 'Identifier of who initiated the payment.' })
      .exactOptional(),
    order_line_items: z
      .string()
      .meta({ description: 'Line items included in the order, if any.' })
      .exactOptional(),
    payout_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the payout that this transaction contributed to. Use to cross-reference with the payout statement report.',
      })
      .exactOptional(),
    payout_reference: z
      .string()
      .meta({ description: 'Reference of the payout transfer associated with the transaction.' })
      .exactOptional(),
    invoice_reference: z
      .string()
      .meta({ description: 'Invoice reference associated with the order, if any.' })
      .exactOptional(),
    dispute_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the dispute, if applicable.' })
      .exactOptional(),
    account_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the merchant account.' })
      .exactOptional(),
    account_balance: z
      .number()
      .meta({ description: 'Account balance at the time of the transaction.' })
      .exactOptional(),
    started_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Date and time the row's source record was started. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. This displayed value is separate from the report filter timeframe.",
      })
      .exactOptional(),
    created_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time the order was created.' })
      .exactOptional(),
    updated_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Date and time the row's source record was last updated. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. This displayed value is separate from the report filter timeframe.",
      })
      .exactOptional(),
    completed_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Date and time the row's source record was completed. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. This displayed value is separate from the report filter timeframe.",
      })
      .exactOptional(),
    payment_created_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Payment authorisation or creation timestamp for rows linked to a payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds and non-payment-related rows where no payment timestamp applies. This displayed value is separate from the report filter timeframe.',
      })
      .exactOptional(),
    payment_captured_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Payment capture timestamp for rows linked to a captured payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds, non-payment-related rows, or payments not captured. This displayed value is separate from the report filter timeframe.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `SETTLEMENT` | Settlement of a payment into the merchant balance. |\n| `RESERVE` | Reserve entry holding funds on the merchant balance. |\n| `REFUND` | Refund entry reducing the merchant balance. |\n| `TOPUP` | Balance top-up entry. |\n| `TOPUP_RETURN` | Reversal of a top-up entry. |\n| `CHARGEBACK` | Dispute withdrawal from the merchant balance. |\n| `CHARGEBACK_REVERSAL` | Reversal of a previous chargeback. |\n| `CREDIT_REIMBURSEMENT` | Credit reimbursement entry. |\n| `FEE` | Fee charged against the merchant balance. |\n| `PAYOUT` | Payout-related ledger entry. |\n| `TRANSFER` | Balance transfer entry. |\n| `REVOLUT_REFUND` | Refund-related entry specific to Revolut internal flows. |\n| `REVOLUT_FEE` | Fee-related entry specific to Revolut internal flows. |\n| `WRITE_OFF` | Write-off entry. |\n| `CHARGE` | Charge entry posted to the merchant balance. |',
      })
      .exactOptional(),
    legacy_type: z
      .string()
      .meta({ description: 'Legacy type value for backwards compatibility.' })
      .exactOptional(),
    state: z.string().meta({ description: 'State of the transaction.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the transaction.' })
      .exactOptional(),
    merchant_order_ext_ref: z
      .string()
      .meta({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      })
      .exactOptional(),
    customer_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the customer related to the order.' })
      .exactOptional(),
    amount: z.number().meta({ description: 'Total amount of the order.' }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order.',
        examples: ['GBP'],
      })
      .exactOptional(),
    settlement_amount: z
      .number()
      .meta({ description: "Total amount settled on the merchant's account." })
      .exactOptional(),
    settlement_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
        examples: ['GBP'],
      })
      .exactOptional(),
    exchange_rate: z
      .number()
      .meta({ description: 'Exchange rate applied if currency conversion occurred.' })
      .exactOptional(),
    refunded_amount: z
      .number()
      .meta({ description: 'Amount refunded for the order.' })
      .exactOptional(),
    statement_descriptor: z
      .string()
      .meta({ description: "Statement descriptor shown on the customer's bank statement." })
      .exactOptional(),
    tip_amount: z
      .number()
      .meta({ description: 'Tip amount included in the transaction.' })
      .exactOptional(),
    surcharge_amount: z
      .number()
      .meta({
        description:
          'Surcharge amount applied to the transaction. Omitted when no surcharge applies.',
      })
      .exactOptional(),
    order_surcharge_amount: z
      .number()
      .meta({ description: 'Surcharge amount set at the order level.' })
      .exactOptional(),
    terminal_hardware_id: z
      .string()
      .meta({ description: 'Identifier of the card reader hardware used, for in-person payments.' })
      .exactOptional(),
    customer_name: z.string().meta({ description: 'Name of the customer.' }).exactOptional(),
    customer_email: z
      .email()
      .meta({ description: 'Email address of the customer.' })
      .exactOptional(),
    customer_card_number: z
      .string()
      .meta({
        description: 'Masked card number used for the payment.',
        examples: ['492942******5709'],
      })
      .exactOptional(),
    customer_card_brand: z
      .string()
      .meta({
        description:
          'Card brand used for the payment. Derived from BIN data. Example values include `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`.',
        examples: ['VISA'],
      })
      .exactOptional(),
    customer_card_type: z
      .enum(['DEBIT', 'CREDIT', 'PREPAID', 'DEFERRED_DEBIT', 'CHARGE'])
      .meta({
        description:
          'Card funding type.\n\n| Value | Description |\n| ----- | ----------- |\n| `DEBIT` | Debit card. |\n| `CREDIT` | Credit card. |\n| `PREPAID` | Prepaid card. |\n| `DEFERRED_DEBIT` | Deferred debit card. |\n| `CHARGE` | Charge card. |',
      })
      .exactOptional(),
    customer_card_category: z
      .enum(['consumer', 'commercial'])
      .meta({
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `consumer` | Personal card. |\n| `commercial` | Business or corporate card. |',
      })
      .exactOptional(),
    payment_method: z
      .string()
      .meta({
        description: 'Payment method the customer used to pay for the order.',
        examples: ['CARD'],
      })
      .exactOptional(),
    fee_amount: z
      .number()
      .meta({
        description:
          'Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees).',
      })
      .exactOptional(),
    fee_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee.',
        examples: ['GBP'],
      })
      .exactOptional(),
    processing_fee_amount: z
      .number()
      .meta({
        description:
          "Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees.",
      })
      .exactOptional(),
    processing_fee_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee.',
        examples: ['GBP'],
      })
      .exactOptional(),
    fx_fee_amount: z
      .number()
      .meta({ description: 'Foreign exchange fee amount, if applicable.' })
      .exactOptional(),
    fx_fee_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the FX fee.',
        examples: ['GBP'],
      })
      .exactOptional(),
    browser_url: z
      .url()
      .meta({ description: 'The URL where the customer initiated the payment.' })
      .exactOptional(),
    beneficiary_name: z
      .string()
      .meta({ description: 'Name of the beneficiary, for bank transfer payments.' })
      .exactOptional(),
    beneficiary_account_number: z
      .string()
      .meta({ description: 'Account number of the beneficiary, for bank transfer payments.' })
      .exactOptional(),
    location_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the location related to the transaction.' })
      .exactOptional(),
    location_name: z
      .string()
      .meta({ description: 'Name of the location related to the transaction.' })
      .exactOptional(),
    order_custom_field_name: z
      .string()
      .meta({ description: 'Name of a custom field set on the order.' })
      .exactOptional(),
    order_custom_field_value: z
      .string()
      .meta({ description: 'Value of a custom field set on the order.' })
      .exactOptional(),
    offline_payment_state: z
      .string()
      .meta({ description: 'State of an offline payment, if applicable.' })
      .exactOptional(),
    order_authorisation_type: z
      .string()
      .meta({ description: 'Authorisation type of the order, for example `FULL` or `PRE_AUTH`.' })
      .exactOptional(),
  })
  .meta({
    description:
      "CSV output for `custom_report` report type. Contains settled and processing transactions with a configurable set of columns.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\nThe columns included in the response depend on the `options.columns` list specified in the request. If no columns list was provided, all available columns are included.\n\nCustom metadata columns can also be requested using the `metadata.` prefix, for example `metadata.custom_attribute`.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  })

export type ReportRunCsvCustomSchema = z.infer<typeof ReportRunCsvCustomSchema>

export const ReportRunCsvPaymentsSchema = z
  .object({
    payment_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the payment attempt in the acquiring system. Corresponds to `id` in the IC++ fee breakdown report for the same payment. Not the same as `transaction_id` in the settlement or payout reports — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the settlement or payout reports.',
      })
      .exactOptional(),
    type: z
      .enum(['PAYMENT', 'REFUND'])
      .meta({
        description:
          'Type of the payment.\n\n| Value | Description |\n| ----- | ----------- |\n| `PAYMENT` | A payment attempt made against the order. |\n| `REFUND` | A refund record reversing a previously completed payment. |',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the payment.' }).exactOptional(),
    original_payment_id: z
      .uuid()
      .meta({
        description:
          'For refunds, the acquiring ID of the original payment that this record reverses. Corresponds to `payment_id` on the original payment row. Populated only when `type` is `REFUND`.',
      })
      .exactOptional(),
    order_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the order associated with this payment. An order can have multiple payment attempts — for example, a retry after a declined payment. Use `order_id` to cross-reference with the settlement or payout reports.',
      })
      .exactOptional(),
    state: z
      .enum(['COMPLETED', 'FAILED', 'DECLINED', 'CANCELLED', 'PROCESSING'])
      .meta({
        description:
          'State of the payment.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMPLETED` | The payment completed successfully. |\n| `FAILED` | The payment failed during processing. |\n| `DECLINED` | The payment was rejected by the issuer or payment flow. |\n| `CANCELLED` | The payment was cancelled before completion. |\n| `PROCESSING` | The payment is still being processed. |',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'Reason code for a failed or declined payment. Present only when `state` is `FAILED` or `DECLINED`.\n\nExample values: `INSUFFICIENT_FUNDS`, `DO_NOT_HONOUR`, `EXPIRED_CARD`, `INVALID_CVV`, `THREE_DS_CHALLENGE_FAILED`, `SUSPECTED_FRAUD`, `LOST_CARD`, `STOLEN_CARD`, `TECHNICAL_ERROR`.',
      })
      .exactOptional(),
    amount: z.number().meta({ description: 'Total amount of the payment.' }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the payment.',
        examples: ['GBP'],
      })
      .exactOptional(),
    surcharge_amount: z
      .number()
      .meta({
        description:
          'Surcharge amount applied to the payment. Empty when no surcharge applies — this field is empty, not set to `0`.',
      })
      .exactOptional(),
    tip_amount: z
      .number()
      .meta({ description: 'Tip amount included in the payment, if any.' })
      .exactOptional(),
    refunded_amount: z
      .number()
      .meta({ description: 'Amount refunded for the payment.' })
      .exactOptional(),
    created_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time the payment was created.' })
      .exactOptional(),
    captured_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time the payment was captured, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty when the payment has not been captured.',
      })
      .exactOptional(),
    merchant_order_ext_ref: z
      .string()
      .meta({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      })
      .exactOptional(),
    payment_method: z
      .string()
      .meta({ description: 'Payment method used.', examples: ['CARD'] })
      .exactOptional(),
    location_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the location where the payment was made.' })
      .exactOptional(),
    customer_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the customer.' })
      .exactOptional(),
    customer_card_number: z
      .string()
      .meta({
        description: 'Masked card number used for the payment.',
        examples: ['492942******5709'],
      })
      .exactOptional(),
    customer_card_country: z
      .string()
      .meta({
        description:
          'Country of the card used for the payment, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
        examples: ['GB'],
      })
      .exactOptional(),
    customer_card_brand: z
      .string()
      .meta({
        description:
          'Card brand used for the payment. Derived from BIN data. Example values include `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`.',
        examples: ['VISA'],
      })
      .exactOptional(),
    customer_card_type: z
      .enum(['DEBIT', 'CREDIT', 'PREPAID', 'DEFERRED_DEBIT', 'CHARGE'])
      .meta({
        description:
          'Card funding type.\n\n| Value | Description |\n| ----- | ----------- |\n| `DEBIT` | Debit card. |\n| `CREDIT` | Credit card. |\n| `PREPAID` | Prepaid card. |\n| `DEFERRED_DEBIT` | Deferred debit card. |\n| `CHARGE` | Charge card. |',
      })
      .exactOptional(),
    customer_card_category: z
      .enum(['consumer', 'commercial'])
      .meta({
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `consumer` | Personal card. |\n| `commercial` | Business or corporate card. |',
      })
      .exactOptional(),
    customer_email: z
      .email()
      .meta({ description: 'Email address of the customer.' })
      .exactOptional(),
    fee_amount: z
      .number()
      .meta({
        description:
          'Total fee amount charged for the payment. Omitted for failed and declined payments.',
      })
      .exactOptional(),
    fee_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. Omitted for failed and declined payments.',
        examples: ['GBP'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "CSV output for `payments_report` report type. Contains all payments including failed and declined ones.\n\nThe first row is a header row with column names. Subsequent rows contain payment data, one row per payment.\n\nFor failed and declined payments, `fee_amount` and `fee_currency` are omitted. For payments made without a card, card-related columns are omitted.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  })

export type ReportRunCsvPaymentsSchema = z.infer<typeof ReportRunCsvPaymentsSchema>

export const ReportRunCsvPayoutSchema = z
  .object({
    created_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time the transaction was created.' })
      .exactOptional(),
    completed_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time the transaction was completed.' })
      .exactOptional(),
    payout_affected_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time the payout was affected by this transaction.' })
      .exactOptional(),
    affected_payout_amount: z
      .boolean()
      .meta({
        description:
          'Indicates whether this transaction contributed to the payout amount (`true`) or not (`false`).\n\n:::note\nDespite the name implying a monetary amount, this field is a boolean flag. The payout statement report only includes transactions where `affected_payout_amount` is `true` - transactions that did not affect the payout amount are excluded from the report.\n:::',
      })
      .exactOptional(),
    transaction_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the settlement report for the same event. Use `order_id` to cross-reference with the payments report.',
      })
      .exactOptional(),
    order_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the order associated with this transaction. Use `order_id` to cross-reference with the payments report or settlement report.',
      })
      .exactOptional(),
    dispute_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the dispute associated with a chargeback or chargeback reversal transaction. Empty for rows not related to a dispute.',
      })
      .exactOptional(),
    merchant_order_reference: z
      .string()
      .meta({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `Settlement` | Settlement of a payment into the merchant balance. |\n| `Refund` | Refund entry reducing the merchant balance. |\n| `External transfer money return` | Return of an external transfer entry. |\n| `Topup` | Balance top-up entry. |\n| `Topup Return` | Reversal of a top-up entry. |\n| `Customer dispute - withdrawal` | Chargeback or dispute withdrawal from the merchant balance. |\n| `Customer dispute - won` | Reversal of a previous dispute withdrawal. |\n| `Transfer from linked pocket` | Transfer from a linked balance pocket. |\n| `Automatic negative balance recovery` | Automatic recovery entry for a negative balance. |\n| `Payout` | Payout-related ledger entry. |\n| `Payout to an external account` | Transfer of payout funds to an external account. |\n| `Transfer from linked pocket with FX` | Transfer from a linked pocket involving FX conversion. |\n| `Payout with FX` | Payout-related entry involving FX conversion. |\n| `Money reserve block` | Reserve block entry withholding funds. |\n| `Money reserve unblock` | Release of previously blocked reserve funds. |\n| `IC++ post-billing fee` | IC++ fee charged after billing. |\n| `Fee refund` | Reversal of a previously charged fee. |\n| `Unrecognised transaction` | Transaction that does not map to a more specific category. |\n| `Irreducible balance hold` | Temporary hold on the irreducible balance amount during payout processing. Only `PENDING` and `REVERTED` states are possible - this transaction never reaches `COMPLETED` state because it represents a temporary hold, not an actual transfer. |\n\n:::note [Irreducible balance hold lifecycle]\nThese transactions appear in pairs across consecutive payouts:\n\n- A `PENDING` row at payout time represents the current hold. Its `transaction_amount` is negative (funds held).\n- A `REVERTED` row at payout time represents the release of a hold placed at the previous payout. Its `transaction_amount` is positive (funds released).\n\nBoth rows have `affected_payout_amount` set to `true` - the hold directly reduces the payout amount by the irreducible balance amount.\n\nIf the merchant has not configured an irreducible balance, no rows of this type will appear in the report.\n:::',
      })
      .exactOptional(),
    related_icpp_charge_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the IC++ charge related to the transaction, if applicable.',
      })
      .exactOptional(),
    transaction_amount: z
      .number()
      .meta({ description: 'Amount of the transaction in the transaction currency.' })
      .exactOptional(),
    transaction_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction.',
        examples: ['GBP'],
      })
      .exactOptional(),
    billing_amount: z
      .number()
      .meta({ description: 'Amount of the transaction in the billing currency.' })
      .exactOptional(),
    billing_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the billing amount.',
        examples: ['GBP'],
      })
      .exactOptional(),
    state: z
      .enum(['COMPLETED', 'PENDING', 'REVERTED', 'DECLINED', 'FAILED'])
      .meta({
        description:
          'State of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMPLETED` | The transaction has completed successfully. |\n| `PENDING` | The transaction is pending. |\n| `REVERTED` | The transaction has been reverted. Only applicable to `Irreducible balance hold` type transactions - the hold from a previous payout is released. |\n| `DECLINED` | The transaction was declined. Rare - only appears if a declined transaction affected the payout balance. |\n| `FAILED` | The transaction failed. Rare - only appears if a failed transaction affected the payout balance. |\n\n:::note\n`Irreducible balance hold` transactions can only have `PENDING` or `REVERTED` states. They never reach `COMPLETED` state because they represent a temporary hold on funds during the payout process, not an actual transfer.\n:::',
        examples: ['COMPLETED'],
      })
      .exactOptional(),
    original_transaction_id: z
      .uuid()
      .meta({
        description:
          'For refunds and chargebacks, the ledger transaction ID of the original payment that this transaction reverses. Corresponds to `transaction_id` on the original settlement row. \n\n:::note\nPopulated only for reversal-type rows - for example, when `type` is `Refund` or `Customer dispute - withdrawal`.\n:::',
      })
      .exactOptional(),
    original_transaction_amount: z
      .number()
      .meta({ description: 'Amount of the original transaction.' })
      .exactOptional(),
    original_transaction_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the original transaction.',
        examples: ['GBP'],
      })
      .exactOptional(),
    original_order_id: z
      .uuid()
      .meta({
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      })
      .exactOptional(),
    original_order_channel: z
      .string()
      .meta({
        description:
          'Channel through which the original order was created.\n\nThe value depends on the original order source and integration. It may reflect platform-specific or externally provided values, so the set of returned values should not be treated as a fixed enum.',
        examples: ['API'],
      })
      .exactOptional(),
    original_merchant_order_reference: z
      .string()
      .meta({
        description:
          "Merchant's order reference for the original order. The value of the `merchant_order_data.reference` field set when the original order was created.",
      })
      .exactOptional(),
    fee_amount: z
      .number()
      .meta({ description: 'Total fee amount charged for the transaction.' })
      .exactOptional(),
    fee_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee.',
        examples: ['GBP'],
      })
      .exactOptional(),
    settlement_amount: z
      .number()
      .meta({ description: "Total amount settled on the merchant's account." })
      .exactOptional(),
    settlement_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
        examples: ['GBP'],
      })
      .exactOptional(),
    location_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the location associated with the transaction.' })
      .exactOptional(),
    location_name: z
      .string()
      .meta({ description: 'Name of the location associated with the transaction.' })
      .exactOptional(),
    submerchant_id: z
      .uuid()
      .meta({
        description: 'Unique identifier of the submerchant associated with the transaction.',
      })
      .exactOptional(),
    payout_transfer_reference: z
      .string()
      .meta({
        description:
          'Reference of the bank transfer for this payout. This value is the same across all rows in the report, as each report covers a single payout.',
      })
      .exactOptional(),
    payout_total_amount: z
      .number()
      .meta({
        description:
          'Total amount of this payout. This value is the same across all rows in the report, as each report covers a single payout.',
      })
      .exactOptional(),
    payout_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time the payout covered by this report was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. This value is the same across all rows in the report, as each report covers a single payout.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "CSV output for `payout_statement_report` report type. Contains all transactions that contributed to a specific payout.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  })

export type ReportRunCsvPayoutSchema = z.infer<typeof ReportRunCsvPayoutSchema>

export const ReportRunCsvIcppSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the payment in the acquiring system. Corresponds to `payment_id` in the payments report for the same payment.',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time the payment was created.' })
      .exactOptional(),
    operation: z
      .enum(['SALE', 'REFUND', 'DISPUTE'])
      .meta({
        description:
          'Type of the IC++ transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `SALE` | Fee breakdown for a payment sale. |\n| `REFUND` | Fee breakdown for a refund. |\n| `DISPUTE` | Fee breakdown for a dispute-related transaction. |',
      })
      .exactOptional(),
    amount: z.number().meta({ description: 'Transaction amount.' }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction.',
        examples: ['GBP'],
      })
      .exactOptional(),
    settlement_amount: z
      .number()
      .meta({ description: "Amount settled on the merchant's account." })
      .exactOptional(),
    settlement_currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
        examples: ['GBP'],
      })
      .exactOptional(),
    payment_method: z
      .string()
      .meta({
        description:
          'Payment method used. Returns `REVOLUT_PAY` for Revolut Pay, or the card scheme name for card payments.',
        examples: ['REVOLUT_PAY'],
      })
      .exactOptional(),
    card_scheme: z
      .string()
      .meta({ description: 'Card BIN scheme.', examples: ['VISA'] })
      .exactOptional(),
    card_funding: z
      .string()
      .meta({ description: 'Card funding type.', examples: ['DEBIT'] })
      .exactOptional(),
    order_description: z
      .string()
      .meta({ description: 'Description of the order.' })
      .exactOptional(),
    order_merchant_external_ref: z
      .string()
      .meta({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      })
      .exactOptional(),
    original_operation_id: z
      .uuid()
      .meta({
        description:
          'For refunds and disputes, the acquiring ID of the original payment. Corresponds to `original_payment_id` in the payments report.',
      })
      .exactOptional(),
    acquiring_fee_amount: z
      .number()
      .meta({ description: 'IC++ acquiring markup fee component.' })
      .exactOptional(),
    card_interchange_fee_amount: z
      .number()
      .meta({ description: 'Interchange fee component. Omitted for Revolut Pay transactions.' })
      .exactOptional(),
    card_scheme_fee_amount: z
      .number()
      .meta({ description: 'Card scheme fee component. Omitted for Revolut Pay transactions.' })
      .exactOptional(),
    card_type: z
      .enum(['COMMERCIAL', 'CONSUMER'])
      .meta({
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMMERCIAL` | Business or corporate card. |\n| `CONSUMER` | Personal card. |',
      })
      .exactOptional(),
    order_channel: z
      .string()
      .meta({ description: 'Channel through which the order was created.', examples: ['API'] })
      .exactOptional(),
    card_country: z
      .string()
      .meta({
        description:
          'Country of the card, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
        examples: ['GB'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "CSV output for `icpp_fee_breakdown_report` report type. Contains IC++ fee components broken down per transaction for a specific IC++ charge.\n\nThe first row is a header row with column names. Subsequent rows contain one row per transaction.\n\n`card_interchange_fee_amount` and `card_scheme_fee_amount` are omitted for Revolut Pay transactions.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n\n`payment_method` in this report returns `REVOLUT_PAY` for Revolut Pay transactions. Other reports use `PAY_WITH_REVOLUT` for the same payment method.\n:::",
  })

export type ReportRunCsvIcppSchema = z.infer<typeof ReportRunCsvIcppSchema>

export const WebhookIdSchema = z.uuid().meta({ description: 'The ID of the webhook.' })

export type WebhookIdSchema = z.infer<typeof WebhookIdSchema>

export const WebhookUrlSchema = z
  .url()
  .regex(/^https?:\/{2}.+/)
  .max(2000)
  .meta({
    description:
      "Your webhook's URL to which event notifications will be sent. \n\nMust be a valid HTTP or HTTPS URL, capable of receiving `POST` requests.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
  })

export type WebhookUrlSchema = z.infer<typeof WebhookUrlSchema>

export const WebhookEventsSchema = z
  .array(
    z
      .enum([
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
      ])
      .meta({ description: 'The available event types your can listen to.' }),
  )
  .min(1)
  .meta({
    description:
      'List of event types that the webhook is configured to listen to.\n\nEach event is related to status changes of a specific object in the Merchant API:\n\n  | Object | Event types |\n  | --------- | ----------- |\n  | `Order`   | <ul> <li>`ORDER_COMPLETED`</li> <li>`ORDER_AUTHORISED`</li> <li>`ORDER_CANCELLED`</li> <li>`ORDER_FAILED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_DECLINED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_FAILED`</li> </ul> |\n  | `Payment` | <ul> <li>`ORDER_PAYMENT_AUTHENTICATION_CHALLENGED`</li> <li>`ORDER_PAYMENT_AUTHENTICATED`</li> <li>`ORDER_PAYMENT_AUTHORISATION_STARTED`</li> <li>`ORDER_PAYMENT_DECLINED`</li> <li>`ORDER_PAYMENT_FAILED`</li> </ul> |\n  | `Subscription`  | <ul> <li>`SUBSCRIPTION_INITIATED`</li> <li>`SUBSCRIPTION_FINISHED`</li> <li>`SUBSCRIPTION_CANCELLED`</li> <li>`SUBSCRIPTION_OVERDUE`</li></ul> |\n  | `Payout`  | <ul> <li>`PAYOUT_INITIATED`</li> <li>`PAYOUT_COMPLETED`</li> <li>`PAYOUT_FAILED`</li> </ul> |\n  | `Dispute`  | <ul> <li>`DISPUTE_ACTION_REQUIRED`</li> <li>`DISPUTE_UNDER_REVIEW`</li> <li>`DISPUTE_WON`</li> <li>`DISPUTE_LOST`</li></ul> |\n  | `Disbursement`  | <ul> <li>`DISBURSEMENT_COMPLETED`</li> <li>`DISBURSEMENT_DECLINED`</li> </ul> |\n  | `Disbursement refund`  | <ul> <li>`DISBURSEMENT_REFUND_COMPLETED`</li> </ul> |',
  })

export type WebhookEventsSchema = z.infer<typeof WebhookEventsSchema>

export const WebhookSigningSecretSchema = z
  .string()
  .meta({
    description:
      "The signing secret for the webhook. Use it to verify the signature for the webhook request's payload.",
  })

export type WebhookSigningSecretSchema = z.infer<typeof WebhookSigningSecretSchema>

export const WebhookV2Schema = z
  .object({
    id: WebhookIdSchema,
    url: WebhookUrlSchema,
    events: WebhookEventsSchema,
    signing_secret: WebhookSigningSecretSchema,
  })
  .meta({
    description:
      'A webhook object.\n\nUnlike the legacy API, `signing_secret` is included in all webhook responses, not only on creation.',
  })

export type WebhookV2Schema = z.infer<typeof WebhookV2Schema>

export const WebhooksSchema = z
  .object({ webhooks: z.array(WebhookV2Schema).max(10).meta({ description: 'List of webhooks.' }) })
  .meta({ description: 'A list of configured webhooks for the merchant.' })

export type WebhooksSchema = z.infer<typeof WebhooksSchema>

export const WebhookCreationSchema = z
  .object({ url: WebhookUrlSchema, events: WebhookEventsSchema })
  .meta({
    description:
      'Request body for creating or updating a webhook, including the endpoint URL and subscribed events.',
  })

export type WebhookCreationSchema = z.infer<typeof WebhookCreationSchema>

export const WebhookUpdateSchema = z
  .object({ url: WebhookUrlSchema.exactOptional(), events: WebhookEventsSchema.exactOptional() })
  .meta({
    description:
      'The request body for updating a webhook.\n\nAll fields are optional. Only the fields provided in the request will be updated.',
  })

export type WebhookUpdateSchema = z.infer<typeof WebhookUpdateSchema>

export const SynchronousWebhookSchema = z
  .object({
    id: z.uuid().meta({ description: 'The ID of the synchronous webhook object.' }),
    signing_key: z
      .string()
      .regex(/^swsk_[a-zA-Z0-9]{32}$/)
      .meta({
        description:
          'A randomly generated signing key, which can be used by merchants to authenticate requests from Revolut by verifying the signature. For more information, see: [Payload Signature](https://developer.revolut.com/docs/api/merchant#authentication).',
      }),
    url: z
      .url()
      .regex(/^https:\/{2}.+/)
      .max(2000)
      .meta({
        description:
          'The valid URL of the endpoint, that uses HTTPS URL schema. Revolut sends the shipping address of the customer to this URL for validation.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    event_type: z
      .literal('fast_checkout.validate_address')
      .meta({
        description:
          'Type of event this synchronous webhook is configured for.\n\n:::note\nAt the moment, synchronous webhooks only support address validation events. \n:::',
      }),
    location_id: LocationIdSchema.exactOptional(),
  })
  .meta({
    description:
      'A synchronous webhook configuration for real-time address validation during fast checkout.',
  })

export type SynchronousWebhookSchema = z.infer<typeof SynchronousWebhookSchema>

export const SynchronousWebhookCreationSchema = z
  .object({
    event_type: z
      .literal('fast_checkout.validate_address')
      .meta({
        description:
          'Type of event this synchronous webhook is configured for.\n\n:::note\nAt the moment, synchronous webhooks only support address validation events. \n:::',
      }),
    url: z
      .url()
      .regex(/^https:\/{2}.+/)
      .max(2000)
      .meta({
        description:
          'The valid URL of the endpoint, that uses HTTPS URL schema. Revolut sends the shipping address of the customer to this URL for validation.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    location_id: LocationIdSchema.exactOptional(),
  })
  .meta({
    description:
      'The `SynchronousWebhook` object allows merchants to register endpoints on their backend for receiving predefined event types. Currently, only address validation events are available.\n\nIn addition, merchants can specify locations representing their online stores, enabling them to set up different webhooks for different stores.',
  })

export type SynchronousWebhookCreationSchema = z.infer<typeof SynchronousWebhookCreationSchema>

export const LocationNameSchema = z
  .string()
  .meta({
    description:
      "Name of the location. \n\n:::warning\nThe `name` parameter's value must be unique across all locations.\n:::",
  })

export type LocationNameSchema = z.infer<typeof LocationNameSchema>

export const LocationTypeSchema = z
  .enum(['online', 'physical'])
  .meta({
    description:
      'Type of the location.\n\n| Value | Description |\n| ----- | ----------- |\n| `online` | Represents an online store. |\n| `physical` | Represents a physical point of sale. |',
  })

export type LocationTypeSchema = z.infer<typeof LocationTypeSchema>

export const LocationOnlineDetailsSchema = z
  .object({
    domain: z
      .string()
      .meta({ description: 'Domain address of the location. Required for online locations.' }),
  })
  .meta({ description: 'Additional details of the location.' })

export type LocationOnlineDetailsSchema = z.infer<typeof LocationOnlineDetailsSchema>

export const LocationOnlineSchema = z
  .object({
    id: LocationIdSchema,
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationOnlineDetailsSchema,
  })
  .meta({ description: 'An online merchant location, including its ID, name, type, and details.' })

export type LocationOnlineSchema = z.infer<typeof LocationOnlineSchema>

export const GeoLocationSchema = z
  .object({
    lat: z
      .number()
      .min(-90)
      .max(90)
      .meta({ description: 'The latitude of the location, in decimal degrees.' }),
    lon: z
      .number()
      .min(-180)
      .max(180)
      .meta({ description: 'The longitude of the location, in decimal degrees.' }),
  })
  .meta({ description: 'Coordinates of the location.' })

export type GeoLocationSchema = z.infer<typeof GeoLocationSchema>

export const DayOpeningHoursSchema = z
  .array(
    z.object({
      from: z
        .string()
        .regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        )
        .meta({
          description:
            'The local time when the interval begins.\n\n:::note\nThe format is `hh:mm[:ss]`; seconds are optional and must be `00` if provided.\n:::',
          examples: ['09:00:00'],
        }),
      to: z
        .string()
        .regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        )
        .meta({
          description:
            'The local time when the interval ends.\n\n:::note\nThe format is `hh:mm[:ss]`; seconds are optional and must be `00` if provided.\n:::',
          examples: ['18:00:00'],
        }),
    }),
  )
  .meta({
    description:
      'A list of one or more time intervals for a single day. \n\nA day can have multiple intervals (e.g., closing for a lunch break).',
  })

export type DayOpeningHoursSchema = z.infer<typeof DayOpeningHoursSchema>

export const OpeningHoursSchema = z
  .object({
    monday: DayOpeningHoursSchema.meta({
      description: 'Opening hours for Monday.',
    }).exactOptional(),
    tuesday: DayOpeningHoursSchema.meta({
      description: 'Opening hours for Tuesday.',
    }).exactOptional(),
    wednesday: DayOpeningHoursSchema.meta({
      description: 'Opening hours for Wednesday.',
    }).exactOptional(),
    thursday: DayOpeningHoursSchema.meta({
      description: 'Opening hours for Thursday.',
    }).exactOptional(),
    friday: DayOpeningHoursSchema.meta({
      description: 'Opening hours for Friday.',
    }).exactOptional(),
    saturday: DayOpeningHoursSchema.meta({
      description: 'Opening hours for Saturday.',
    }).exactOptional(),
    sunday: DayOpeningHoursSchema.meta({
      description: 'Opening hours for Sunday.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An object containing the opening hours for each day of the week.\n\nA day can have multiple intervals (e.g., closing for a lunch break).',
  })

export type OpeningHoursSchema = z.infer<typeof OpeningHoursSchema>

export const LocationPhysicalDetailsSchema = z
  .object({
    address: AddressV3Schema,
    geo_location: GeoLocationSchema.exactOptional(),
    opening_hours: OpeningHoursSchema,
  })
  .meta({
    description:
      'Additional details of a physical location, as returned in API responses.\n\n:::note\nThe `geo_location` field may be absent for locations created outside the API, for example in the Revolut Dashboard.\n:::',
  })

export type LocationPhysicalDetailsSchema = z.infer<typeof LocationPhysicalDetailsSchema>

export const LocationPhysicalSchema = z
  .object({
    id: LocationIdSchema,
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationPhysicalDetailsSchema,
  })
  .meta({ description: 'A physical merchant location, including its ID, name, type, and details.' })

export type LocationPhysicalSchema = z.infer<typeof LocationPhysicalSchema>

export const LocationSchema = z
  .xor([
    z.intersection(LocationOnlineSchema, z.object({ type: z.literal('online') })),
    z.intersection(LocationPhysicalSchema, z.object({ type: z.literal('physical') })),
  ])
  .meta({ description: 'Location object represents merchant locations depending on type.' })

export type LocationSchema = z.infer<typeof LocationSchema>

export const LocationCreationOnlineSchema = z
  .object({
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationOnlineDetailsSchema,
  })
  .meta({ description: 'Request body for creating an online merchant location.' })

export type LocationCreationOnlineSchema = z.infer<typeof LocationCreationOnlineSchema>

export const LocationCreationPhysicalDetailsSchema = z
  .object({
    address: AddressV3Schema,
    geo_location: GeoLocationSchema,
    opening_hours: OpeningHoursSchema,
  })
  .meta({
    description: 'Additional details of the physical location to create. All fields are required.',
  })

export type LocationCreationPhysicalDetailsSchema = z.infer<
  typeof LocationCreationPhysicalDetailsSchema
>

export const LocationCreationPhysicalSchema = z
  .object({
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationCreationPhysicalDetailsSchema,
  })
  .meta({ description: 'Request body for creating a physical merchant location.' })

export type LocationCreationPhysicalSchema = z.infer<typeof LocationCreationPhysicalSchema>

export const LocationCreationSchema = z
  .xor([
    z.intersection(LocationCreationOnlineSchema, z.object({ type: z.literal('online') })),
    z.intersection(LocationCreationPhysicalSchema, z.object({ type: z.literal('physical') })),
  ])
  .meta({
    description:
      'Request body for creating a location. The structure of the `details` object depends on the `type` of the location.',
  })

export type LocationCreationSchema = z.infer<typeof LocationCreationSchema>

export const LocationUpdateOnlineDetailsSchema = z
  .object({
    domain: z.string().meta({ description: 'Domain address of the location.' }).exactOptional(),
  })
  .meta({
    description:
      'Additional details of the online location to update. Only the fields provided in the request are updated; any omitted fields retain their current values.',
  })

export type LocationUpdateOnlineDetailsSchema = z.infer<typeof LocationUpdateOnlineDetailsSchema>

export const LocationUpdateOnlineSchema = z
  .object({
    name: LocationNameSchema.exactOptional(),
    type: z.literal('online').meta({ description: 'Type of the location to update.' }),
    details: LocationUpdateOnlineDetailsSchema.exactOptional(),
  })
  .meta({ description: 'Request body for updating an online merchant location.' })

export type LocationUpdateOnlineSchema = z.infer<typeof LocationUpdateOnlineSchema>

export const LocationUpdatePhysicalDetailsSchema = z
  .object({
    address: AddressV3Schema.exactOptional(),
    geo_location: GeoLocationSchema.exactOptional(),
    opening_hours: OpeningHoursSchema.exactOptional(),
  })
  .meta({
    description:
      'Additional details of the physical location to update. Only the fields provided in the request are updated; any omitted fields retain their current values.\n\nEach provided object replaces the stored value in full. For example, an `opening_hours` update replaces the complete weekly schedule; days not included in the request are removed.',
  })

export type LocationUpdatePhysicalDetailsSchema = z.infer<
  typeof LocationUpdatePhysicalDetailsSchema
>

export const LocationUpdatePhysicalSchema = z
  .object({
    name: LocationNameSchema.exactOptional(),
    type: z.literal('physical').meta({ description: 'Type of the location to update.' }),
    details: LocationUpdatePhysicalDetailsSchema.exactOptional(),
  })
  .meta({ description: 'Request body for updating a physical merchant location.' })

export type LocationUpdatePhysicalSchema = z.infer<typeof LocationUpdatePhysicalSchema>

export const LocationUpdateSchema = z
  .xor([
    z.intersection(LocationUpdateOnlineSchema, z.object({ type: z.literal('online') })),
    z.intersection(LocationUpdatePhysicalSchema, z.object({ type: z.literal('physical') })),
  ])
  .meta({
    description:
      'Request body for updating a location. The structure of the `details` object depends on the `type` of the location.',
  })

export type LocationUpdateSchema = z.infer<typeof LocationUpdateSchema>

export const TerminalOperationModeSchema = z
  .enum(['pos', 'payment_acceptance'])
  .meta({
    description:
      'The operation mode of the terminal.\n\n  | Value | Description |\n|-------|-------------|\n| `pos` | Returns only terminals in Pay at Counter mode |\n| `payment_acceptance` | Returns only terminals in standard checkout mode |',
  })

export type TerminalOperationModeSchema = z.infer<typeof TerminalOperationModeSchema>

export const TerminalIdSchema = z
  .uuid()
  .meta({ description: 'The unique identifier of the terminal.' })

export type TerminalIdSchema = z.infer<typeof TerminalIdSchema>

export const TerminalNameSchema = z
  .string()
  .meta({ description: 'The name of the terminal device.' })

export type TerminalNameSchema = z.infer<typeof TerminalNameSchema>

export const TerminalTypeSchema = z
  .enum(['youtransactor_ucube_touch', 'newland_n950', 'newland_n750', 'newland_r25p'])
  .meta({ description: 'The hardware type/model of the terminal device.' })

export type TerminalTypeSchema = z.infer<typeof TerminalTypeSchema>

export const TerminalSerialNumberSchema = z
  .string()
  .meta({ description: 'The serial number of the terminal device.', examples: ['RT-00123456'] })

export type TerminalSerialNumberSchema = z.infer<typeof TerminalSerialNumberSchema>

export const TerminalBatteryLevelSchema = z
  .int()
  .min(0)
  .max(100)
  .meta({ description: 'The current battery level of the terminal as a percentage (0-100).' })

export type TerminalBatteryLevelSchema = z.infer<typeof TerminalBatteryLevelSchema>

export const TerminalOnlineSchema = z
  .boolean()
  .meta({
    description:
      'Indicates whether the terminal is currently online and connected.\n\n| Value | Description |\n|-------|-------------|\n| `true` | Terminal is online and available |\n| `false` | Terminal is offline |',
  })

export type TerminalOnlineSchema = z.infer<typeof TerminalOnlineSchema>

export const TerminalLastOnlineAtSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'The date and time when the terminal was last seen online.' })

export type TerminalLastOnlineAtSchema = z.infer<typeof TerminalLastOnlineAtSchema>

export const TerminalDeviceIdSchema = z
  .uuid()
  .meta({
    description:
      'The unique identifier of the Revolut app installed on the terminal, assigned during device pairing. Only returned for Newland terminal types.',
  })

export type TerminalDeviceIdSchema = z.infer<typeof TerminalDeviceIdSchema>

export const TerminalSchema = z
  .object({
    id: TerminalIdSchema,
    name: TerminalNameSchema.exactOptional(),
    type: TerminalTypeSchema,
    serial_number: TerminalSerialNumberSchema,
    battery_level: TerminalBatteryLevelSchema.exactOptional(),
    online: TerminalOnlineSchema,
    last_online_at: TerminalLastOnlineAtSchema.exactOptional(),
    device_id: TerminalDeviceIdSchema.exactOptional(),
  })
  .meta({ description: 'Represents a Revolut Terminal device.' })

export type TerminalSchema = z.infer<typeof TerminalSchema>

export const TerminalsSchema = z
  .array(TerminalSchema)
  .meta({ description: 'List of terminal devices.' })

export type TerminalsSchema = z.infer<typeof TerminalsSchema>

export const TerminalsResponseSchema = z
  .object({ terminals: TerminalsSchema })
  .meta({ description: 'Response containing a list of terminals.' })

export type TerminalsResponseSchema = z.infer<typeof TerminalsResponseSchema>

export const PaymentIntentAmountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'The payment amount expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
  })

export type PaymentIntentAmountSchema = z.infer<typeof PaymentIntentAmountSchema>

export const PaymentIntentCreationSchema = z
  .object({ amount: PaymentIntentAmountSchema, terminal_id: TerminalIdSchema })
  .meta({ description: 'Request body for creating a payment intent to push to a terminal.' })

export type PaymentIntentCreationSchema = z.infer<typeof PaymentIntentCreationSchema>

export const PaymentIntentIdSchema = z
  .uuid()
  .meta({ description: 'The unique identifier of the payment intent.' })

export type PaymentIntentIdSchema = z.infer<typeof PaymentIntentIdSchema>

export const PaymentIntentStateSchema = z
  .enum(['pending', 'processing', 'completed', 'cancelled', 'failed'])
  .meta({
    description:
      'The current state of the payment intent.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Payment intent created and sent to terminal, customer has not yet started interacting |\n| `processing` | Customer is actively interacting with the terminal (e.g., inserting card, entering PIN) |\n| `completed` | Payment authorization is complete, includes a `payment_id` in the response |\n| `cancelled` | Payment intent was cancelled (by system or customer) |\n| `failed` | Payment intent failed due to technical issues (timeout, terminal unavailable, network error) |',
  })

export type PaymentIntentStateSchema = z.infer<typeof PaymentIntentStateSchema>

export const PaymentIntentSchema = z
  .object({
    id: PaymentIntentIdSchema,
    state: PaymentIntentStateSchema,
    terminal_id: TerminalIdSchema,
    order_id: OrderIdSchema,
    payment_id: PaymentIdSchema.exactOptional(),
    amount: PaymentIntentAmountSchema,
    currency: CurrencySchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the payment intent was created.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the payment intent was last updated.' }),
  })
  .meta({
    description:
      'Represents a payment intent that has been pushed to a Revolut Terminal device.\n\nWhen the payment intent reaches `completed` state, it includes a `payment_id` that can be used to [retrieve the final payment status](https://developer.revolut.com/docs/api/merchant#retrieve-payment-details).',
  })

export type PaymentIntentSchema = z.infer<typeof PaymentIntentSchema>

export const WebhookCallbackEventSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "The event type of the webhook notification that's sent by Revolut to your webhook URL.\n\nEach event is related to status changes of a specific object in the Merchant API:\n\n  | Object | Event types |\n  | --------- | ----------- |\n  | `Order`   | <ul> <li>`ORDER_COMPLETED`</li> <li>`ORDER_AUTHORISED`</li> <li>`ORDER_CANCELLED`</li> <li>`ORDER_FAILED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_DECLINED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_FAILED`</li> </ul> |\n  | `Payment` | <ul> <li>`ORDER_PAYMENT_AUTHENTICATION_CHALLENGED`</li> <li>`ORDER_PAYMENT_AUTHENTICATED`</li> <li>`ORDER_PAYMENT_AUTHORISATION_STARTED`</li> <li>`ORDER_PAYMENT_DECLINED`</li> <li>`ORDER_PAYMENT_FAILED`</li> </ul> |\n  | `Subscription`  | <ul> <li>`SUBSCRIPTION_INITIATED`</li> <li>`SUBSCRIPTION_FINISHED`</li> <li>`SUBSCRIPTION_CANCELLED`</li> <li>`SUBSCRIPTION_OVERDUE`</li></ul> |\n  | `Payout`  | <ul> <li>`PAYOUT_INITIATED`</li> <li>`PAYOUT_COMPLETED`</li> <li>`PAYOUT_FAILED`</li> </ul> |\n  | `Dispute`  | <ul> <li>`DISPUTE_ACTION_REQUIRED`</li> <li>`DISPUTE_UNDER_REVIEW`</li> <li>`DISPUTE_WON`</li> <li>`DISPUTE_LOST`</li></ul> |\n  | `Disbursement`  | <ul> <li>`DISBURSEMENT_COMPLETED`</li> <li>`DISBURSEMENT_DECLINED`</li> </ul> |\n  | `Disbursement refund`  | <ul> <li>`DISBURSEMENT_REFUND_COMPLETED`</li> </ul> |",
  })

export type WebhookCallbackEventSchema = z.infer<typeof WebhookCallbackEventSchema>

export const WebhookOrderEventSchema = z
  .object({
    event: WebhookCallbackEventSchema,
    order_id: z.uuid().meta({ description: 'The ID of the order the event is related to.' }),
    merchant_order_ext_ref: z
      .string()
      .meta({
        description:
          'The information sent during order creation in the\n`merchant_order_data.reference` field.',
      })
      .exactOptional(),
    incremental_authorisation_ext_reference: z
      .string()
      .meta({
        description:
          'The reference sent in the `reference` field of the [Increment authorisation](https://developer.revolut.com/docs/api/merchant#increment-authorisation) request. Only present for incremental authorisation events.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A webhook event payload for order-related events, including the order ID and optional reference fields.',
  })

export type WebhookOrderEventSchema = z.infer<typeof WebhookOrderEventSchema>

export const WebhookSubscriptionEventSchema = z
  .object({
    event: WebhookCallbackEventSchema,
    subscription_id: z
      .uuid()
      .meta({ description: 'The ID of the subscription the event is related to.' }),
    external_reference: z
      .string()
      .meta({
        description:
          'The information sent in the `external_reference` field of the [Create a subscription](https://developer.revolut.com/docs/api/merchant#create-subscription) request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A webhook event payload for subscription-related events, including the subscription ID and external reference.',
  })

export type WebhookSubscriptionEventSchema = z.infer<typeof WebhookSubscriptionEventSchema>

export const WebhookPayoutEventSchema = z
  .object({
    event: WebhookCallbackEventSchema,
    payout_id: z.uuid().meta({ description: 'The ID of the payout the event is related to.' }),
  })
  .meta({
    description: 'A webhook event payload for payout-related events, including the payout ID.',
  })

export type WebhookPayoutEventSchema = z.infer<typeof WebhookPayoutEventSchema>

export const WebhookDisputeEventSchema = z
  .object({
    event: WebhookCallbackEventSchema,
    dispute_id: z.uuid().meta({ description: 'The ID of the dispute the event is related to.' }),
  })
  .meta({
    description: 'A webhook event payload for dispute-related events, including the dispute ID.',
  })

export type WebhookDisputeEventSchema = z.infer<typeof WebhookDisputeEventSchema>

export const DisbursementReferenceSchema = z
  .string()
  .max(200)
  .meta({
    description:
      'A custom reference for the disbursement, useful for reconciliation. For example, a withdrawal ID from your system.',
  })

export type DisbursementReferenceSchema = z.infer<typeof DisbursementReferenceSchema>

export const WebhookDisbursementEventSchema = z
  .object({
    event: WebhookCallbackEventSchema,
    id: z.uuid().meta({ description: 'The ID of the disbursement the event is related to.' }),
    reference: DisbursementReferenceSchema.exactOptional(),
  })
  .meta({
    description:
      'A webhook event payload for disbursement-related events, including the disbursement ID.',
  })

export type WebhookDisbursementEventSchema = z.infer<typeof WebhookDisbursementEventSchema>

export const WebhookDisbursementRefundEventSchema = z
  .object({
    event: WebhookCallbackEventSchema,
    id: z
      .uuid()
      .meta({ description: 'The ID of the disbursement refund the event is related to.' }),
    original_disbursement_id: z
      .uuid()
      .meta({ description: 'The ID of the disbursement that was refunded.' }),
    original_reference: DisbursementReferenceSchema.exactOptional(),
  })
  .meta({
    description:
      'A webhook event payload for disbursement-refund-related events, including the disbursement refund ID.',
  })

export type WebhookDisbursementRefundEventSchema = z.infer<
  typeof WebhookDisbursementRefundEventSchema
>
