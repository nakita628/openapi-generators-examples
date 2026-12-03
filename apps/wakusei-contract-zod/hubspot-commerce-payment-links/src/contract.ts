import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getCommercePaymentLinks202609PaymentLinks: oc
    .route({
      method: 'GET',
      path: '/commerce/payment-links/2026-09/payment-links',
      tags: ['Basic'],
      summary: 'Retrieve all payment links',
      description:
        'Retrieve a list of payment links from your HubSpot account. This endpoint allows you to filter and sort payment links based on various criteria such as creation and update timestamps. It supports pagination and can include archived payment links if specified.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePaymentLinkResponseForwardPagingSchema),
  postCommercePaymentLinks202609PaymentLinks: oc
    .route({
      method: 'POST',
      path: '/commerce/payment-links/2026-09/payment-links',
      tags: ['Basic'],
      summary: 'Create a payment link',
      description:
        'Create a new payment link in your HubSpot account. This endpoint allows you to specify various attributes for the payment link, such as accepted payment methods, currency, and additional form fields. The payment link can be configured for one-time use and can also collect shipping and billing addresses. This operation requires a valid JSON request body. Some defaults will be applied if no value provided.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(PaymentLinkCreateRequestSchema)
    .output(PaymentLinkResponseSchema),
  getCommercePaymentLinks202609PaymentLinksPaymentLinkId: oc
    .route({
      method: 'GET',
      path: '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
      tags: ['Basic'],
      summary: 'Retrieve payment link',
      description:
        'Retrieve details of a specific payment link using its unique identifier. This endpoint allows you to access information about the payment link, including its status and configuration. It is useful for checking the current settings or status of a payment link in your HubSpot account.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        paymentLinkId: z.string().meta({ examples: [null] }),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PaymentLinkResponseSchema),
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkId: oc
    .route({
      method: 'DELETE',
      path: '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
      tags: ['Basic'],
      summary: 'Delete a payment link',
      description:
        'Delete a specific payment link in your HubSpot account. This operation is irreversible and will remove the payment link identified by the provided ID. Use this endpoint to manage and clean up payment links that are no longer needed.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ paymentLinkId: z.string().meta({ examples: [null] }) })),
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkId: oc
    .route({
      method: 'PATCH',
      path: '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
      tags: ['Basic'],
      summary: 'Update a payment link',
      description: 'Update a payment link by ID.',
      successDescription: 'successful operation',
    })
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
    .output(PaymentLinkResponseSchema),
}
