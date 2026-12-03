import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'after?': type('string'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdAfter?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'createdAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'createdBefore?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'updatedAfter?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'updatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'updatedBefore?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
      type({
        paymentLinkId: type('string'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ paymentLinkId: type('string') })),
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
      type({
        paymentLinkId: type('string'),
        'acceptedPaymentMethods?': type(
          "'CREDIT_OR_DEBIT_CARD' | 'ACH' | 'SEPA' | 'BACS' | 'PADS' | 'AFFIRM' | 'KLARNA'",
        )
          .array()
          .describe(
            "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
          ),
        'additionalFormFields?': type(PaymentLinkFormFieldSchema)
          .array()
          .describe(
            'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
          ),
        'automatedSalesTaxEnabled?': type('boolean').describe(
          'A boolean indicating whether automated sales tax is enabled.',
        ),
        businessUnitId: type({}).describe(
          'An object representing the business unit ID associated with the payment link.',
        ),
        'collectFullBillingAddress?': type('boolean').describe(
          'A boolean indicating whether to collect the full billing address during checkout.',
        ),
        'collectShippingAddress?': type('boolean').describe(
          'A boolean indicating whether to collect the shipping address during checkout.',
        ),
        'createContractOnPurchase?': type('boolean').describe(
          'A boolean indicating whether a contract should be created upon purchase.',
        ),
        'currencyCode?': type('string').describe(
          'The currency code for the payment link, represented as a string.',
        ),
        dealConfigurations: type({}).describe('An object containing deal configuration settings.'),
        descriptionHtml: type({}).describe(
          'An object containing the HTML description of the payment link.',
        ),
        'discount?': DiscountRequestSchema,
        'discountCodeEnabled?': type('boolean').describe(
          'A boolean indicating whether discount codes are enabled for the payment link.',
        ),
        discountObjectId: type({}).describe(
          'An object representing the discount object ID associated with the payment link.',
        ),
        domainId: type({}).describe(
          'An object representing the domain ID associated with the payment link.',
        ),
        'enableDefaultCheckoutFees?': type('boolean').describe(
          'A boolean indicating whether default checkout fees are enabled.',
        ),
        expirationSettings: type({}).describe(
          'An object representing the expiration settings for the payment link.',
        ),
        'feeObjectIds?': type('string[]').describe(
          'An array of strings representing the IDs of fee objects associated with the payment link.',
        ),
        'fees?': type(FeeRequestSchema)
          .array()
          .describe(
            'An array of FeeRequest objects representing the fees associated with the payment link.',
          ),
        'includeEmailInSuccessRedirect?': type('boolean').describe(
          'A boolean indicating whether to include the email in the success redirect.',
        ),
        'isOneTimeUseEnabled?': type('boolean').describe(
          'A boolean indicating whether the payment link is enabled for one-time use.',
        ),
        'lineItemObjectIds?': type('string[]').describe(
          'An array of strings representing the IDs of line item objects associated with the payment link.',
        ),
        'lineItems?': type(
          type(
            type(LineItemCustomCreateRequestSchema).or(LineItemFromProductCreateRequestSchema),
          ).or(LineItemCloneCreateRequestSchema),
        )
          .array()
          .describe(
            'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
          ),
        'paymentLinkName?': type('string').describe(
          'The name of the payment link, represented as a string.',
        ),
        'state?': type("'OFF' | 'ON'").describe(
          "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
        ),
        'storePaymentMethodAtCheckout?': type('boolean').describe(
          'A boolean indicating whether the payment method should be stored at checkout.',
        ),
        successUrl: type({}).describe(
          'An object representing the success URL where the user is redirected after a successful transaction.',
        ),
        'taxObjectIds?': type('string[]').describe(
          'An array of strings representing the IDs of tax objects associated with the payment link.',
        ),
        'taxes?': type(TaxRequestSchema)
          .array()
          .describe(
            'An array of TaxRequest objects representing the taxes associated with the payment link.',
          ),
      }),
    )
    .output(PaymentLinkResponseSchema),
}
