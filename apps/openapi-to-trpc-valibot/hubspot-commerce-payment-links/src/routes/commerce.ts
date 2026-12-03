import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionResponsePaymentLinkResponseForwardPagingSchema,
  DiscountRequestSchema,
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
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        createdAfter: v.optional(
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
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdAt: v.optional(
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
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdBefore: v.optional(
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
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            20,
          ),
          v.metadata({ examples: [null] }),
        ),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        updatedAfter: v.optional(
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
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAt: v.optional(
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
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedBefore: v.optional(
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
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponsePaymentLinkResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePaymentLinks202609PaymentLinks: t.procedure
    .input(PaymentLinkCreateRequestSchema)
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(
      v.object({
        paymentLinkId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(v.object({ paymentLinkId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(
      v.object({
        paymentLinkId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        acceptedPaymentMethods: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'CREDIT_OR_DEBIT_CARD',
                  'ACH',
                  'SEPA',
                  'BACS',
                  'PADS',
                  'AFFIRM',
                  'KLARNA',
                ]),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.description(
              "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        additionalFormFields: v.optional(
          v.pipe(
            v.array(PaymentLinkFormFieldSchema),
            v.description(
              'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        automatedSalesTaxEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean indicating whether automated sales tax is enabled.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        businessUnitId: v.pipe(
          v.partial(v.object({})),
          v.description(
            'An object representing the business unit ID associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
        collectFullBillingAddress: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether to collect the full billing address during checkout.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        collectShippingAddress: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether to collect the shipping address during checkout.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createContractOnPurchase: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether a contract should be created upon purchase.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency code for the payment link, represented as a string.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        dealConfigurations: v.pipe(
          v.partial(v.object({})),
          v.description('An object containing deal configuration settings.'),
          v.metadata({ examples: [null] }),
        ),
        descriptionHtml: v.pipe(
          v.partial(v.object({})),
          v.description('An object containing the HTML description of the payment link.'),
          v.metadata({ examples: [null] }),
        ),
        discount: v.optional(DiscountRequestSchema),
        discountCodeEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether discount codes are enabled for the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        discountObjectId: v.pipe(
          v.partial(v.object({})),
          v.description(
            'An object representing the discount object ID associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
        domainId: v.pipe(
          v.partial(v.object({})),
          v.description('An object representing the domain ID associated with the payment link.'),
          v.metadata({ examples: [null] }),
        ),
        enableDefaultCheckoutFees: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean indicating whether default checkout fees are enabled.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        expirationSettings: v.pipe(
          v.partial(v.object({})),
          v.description('An object representing the expiration settings for the payment link.'),
          v.metadata({ examples: [null] }),
        ),
        feeObjectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of strings representing the IDs of fee objects associated with the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        fees: v.optional(
          v.pipe(
            v.array(FeeRequestSchema),
            v.description(
              'An array of FeeRequest objects representing the fees associated with the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        includeEmailInSuccessRedirect: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether to include the email in the success redirect.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        isOneTimeUseEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the payment link is enabled for one-time use.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        lineItemObjectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of strings representing the IDs of line item objects associated with the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  LineItemCustomCreateRequestSchema,
                  LineItemFromProductCreateRequestSchema,
                  LineItemCloneCreateRequestSchema,
                ]),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.description(
              'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        paymentLinkName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the payment link, represented as a string.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['OFF', 'ON']),
            v.description(
              "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        storePaymentMethodAtCheckout: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the payment method should be stored at checkout.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        successUrl: v.pipe(
          v.partial(v.object({})),
          v.description(
            'An object representing the success URL where the user is redirected after a successful transaction.',
          ),
          v.metadata({ examples: [null] }),
        ),
        taxObjectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of strings representing the IDs of tax objects associated with the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        taxes: v.optional(
          v.pipe(
            v.array(TaxRequestSchema),
            v.description(
              'An array of TaxRequest objects representing the taxes associated with the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
