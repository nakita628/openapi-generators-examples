import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponsePaymentLinkResponseForwardPagingSchema,
  DealConfigurationsSchema,
  DiscountRequestSchema,
  ExpirationSettingsSchema,
  FeeRequestSchema,
  LineItemCloneCreateRequestSchema,
  LineItemCustomCreateRequestSchema,
  LineItemFromProductCreateRequestSchema,
  PaymentLinkCreateRequestSchema,
  PaymentLinkFormFieldSchema,
  PaymentLinkResponseSchema,
  TaxRequestSchema,
} from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePaymentLinks202609PaymentLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          createdAfter: Schema.optionalKey(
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
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          createdAt: Schema.optionalKey(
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
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          createdBefore: Schema.optionalKey(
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
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [null] }),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          updatedAfter: Schema.optionalKey(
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
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          updatedAt: Schema.optionalKey(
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
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          updatedBefore: Schema.optionalKey(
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
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePaymentLinkResponseForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePaymentLinks202609PaymentLinks: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentLinkCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentLinkId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentLinkId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentLinkId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          acceptedPaymentMethods: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'CREDIT_OR_DEBIT_CARD',
                'ACH',
                'SEPA',
                'BACS',
                'PADS',
                'AFFIRM',
                'KLARNA',
              ]).annotate({ jsonSchemaExamples: [null] }),
            ).annotate({
              description:
                "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
              jsonSchemaExamples: [null],
            }),
          ),
          additionalFormFields: Schema.optionalKey(
            Schema.Array(PaymentLinkFormFieldSchema).annotate({
              description:
                'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          automatedSalesTaxEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean indicating whether automated sales tax is enabled.',
              jsonSchemaExamples: [null],
            }),
          ),
          businessUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An object representing the business unit ID associated with the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          collectFullBillingAddress: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether to collect the full billing address during checkout.',
              jsonSchemaExamples: [null],
            }),
          ),
          collectShippingAddress: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether to collect the shipping address during checkout.',
              jsonSchemaExamples: [null],
            }),
          ),
          createContractOnPurchase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether a contract should be created upon purchase.',
              jsonSchemaExamples: [null],
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency code for the payment link, represented as a string.',
              jsonSchemaExamples: [null],
            }),
          ),
          dealConfigurations: DealConfigurationsSchema,
          descriptionHtml: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An object containing the HTML description of the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          discount: Schema.optionalKey(DiscountRequestSchema),
          discountCodeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether discount codes are enabled for the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          discountObjectId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An object representing the discount object ID associated with the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          domainId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An object representing the domain ID associated with the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          enableDefaultCheckoutFees: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean indicating whether default checkout fees are enabled.',
              jsonSchemaExamples: [null],
            }),
          ),
          expirationSettings: ExpirationSettingsSchema,
          feeObjectIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of strings representing the IDs of fee objects associated with the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          fees: Schema.optionalKey(
            Schema.Array(FeeRequestSchema).annotate({
              description:
                'An array of FeeRequest objects representing the fees associated with the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          includeEmailInSuccessRedirect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether to include the email in the success redirect.',
              jsonSchemaExamples: [null],
            }),
          ),
          isOneTimeUseEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the payment link is enabled for one-time use.',
              jsonSchemaExamples: [null],
            }),
          ),
          lineItemObjectIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of strings representing the IDs of line item objects associated with the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                LineItemCustomCreateRequestSchema,
                LineItemFromProductCreateRequestSchema,
                LineItemCloneCreateRequestSchema,
              ]).annotate({ jsonSchemaExamples: [null] }),
            ).annotate({
              description:
                'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
              jsonSchemaExamples: [null],
            }),
          ),
          paymentLinkName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the payment link, represented as a string.',
              jsonSchemaExamples: [null],
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['OFF', 'ON']).annotate({
              description:
                "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
              jsonSchemaExamples: [null],
            }),
          ),
          storePaymentMethodAtCheckout: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the payment method should be stored at checkout.',
              jsonSchemaExamples: [null],
            }),
          ),
          successUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An object representing the success URL where the user is redirected after a successful transaction.',
              jsonSchemaExamples: [null],
            }),
          ),
          taxObjectIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of strings representing the IDs of tax objects associated with the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
          taxes: Schema.optionalKey(
            Schema.Array(TaxRequestSchema).annotate({
              description:
                'An array of TaxRequest objects representing the taxes associated with the payment link.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
