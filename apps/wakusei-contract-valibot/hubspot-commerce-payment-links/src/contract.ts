import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  examples: [null],
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ examples: [null], default: 20 }),
          ),
        ),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        updatedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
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
      v.object({
        paymentLinkId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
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
    .input(v.object({ paymentLinkId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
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
        businessUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An object representing the business unit ID associated with the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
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
        dealConfigurations: DealConfigurationsSchema,
        descriptionHtml: v.optional(
          v.pipe(
            v.string(),
            v.description('An object containing the HTML description of the payment link.'),
            v.metadata({ examples: [null] }),
          ),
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
        discountObjectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An object representing the discount object ID associated with the payment link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        domainId: v.optional(
          v.pipe(
            v.string(),
            v.description('An object representing the domain ID associated with the payment link.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        enableDefaultCheckoutFees: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean indicating whether default checkout fees are enabled.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        expirationSettings: ExpirationSettingsSchema,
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
        successUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An object representing the success URL where the user is redirected after a successful transaction.',
            ),
            v.metadata({ examples: [null] }),
          ),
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
    .output(PaymentLinkResponseSchema),
}
