import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
} from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  deletePaymentsV1AuthorizationsAuthorizationToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ authorizationToken: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1AuthorizationsAuthorizationTokenCustomerToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizationToken: Schema.String,
          billing_address: Schema.optionalKey(AddressSchema),
          customer: Schema.optionalKey(CustomerSchema),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Description of the purpose of the token.' }),
          intended_use: Schema.Literal('SUBSCRIPTION').annotate({
            description: 'Intended use for the token.',
          }),
          locale: Schema.String.check(
            Schema.isPattern(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/),
          ).annotate({ description: "RFC 1766 customer's locale.", jsonSchemaExamples: ['en-GB'] }),
          purchase_country: Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
            description: 'ISO 3166 alpha-2 purchase country.',
            jsonSchemaExamples: ['GB'],
          }),
          purchase_currency: Schema.String.check(Schema.isPattern(/^[A-Za-z]{3,3}$/)).annotate({
            description: 'ISO 4217 purchase currency.',
            jsonSchemaExamples: ['GBP'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerTokenCreationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1AuthorizationsAuthorizationTokenOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizationToken: Schema.String,
          authorization_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authorization token.', readOnly: true }),
          ),
          auto_capture: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Allow merchant to trigger auto capturing.' }),
          billing_address: Schema.optionalKey(AddressSchema),
          custom_payment_method_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
            }),
          ),
          customer: Schema.optionalKey(CustomerSchema),
          locale: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)).annotate({
              description:
                'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
              jsonSchemaExamples: ['en-GB'],
            }),
          ),
          merchant_data: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 6000, {
                expected: 'a string of at most 6000 characters',
              }),
            ).annotate({
              description:
                'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
              jsonSchemaExamples: [
                '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
              ],
            }),
          ),
          merchant_reference1: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: "Used for storing merchant's internal order number or other reference.",
              jsonSchemaExamples: ['ON4711'],
            }),
          ),
          merchant_reference2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
              jsonSchemaExamples: ['hdt53h-zdgg6-hdaff2'],
            }),
          ),
          merchant_urls: Schema.optionalKey(MerchantUrlsSchema),
          order_amount: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description:
                'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
              jsonSchemaExamples: [2500],
            }),
          order_lines: Schema.Array(OrderLineSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
            .annotate({
              description:
                'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
            }),
          order_tax_amount: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
                jsonSchemaExamples: [475],
              }),
          ),
          payment_method_categories: Schema.optionalKey(
            Schema.Array(PaymentMethodCategorySchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Available payment method categories', readOnly: true }),
          ),
          purchase_country: Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
            description:
              'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
            jsonSchemaExamples: ['GB'],
          }),
          purchase_currency: Schema.String.check(Schema.isPattern(/^[A-Za-z]{3,3}$/)).annotate({
            description:
              'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
            jsonSchemaExamples: ['GBP'],
          }),
          shipping_address: Schema.optionalKey(AddressSchema),
          status: Schema.optionalKey(
            Schema.Literals(['complete', 'incomplete']).annotate({
              description:
                "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
              jsonSchemaExamples: ['complete'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1Sessions: t.procedure
    .input(Schema.toStandardSchemaV1(SessionCreateSchema))
    .output(Schema.toStandardSchemaV1(MerchantSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsV1SessionsSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SessionReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsV1SessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.String,
          acquiring_channel: Schema.optionalKey(
            Schema.Literals(['ECOMMERCE', 'IN_STORE', 'TELESALES']).annotate({
              description:
                'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
              jsonSchemaExamples: ['ECOMMERCE'],
            }),
          ),
          attachment: Schema.optionalKey(AttachmentSchema),
          authorization_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authorization token.', readOnly: true }),
          ),
          billing_address: Schema.optionalKey(AddressSchema),
          client_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({
              description: 'Token to be passed to the JS client',
              jsonSchemaExamples: [
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw',
              ],
              readOnly: true,
            }),
          ),
          custom_payment_method_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
            }),
          ),
          customer: Schema.optionalKey(CustomerSchema),
          design: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
            }),
          ),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Session expiration date',
              jsonSchemaExamples: ['2038-01-19T03:14:07.000Z'],
              readOnly: true,
            }),
          ),
          intent: Schema.optionalKey(
            Schema.Literals(['buy', 'tokenize', 'buy_and_tokenize']).annotate({
              description:
                'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
              jsonSchemaExamples: ['buy'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)).annotate({
              description:
                'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
              jsonSchemaExamples: ['en-GB'],
            }),
          ),
          merchant_data: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 6000, {
                expected: 'a string of at most 6000 characters',
              }),
            ).annotate({
              description:
                'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
              jsonSchemaExamples: [
                '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
              ],
            }),
          ),
          merchant_reference1: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: "Used for storing merchant's internal order number or other reference.",
              jsonSchemaExamples: ['ON4711'],
            }),
          ),
          merchant_reference2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
              jsonSchemaExamples: ['hdt53h-zdgg6-hdaff2'],
            }),
          ),
          merchant_urls: Schema.optionalKey(MerchantUrlsSchema),
          options: Schema.optionalKey(OptionsSchema),
          order_amount: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
                jsonSchemaExamples: [2500],
              }),
          ),
          order_lines: Schema.optionalKey(
            Schema.Array(OrderLineSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
              .annotate({
                description:
                  'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
              }),
          ),
          order_tax_amount: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
                jsonSchemaExamples: [475],
              }),
          ),
          payment_method_categories: Schema.optionalKey(
            Schema.Array(PaymentMethodCategorySchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Available payment method categories', readOnly: true }),
          ),
          purchase_country: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
              description:
                'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
              jsonSchemaExamples: ['GB'],
            }),
          ),
          purchase_currency: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{3,3}$/)).annotate({
              description:
                'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
              jsonSchemaExamples: ['GBP'],
            }),
          ),
          shipping_address: Schema.optionalKey(AddressSchema),
          status: Schema.optionalKey(
            Schema.Literals(['complete', 'incomplete']).annotate({
              description:
                "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
              jsonSchemaExamples: ['complete'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
