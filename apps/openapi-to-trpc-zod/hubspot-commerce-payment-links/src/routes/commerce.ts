import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(20)
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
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
      z.object({
        paymentLinkId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(z.object({ paymentLinkId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(
      z.object({
        paymentLinkId: z.string().meta({ examples: [null] }),
        acceptedPaymentMethods: z
          .array(
            z
              .enum(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA'])
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
            examples: [null],
          })
          .exactOptional(),
        additionalFormFields: z
          .array(PaymentLinkFormFieldSchema)
          .meta({
            description:
              'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
            examples: [null],
          })
          .exactOptional(),
        automatedSalesTaxEnabled: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether automated sales tax is enabled.',
            examples: [null],
          })
          .exactOptional(),
        businessUnitId: z
          .object({})
          .meta({
            description:
              'An object representing the business unit ID associated with the payment link.',
            examples: [null],
          }),
        collectFullBillingAddress: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether to collect the full billing address during checkout.',
            examples: [null],
          })
          .exactOptional(),
        collectShippingAddress: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether to collect the shipping address during checkout.',
            examples: [null],
          })
          .exactOptional(),
        createContractOnPurchase: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether a contract should be created upon purchase.',
            examples: [null],
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description: 'The currency code for the payment link, represented as a string.',
            examples: [null],
          })
          .exactOptional(),
        dealConfigurations: z
          .object({})
          .meta({
            description: 'An object containing deal configuration settings.',
            examples: [null],
          }),
        descriptionHtml: z
          .object({})
          .meta({
            description: 'An object containing the HTML description of the payment link.',
            examples: [null],
          }),
        discount: DiscountRequestSchema.exactOptional(),
        discountCodeEnabled: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether discount codes are enabled for the payment link.',
            examples: [null],
          })
          .exactOptional(),
        discountObjectId: z
          .object({})
          .meta({
            description:
              'An object representing the discount object ID associated with the payment link.',
            examples: [null],
          }),
        domainId: z
          .object({})
          .meta({
            description: 'An object representing the domain ID associated with the payment link.',
            examples: [null],
          }),
        enableDefaultCheckoutFees: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether default checkout fees are enabled.',
            examples: [null],
          })
          .exactOptional(),
        expirationSettings: z
          .object({})
          .meta({
            description: 'An object representing the expiration settings for the payment link.',
            examples: [null],
          }),
        feeObjectIds: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the IDs of fee objects associated with the payment link.',
            examples: [null],
          })
          .exactOptional(),
        fees: z
          .array(FeeRequestSchema)
          .meta({
            description:
              'An array of FeeRequest objects representing the fees associated with the payment link.',
            examples: [null],
          })
          .exactOptional(),
        includeEmailInSuccessRedirect: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether to include the email in the success redirect.',
            examples: [null],
          })
          .exactOptional(),
        isOneTimeUseEnabled: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether the payment link is enabled for one-time use.',
            examples: [null],
          })
          .exactOptional(),
        lineItemObjectIds: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the IDs of line item objects associated with the payment link.',
            examples: [null],
          })
          .exactOptional(),
        lineItems: z
          .array(
            z
              .xor([
                LineItemCustomCreateRequestSchema,
                LineItemFromProductCreateRequestSchema,
                LineItemCloneCreateRequestSchema,
              ])
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
            examples: [null],
          })
          .exactOptional(),
        paymentLinkName: z
          .string()
          .meta({
            description: 'The name of the payment link, represented as a string.',
            examples: [null],
          })
          .exactOptional(),
        state: z
          .enum(['OFF', 'ON'])
          .meta({
            description:
              "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
            examples: [null],
          })
          .exactOptional(),
        storePaymentMethodAtCheckout: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether the payment method should be stored at checkout.',
            examples: [null],
          })
          .exactOptional(),
        successUrl: z
          .object({})
          .meta({
            description:
              'An object representing the success URL where the user is redirected after a successful transaction.',
            examples: [null],
          }),
        taxObjectIds: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the IDs of tax objects associated with the payment link.',
            examples: [null],
          })
          .exactOptional(),
        taxes: z
          .array(TaxRequestSchema)
          .meta({
            description:
              'An array of TaxRequest objects representing the taxes associated with the payment link.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
