import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddressSchema,
  AttachmentSchema,
  CustomerSchema,
  CustomerTokenCreationResponseSchema,
  MerchantSessionSchema,
  MerchantUrlsSchema,
  OptionsSchema,
  OrderLineSchema,
  OrderSchema,
  PaymentMethodCategorySchema,
  SessionCreateSchema,
  SessionReadSchema,
} from './components'

export const contract = {
  deletePaymentsV1AuthorizationsAuthorizationToken: oc
    .route({
      method: 'DELETE',
      path: '/payments/v1/authorizations/{authorizationToken}',
      tags: ['orders'],
      summary: 'Cancel an existing authorization',
      description:
        'Use this API call to cancel/release an authorization. If the `authorization_token` received during a Klarna Payments won’t be used to place an order immediately you could release the authorization.\nRead more on **[Cancel an existing authorization](https://docs.klarna.com/klarna-payments/other-actions/cancel-an-authorization/)**.',
      successStatus: 204,
      successDescription: 'The authorization was cancelled successfully.',
    })
    .input(v.object({ authorizationToken: v.string() })),
  postPaymentsV1AuthorizationsAuthorizationTokenCustomerToken: oc
    .route({
      method: 'POST',
      path: '/payments/v1/authorizations/{authorizationToken}/customer-token',
      tags: ['orders'],
      summary: 'Generate a consumer token',
      description:
        'Use this API call to create a Klarna Customer Token.<br/>After having obtained an `authorization_token` for a successful authorization, this can be used to create a purchase token instead of placing the order. Creating a Klarna Customer Token results in Klarna storing customer and payment method details.\nRead more on **[Generate a consumer token](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-token/)**.',
      successDescription: 'Token was successfully created.',
    })
    .input(
      v.object({
        authorizationToken: v.string(),
        billing_address: v.optional(AddressSchema),
        customer: v.optional(CustomerSchema),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Description of the purpose of the token.'),
        ),
        intended_use: v.pipe(
          v.literal('SUBSCRIPTION'),
          v.description('Intended use for the token.'),
        ),
        locale: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)),
          v.description("RFC 1766 customer's locale."),
          v.metadata({ examples: ['en-GB'] }),
        ),
        purchase_country: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
          v.description('ISO 3166 alpha-2 purchase country.'),
          v.metadata({ examples: ['GB'] }),
        ),
        purchase_currency: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z]{3,3}$/)),
          v.description('ISO 4217 purchase currency.'),
          v.metadata({ examples: ['GBP'] }),
        ),
      }),
    )
    .output(CustomerTokenCreationResponseSchema),
  postPaymentsV1AuthorizationsAuthorizationTokenOrder: oc
    .route({
      method: 'POST',
      path: '/payments/v1/authorizations/{authorizationToken}/order',
      tags: ['orders'],
      summary: 'Create a new order',
      description:
        "Use this API call to create a new order. Placing an order towards Klarna means that the Klarna Payments session will be closed and that an order will be created in Klarna's system.<br/>When you have received the `authorization_token` for a successful authorization you can place the order. Among the other order details in this request, you include a URL to the confirmation page for the customer.<br/>When the Order has been successfully placed at Klarna, you need to handle it either through the Merchant Portal or using [Klarna’s Order Management API](#order-management-api).\nRead more on **[Create a new order](https://docs.klarna.com/klarna-payments/integrate-with-klarna-payments/step-3-create-an-order/)**.",
      successDescription: 'Order was successfully created.',
    })
    .input(
      v.object({
        authorizationToken: v.string(),
        authorization_token: v.optional(
          v.pipe(v.string(), v.description('Authorization token.'), v.metadata({ readOnly: true })),
        ),
        auto_capture: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow merchant to trigger auto capturing.'),
          ),
        ),
        billing_address: v.optional(AddressSchema),
        custom_payment_method_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
            ),
          ),
        ),
        customer: v.optional(CustomerSchema),
        locale: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)),
            v.description(
              'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
            ),
            v.metadata({ examples: ['en-GB'] }),
          ),
        ),
        merchant_data: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(6000)),
            v.description(
              'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
            ),
            v.metadata({
              examples: [
                '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
              ],
            }),
          ),
        ),
        merchant_reference1: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description("Used for storing merchant's internal order number or other reference."),
            v.metadata({ examples: ['ON4711'] }),
          ),
        ),
        merchant_reference2: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
            ),
            v.metadata({ examples: ['hdt53h-zdgg6-hdaff2'] }),
          ),
        ),
        merchant_urls: v.optional(MerchantUrlsSchema),
        order_amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description(
            'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
          ),
          v.metadata({ examples: [2500] }),
        ),
        order_lines: v.pipe(
          v.pipe(v.array(OrderLineSchema), v.minLength(1), v.maxLength(1000)),
          v.description(
            'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
          ),
        ),
        order_tax_amount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
            ),
            v.metadata({ examples: [475] }),
          ),
        ),
        payment_method_categories: v.optional(
          v.pipe(
            v.pipe(
              v.array(PaymentMethodCategorySchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Available payment method categories'),
            v.metadata({ readOnly: true }),
          ),
        ),
        purchase_country: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
          v.description(
            'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
          ),
          v.metadata({ examples: ['GB'] }),
        ),
        purchase_currency: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z]{3,3}$/)),
          v.description(
            'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
          ),
          v.metadata({ examples: ['GBP'] }),
        ),
        shipping_address: v.optional(AddressSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['complete', 'incomplete']),
            v.description(
              "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
            ),
            v.metadata({ examples: ['complete'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(OrderSchema),
  postPaymentsV1Sessions: oc
    .route({
      method: 'POST',
      path: '/payments/v1/sessions',
      tags: ['sessions'],
      summary: 'Create a new payment session',
      description:
        'Use this API call to create a Klarna Payments session.<br/>When a session is created you will receive the available `payment_method_categories` for the session, a `session_id` and a `client_token`. The `session_id` can be used to read or update the session using the REST API. The `client_token` should be passed to the browser.\nRead more on **[Create a new payment session](https://docs.klarna.com/klarna-payments/integrate-with-klarna-payments/step-1-initiate-a-payment/)**.',
      successDescription: 'successful operation',
    })
    .input(SessionCreateSchema)
    .output(MerchantSessionSchema),
  getPaymentsV1SessionsSessionId: oc
    .route({
      method: 'GET',
      path: '/payments/v1/sessions/{session_id}',
      tags: ['sessions'],
      summary: 'Read an existing payment session',
      description:
        'Use this API call to read a Klarna Payments session. You can read the Klarna Payments session at any time after it has been created, to get information about it. This will return all data that has been collected during the session.\nRead more on **[Read an existing payment session](https://docs.klarna.com/klarna-payments/other-actions/check-the-details-of-a-payment-session/)**.',
      successDescription: 'successful operation',
    })
    .input(v.object({ session_id: v.string() }))
    .output(SessionReadSchema),
  postPaymentsV1SessionsSessionId: oc
    .route({
      method: 'POST',
      path: '/payments/v1/sessions/{session_id}',
      tags: ['sessions'],
      summary: 'Update an existing payment session',
      description:
        'Use this API call to update a Klarna Payments session with new details, in case something in the order has changed and the checkout has been reloaded. Including if the consumer adds a new item to the cart or if consumer details are updated.\nRead more on **[Update an existing payment session](https://docs.klarna.com/klarna-payments/other-actions/update-the-cart/)**.',
      successStatus: 204,
      successDescription: 'The session was updated successfully.',
    })
    .input(
      v.object({
        session_id: v.string(),
        acquiring_channel: v.optional(
          v.pipe(
            v.picklist(['ECOMMERCE', 'IN_STORE', 'TELESALES']),
            v.description(
              'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
            ),
            v.metadata({ examples: ['ECOMMERCE'] }),
          ),
        ),
        attachment: v.optional(AttachmentSchema),
        authorization_token: v.optional(
          v.pipe(v.string(), v.description('Authorization token.'), v.metadata({ readOnly: true })),
        ),
        billing_address: v.optional(AddressSchema),
        client_token: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
            v.description('Token to be passed to the JS client'),
            v.metadata({
              examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
              readOnly: true,
            }),
          ),
        ),
        custom_payment_method_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
            ),
          ),
        ),
        customer: v.optional(CustomerSchema),
        design: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
            ),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Session expiration date'),
            v.metadata({ examples: ['2038-01-19T03:14:07.000Z'], readOnly: true }),
          ),
        ),
        intent: v.optional(
          v.pipe(
            v.picklist(['buy', 'tokenize', 'buy_and_tokenize']),
            v.description(
              'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
            ),
            v.metadata({ examples: ['buy'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)),
            v.description(
              'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
            ),
            v.metadata({ examples: ['en-GB'] }),
          ),
        ),
        merchant_data: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(6000)),
            v.description(
              'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
            ),
            v.metadata({
              examples: [
                '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
              ],
            }),
          ),
        ),
        merchant_reference1: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description("Used for storing merchant's internal order number or other reference."),
            v.metadata({ examples: ['ON4711'] }),
          ),
        ),
        merchant_reference2: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
            ),
            v.metadata({ examples: ['hdt53h-zdgg6-hdaff2'] }),
          ),
        ),
        merchant_urls: v.optional(MerchantUrlsSchema),
        options: v.optional(OptionsSchema),
        order_amount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
            ),
            v.metadata({ examples: [2500] }),
          ),
        ),
        order_lines: v.optional(
          v.pipe(
            v.pipe(v.array(OrderLineSchema), v.minLength(1), v.maxLength(1000)),
            v.description(
              'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
            ),
          ),
        ),
        order_tax_amount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
            ),
            v.metadata({ examples: [475] }),
          ),
        ),
        payment_method_categories: v.optional(
          v.pipe(
            v.pipe(
              v.array(PaymentMethodCategorySchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Available payment method categories'),
            v.metadata({ readOnly: true }),
          ),
        ),
        purchase_country: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
            v.description(
              'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
            ),
            v.metadata({ examples: ['GB'] }),
          ),
        ),
        purchase_currency: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z]{3,3}$/)),
            v.description(
              'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
            ),
            v.metadata({ examples: ['GBP'] }),
          ),
        ),
        shipping_address: v.optional(AddressSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['complete', 'incomplete']),
            v.description(
              "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
            ),
            v.metadata({ examples: ['complete'], readOnly: true }),
          ),
        ),
      }),
    ),
}
