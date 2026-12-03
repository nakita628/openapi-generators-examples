import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AmountSchema,
  ApplePaySessionRequestSchema,
  ApplePaySessionResponseSchema,
  ApplicationInfoSchema,
  BalanceCheckRequestSchema,
  BalanceCheckResponseSchema,
  CalculateTaxRequestSchema,
  CalculateTaxResponseSchema,
  CancelOrderRequestSchema,
  CancelOrderResponseSchema,
  CardDetailsRequestSchema,
  CardDetailsResponseSchema,
  CheckoutForwardRequestSchema,
  CheckoutForwardResponseSchema,
  CheckoutSessionPatchSessionResponseSchema,
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
  DonationCampaignsRequestSchema,
  DonationCampaignsResponseSchema,
  DonationPaymentRequestSchema,
  DonationPaymentResponseSchema,
  EnhancedSchemeDataSchema,
  LineItemSchema,
  ListStoredPaymentMethodsResponseSchema,
  PaymentAmountUpdateResponseSchema,
  PaymentCancelResponseSchema,
  PaymentCaptureResponseSchema,
  PaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
  PaymentLinkRequestSchema,
  PaymentLinkResponseSchema,
  PaymentMethodsRequestSchema,
  PaymentMethodsResponseSchema,
  PaymentRefundResponseSchema,
  PaymentRequestSchema,
  PaymentResponseSchema,
  PaymentReversalResponseSchema,
  PaypalUpdateOrderRequestSchema,
  PaypalUpdateOrderResponseSchema,
  PlatformChargebackLogicSchema,
  SessionAmountUpdateSchema,
  SessionResultResponseSchema,
  SplitSchema,
  StandalonePaymentCancelRequestSchema,
  StandalonePaymentCancelResponseSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
  SubMerchantInfoSchema,
  ThreeDSecureDataSchema,
  UtilityRequestSchema,
  UtilityResponseSchema,
  ValidateShopperIdRequestSchema,
  ValidateShopperIdResponseSchema,
  VerifyShopperTaxIdentificationRequestSchema,
  VerifyShopperTaxIdentificationResponseSchema,
} from './components'

export const contract = {
  postApplePaySessions: oc
    .route({
      method: 'POST',
      path: '/applePay/sessions',
      tags: ['Utility'],
      summary: 'Get an Apple Pay session',
      description:
        "You need to use this endpoint if you have an API-only integration with Apple Pay which uses Adyen's Apple Pay certificate.\n\nThe endpoint returns the Apple Pay session data which you need to complete the [Apple Pay session validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(ApplePaySessionRequestSchema)
    .output(ApplePaySessionResponseSchema),
  postCancels: oc
    .route({
      method: 'POST',
      path: '/cancels',
      tags: ['Modifications'],
      summary: 'Cancel an authorised payment',
      description:
        'Cancels the authorisation on a payment that has not yet been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures), and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**TECHNICAL_CANCEL** webhook](https://docs.adyen.com/online-payments/cancel#cancellation-webhook).\n\nIf you want to cancel a payment using the [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference), use the [`/payments/{paymentPspReference}/cancels`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/cancels) endpoint instead.\n\nIf you want to cancel a payment but are not sure whether it has been captured, use the [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/reversals) endpoint instead.\n\nFor more information, refer to [Cancel](https://docs.adyen.com/online-payments/cancel).',
      successStatus: 201,
      successDescription:
        'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
    })
    .input(StandalonePaymentCancelRequestSchema)
    .output(StandalonePaymentCancelResponseSchema),
  postCardDetails: oc
    .route({
      method: 'POST',
      path: '/cardDetails',
      tags: ['Payments'],
      summary: 'Get the brands and other details of a card',
      description:
        "Use this endpoint to get information about the card or network token that enables you to decide on the routing of the transaction and the eligibility of the card for the type of transaction.\n\nIf you include [your supported brands](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/cardDetails__reqParam_supportedBrands) in the request, the response also tells you if you support each [brand that was identified on the card](https://docs.adyen.com/api-explorer/Checkout/latest/post/cardDetails#responses-200-brands).\n\nIf you have an API-only integration and collect card data, use this endpoint to find out if the shopper's card is co-bad. For co-badged cards, you must let the shopper choose the brand to pay with  if you support both brands.\n\n## Server-side API libraries\nWe provide open-source [server-side API libraries](https://docs.adyen.com/development-resources/libraries/) in several languages: \n- PHP\n- Java\n- Node.js\n- .NET\n- Go\n- Python\n- Ruby\n- Apex (beta)\n\nSee our [integration examples](https://github.com/adyen-examples#%EF%B8%8F-official-integration-examples) for example uses of the libraries.\n\n## Developer resources\nBIN Lookup API is available through a Postman collection. Click the button below to create a fork, then set the environment variables at **Environments**&nbsp;>&nbsp;**Adyen&nbsp;APIs**. \n\n[![Run in Postman](https://run.pstmn.io/button.svg)](https://god.gw.postman.com/run-collection/25716737-677c7679-a695-4ebb-91da-68b4e7c9228a?action=collection%2Ffork&source=rip_markdown&collection-url=entityId%3D25716737-677c7679-a695-4ebb-91da-68b4e7c9228a%26entityType%3Dcollection%26workspaceId%3Da8d63f9f-cfc7-4810-90c5-9e0c60030d3e#?env%5BAdyen%20APIs%5D=W3sia2V5IjoiWC1BUEktS2V5IiwidmFsdWUiOiIiLCJlbmFibGVkIjp0cnVlLCJ0eXBlIjoic2VjcmV0In0seyJrZXkiOiJZT1VSX01FUkNIQU5UX0FDQ09VTlQiLCJ2YWx1ZSI6IiIsImVuYWJsZWQiOnRydWUsInR5cGUiOiJkZWZhdWx0In0seyJrZXkiOiJZT1VSX0NPTVBBTllfQUNDT1VOVCIsInZhbHVlIjoiIiwiZW5hYmxlZCI6dHJ1ZSwidHlwZSI6ImRlZmF1bHQifSx7ImtleSI6IllPVVJfQkFMQU5DRV9QTEFURk9STSIsInZhbHVlIjoiIiwiZW5hYmxlZCI6dHJ1ZSwidHlwZSI6ImRlZmF1bHQifV0=)\n\n\n",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CardDetailsRequestSchema)
    .output(CardDetailsResponseSchema),
  postDonationCampaigns: oc
    .route({
      method: 'POST',
      path: '/donationCampaigns',
      tags: ['Donations'],
      summary: 'Get a list of donation campaigns.',
      description:
        'Queries the available donation campaigns for a donation based on the donation context (like merchant account, currency, and locale). The response contains active donation campaigns.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DonationCampaignsRequestSchema)
    .output(DonationCampaignsResponseSchema),
  postDonations: oc
    .route({
      method: 'POST',
      path: '/donations',
      tags: ['Donations'],
      summary: 'Make a donation',
      description:
        'Takes in the donation token generated by the `/payments` request and uses it to make the donation.\n\nFor more information, see [Donations](https://docs.adyen.com/online-payments/donations).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DonationPaymentRequestSchema)
    .output(DonationPaymentResponseSchema),
  postForward: oc
    .route({
      method: 'POST',
      path: '/forward',
      tags: ['Recurring'],
      summary: 'Forward stored payment details',
      description:
        'Forwards the payment details you stored with Adyen to a third-party that you specify and returns the response from the third-party. Supports forwarding stored card details or [network tokens](https://docs.adyen.com/online-payments/network-tokenization). For more information, see [Forward stored payment details](https://docs.adyen.com/online-payments/tokenization/forward-payment-details).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CheckoutForwardRequestSchema)
    .output(CheckoutForwardResponseSchema),
  postOrders: oc
    .route({
      method: 'POST',
      path: '/orders',
      tags: ['Orders'],
      summary: 'Create an order',
      description:
        'Creates an order to be used for partial payments. Make a POST `/orders` call before making a `/payments` call when processing payments with different payment methods.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CreateOrderRequestSchema)
    .output(CreateOrderResponseSchema),
  postOrdersCancel: oc
    .route({
      method: 'POST',
      path: '/orders/cancel',
      tags: ['Orders'],
      summary: 'Cancel an order',
      description:
        'Cancels an order. Cancellation of an order results in an automatic rollback of all payments made in the order, either by canceling or refunding the payment, depending on the type of payment method.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CancelOrderRequestSchema)
    .output(CancelOrderResponseSchema),
  postOriginKeys: oc
    .route({
      method: 'POST',
      path: '/originKeys',
      tags: ['Utility'],
      summary: 'Create originKey values for domains',
      description:
        "This operation takes the origin domains and returns a JSON object containing the corresponding origin keys for the domains. \n> If you're still using origin key for your Web Drop-in or Components integration, we recommend [switching to client key](https://docs.adyen.com/development-resources/client-side-authentication/migrate-from-origin-key-to-client-key). This allows you to use a single key for all origins, add or remove origins without generating a new key, and detect the card type from the number entered in your payment form. ",
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(UtilityRequestSchema)
    .output(UtilityResponseSchema),
  postPaymentLinks: oc
    .route({
      method: 'POST',
      path: '/paymentLinks',
      tags: ['Payment links'],
      summary: 'Create a payment link',
      description:
        'Creates a payment link to a [Pay by Link](https://docs.adyen.com/unified-commerce/pay-by-link/) page where the shopper can pay. The list of payment methods presented to the shopper depends on the `currency` and `country` parameters sent in the request.\n\nFor more information, refer to [Pay by Link documentation](https://docs.adyen.com/online-payments/pay-by-link#create-payment-links-through-api).',
      successStatus: 201,
      successDescription: 'Created - the request has succeeded.',
    })
    .input(PaymentLinkRequestSchema)
    .output(PaymentLinkResponseSchema),
  getPaymentLinksLinkId: oc
    .route({
      method: 'GET',
      path: '/paymentLinks/{linkId}',
      tags: ['Payment links'],
      summary: 'Get a payment link',
      description: 'Retrieves the payment link details using the payment link `id`.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ linkId: v.string() }))
    .output(PaymentLinkResponseSchema),
  patchPaymentLinksLinkId: oc
    .route({
      method: 'PATCH',
      path: '/paymentLinks/{linkId}',
      tags: ['Payment links'],
      summary: 'Update the status of a payment link',
      description:
        'Updates the status of a payment link. Use this endpoint to [force the expiry of a payment link](https://docs.adyen.com/online-payments/pay-by-link#update-payment-link-status).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        linkId: v.string(),
        status: v.pipe(
          v.literal('expired'),
          v.description('Status of the payment link. Possible values:\n* **expired**'),
        ),
      }),
    )
    .output(PaymentLinkResponseSchema),
  postPaymentMethods: oc
    .route({
      method: 'POST',
      path: '/paymentMethods',
      tags: ['Payments'],
      summary: 'Get a list of available payment methods',
      description:
        'Retrieves the list of available payment methods for the transaction, based on the transaction information like amount, country, and currency.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentMethodsRequestSchema)
    .output(PaymentMethodsResponseSchema),
  postPaymentMethodsBalance: oc
    .route({
      method: 'POST',
      path: '/paymentMethods/balance',
      tags: ['Orders'],
      summary: 'Get the balance of a gift card',
      description:
        "Retrieves the balance remaining on a shopper's gift card. To check a gift card's balance, make a POST `/paymentMethods/balance` call and include the gift card's details inside a `paymentMethod` object.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(BalanceCheckRequestSchema)
    .output(BalanceCheckResponseSchema),
  postPayments: oc
    .route({
      method: 'POST',
      path: '/payments',
      tags: ['Payments'],
      summary: 'Start a transaction',
      description:
        'Sends payment parameters (like amount, country, and currency) together with other required input details collected from the shopper. To know more about required parameters for specific payment methods, refer to our [payment method guides](https://docs.adyen.com/payment-methods). \nThe response depends on the [payment flow](https://docs.adyen.com/payment-methods#payment-flow):\n* For a direct flow, the response includes a `pspReference` and a `resultCode` with the payment result, for example **Authorised** or **Refused**. \n* For a redirect or additional action, the response contains an `action` object. ',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentRequestSchema)
    .output(PaymentResponseSchema),
  postPaymentsDetails: oc
    .route({
      method: 'POST',
      path: '/payments/details',
      tags: ['Payments'],
      summary: 'Submit details for a payment',
      description:
        'Submits details for a payment created using `/payments`. This step is only needed when no final state has been reached on the `/payments` request, for example when the shopper was redirected to another page to complete the payment.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentDetailsRequestSchema)
    .output(PaymentDetailsResponseSchema),
  postPaymentsPaymentPspReferenceAmountUpdates: oc
    .route({
      method: 'POST',
      path: '/payments/{paymentPspReference}/amountUpdates',
      tags: ['Modifications'],
      summary: 'Update an authorised amount',
      description:
        'Increases or decreases the authorised payment amount and returns a unique reference for this request. You get the outcome of the request asynchronously, in an [**AUTHORISATION_ADJUSTMENT** webhook](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes).\n\nYou can only update authorised amounts that have not yet been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures).\n\nThe amount you specify in the request is the updated amount, which is larger or smaller than the initial authorised amount.\n\nFor more information, refer to [Authorisation adjustment](https://docs.adyen.com/online-payments/adjust-authorisation#use-cases).',
      successStatus: 201,
      successDescription:
        'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
    })
    .input(
      v.object({
        paymentPspReference: v.string(),
        adjustAuthType: v.optional(
          v.pipe(
            v.picklist(['cardholderInitiatedTransaction', 'merchantInitiatedTransaction']),
            v.description(
              'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
            ),
          ),
        ),
        adjustAuthorisationData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
            ),
          ),
        ),
        amount: AmountSchema,
        applicationInfo: v.optional(ApplicationInfoSchema),
        industryUsage: v.optional(
          v.pipe(
            v.picklist(['delayedCharge', 'installment', 'noShow']),
            v.description(
              'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
            ),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(LineItemSchema),
            v.description(
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            ),
          ),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        mpiData: v.optional(ThreeDSecureDataSchema),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference for the amount update request. Maximum length: 80 characters.',
            ),
          ),
        ),
        splits: v.optional(
          v.pipe(
            v.array(SplitSchema),
            v.description(
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
            ),
          ),
        ),
      }),
    )
    .output(PaymentAmountUpdateResponseSchema),
  postPaymentsPaymentPspReferenceCancels: oc
    .route({
      method: 'POST',
      path: '/payments/{paymentPspReference}/cancels',
      tags: ['Modifications'],
      summary: 'Cancel an authorised payment',
      description:
        "Cancels the authorisation on a payment that has not yet been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures), and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**CANCELLATION** webhook](https://docs.adyen.com/online-payments/cancel#cancellation-webhook).\n\nIf you want to cancel a payment but don't have the [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference), use the [`/cancels`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/cancels) endpoint instead.\n\nIf you want to cancel a payment but are not sure whether it has been captured, use the [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/reversals) endpoint instead.\n\nFor more information, refer to [Cancel](https://docs.adyen.com/online-payments/cancel).",
      successStatus: 201,
      successDescription:
        'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
    })
    .input(
      v.object({
        paymentPspReference: v.string(),
        applicationInfo: v.optional(ApplicationInfoSchema),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('Your reference for the cancel request. Maximum length: 80 characters.'),
          ),
        ),
      }),
    )
    .output(PaymentCancelResponseSchema),
  postPaymentsPaymentPspReferenceCaptures: oc
    .route({
      method: 'POST',
      path: '/payments/{paymentPspReference}/captures',
      tags: ['Modifications'],
      summary: 'Capture an authorised payment',
      description:
        " Captures an authorised payment and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**CAPTURE** webhook](https://docs.adyen.com/online-payments/capture#capture-notification).\n\nYou can capture either the full authorised amount or a part of the authorised amount. By default, any unclaimed amount after a partial capture gets cancelled. This does not apply if you enabled multiple partial captures on your account and the payment method supports multiple partial captures. \n\n[Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture) is the default setting for most payment methods. In these cases, you don't need to make capture requests. However, making capture requests for payments that are captured automatically does not result in double charges.\n\nFor more information, refer to [Capture](https://docs.adyen.com/online-payments/capture).",
      successStatus: 201,
      successDescription:
        'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
    })
    .input(
      v.object({
        paymentPspReference: v.string(),
        amount: AmountSchema,
        applicationInfo: v.optional(ApplicationInfoSchema),
        enhancedSchemeData: v.optional(EnhancedSchemeDataSchema),
        lineItems: v.optional(
          v.pipe(
            v.array(LineItemSchema),
            v.description(
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            ),
          ),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        platformChargebackLogic: v.optional(PlatformChargebackLogicSchema),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('Your reference for the capture request. Maximum length: 80 characters.'),
          ),
        ),
        splits: v.optional(
          v.pipe(
            v.array(SplitSchema),
            v.description(
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
            ),
          ),
        ),
        subMerchants: v.optional(
          v.pipe(v.array(SubMerchantInfoSchema), v.description('A List of sub-merchants.')),
        ),
      }),
    )
    .output(PaymentCaptureResponseSchema),
  postPaymentsPaymentPspReferenceRefunds: oc
    .route({
      method: 'POST',
      path: '/payments/{paymentPspReference}/refunds',
      tags: ['Modifications'],
      summary: 'Refund a captured payment',
      description:
        "Refunds a payment that has been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures), and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**REFUND** webhook](https://docs.adyen.com/online-payments/refund#refund-webhook).\n\nYou can refund either the full captured amount or a part of the captured amount. You can also perform multiple partial refunds, as long as their sum doesn't exceed the captured amount.\n\n> Some payment methods do not support partial refunds. To learn if a payment method supports partial refunds, refer to the payment method page such as [cards](https://docs.adyen.com/payment-methods/cards#supported-cards), [iDEAL](https://docs.adyen.com/payment-methods/ideal), or [Klarna](https://docs.adyen.com/payment-methods/klarna). \n\nIf you want to refund a payment but are not sure whether it has been captured, use the [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/reversals) endpoint instead.\n\nFor more information, refer to [Refund](https://docs.adyen.com/online-payments/refund).",
      successStatus: 201,
      successDescription:
        'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
    })
    .input(
      v.object({
        paymentPspReference: v.string(),
        amount: AmountSchema,
        applicationInfo: v.optional(ApplicationInfoSchema),
        capturePspReference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
            ),
          ),
        ),
        enhancedSchemeData: v.optional(EnhancedSchemeDataSchema),
        lineItems: v.optional(
          v.pipe(
            v.array(LineItemSchema),
            v.description(
              'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            ),
          ),
        ),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        merchantRefundReason: v.optional(
          v.pipe(
            v.nullable(v.picklist(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER'])),
            v.description(
              'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('Your reference for the refund request. Maximum length: 80 characters.'),
          ),
        ),
        splits: v.optional(
          v.pipe(
            v.array(SplitSchema),
            v.description(
              'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
            ),
          ),
        ),
        store: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
            ),
          ),
        ),
      }),
    )
    .output(PaymentRefundResponseSchema),
  postPaymentsPaymentPspReferenceReversals: oc
    .route({
      method: 'POST',
      path: '/payments/{paymentPspReference}/reversals',
      tags: ['Modifications'],
      summary: 'Refund or cancel a payment',
      description:
        '[Refunds](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/refunds) a payment if it has already been captured, and [cancels](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/cancels) a payment if it has not yet been captured. Returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**CANCEL_OR_REFUND** webhook](https://docs.adyen.com/online-payments/reversal/#cancel-or-refund-webhook).\n\nThe reversed amount is always the full payment amount.\n> Do not use this request for payments that involve multiple partial captures.\n\nFor more information, refer to [Reversal](https://docs.adyen.com/online-payments/reversal).',
      successStatus: 201,
      successDescription:
        'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
    })
    .input(
      v.object({
        paymentPspReference: v.string(),
        applicationInfo: v.optional(ApplicationInfoSchema),
        merchantAccount: v.pipe(
          v.string(),
          v.description('The merchant account that is used to process the payment.'),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference for the reversal request. Maximum length: 80 characters.',
            ),
          ),
        ),
      }),
    )
    .output(PaymentReversalResponseSchema),
  postPaypalUpdateOrder: oc
    .route({
      method: 'POST',
      path: '/paypal/updateOrder',
      tags: ['Utility'],
      summary: 'Updates the order for PayPal Express Checkout',
      description:
        'Updates the order for PayPal Express Checkout. This can be used to update the PayPal lightbox with an updated amount and delivery methods based on the delivery address.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaypalUpdateOrderRequestSchema)
    .output(PaypalUpdateOrderResponseSchema),
  postSessions: oc
    .route({
      method: 'POST',
      path: '/sessions',
      tags: ['Payments'],
      summary: 'Create a payment session',
      description:
        'Creates a payment session for [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Drop-in), [Components](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Components), and [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Hosted+Checkout) integrations.\n\nThe response contains encrypted payment session data. The front end then uses the session data to make any required server-side calls for the payment flow.\n\nYou get the payment outcome asynchronously, in an [AUTHORISATION](https://docs.adyen.com/api-explorer/#/Webhooks/latest/post/AUTHORISATION) webhook.',
      successStatus: 201,
      successDescription:
        'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
    })
    .input(CreateCheckoutSessionRequestSchema)
    .output(CreateCheckoutSessionResponseSchema),
  getSessionsSessionId: oc
    .route({
      method: 'GET',
      path: '/sessions/{sessionId}',
      tags: ['Payments'],
      summary: 'Get the result of a payment session',
      description:
        'Returns the status of the payment session with the `sessionId` and `sessionResult` specified in the path.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ sessionId: v.string(), sessionResult: v.string() }))
    .output(SessionResultResponseSchema),
  patchSessionsSessionId: oc
    .route({
      method: 'PATCH',
      path: '/sessions/{sessionId}',
      tags: ['Payments'],
      summary: 'Update a payment session',
      description:
        "Updates an existing payment session with the `sessionId` specified in the path.\n\nYou can update the session's `amount` and `payable` fields. The session can only be updated if it is not yet payable.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        sessionId: v.string(),
        amount: SessionAmountUpdateSchema,
        payable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n',
            ),
          ),
        ),
        sessionData: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The encoded payment session data from the `beforeSubmit` callback from [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Drop-in#update-the-session-amount) or [the Component](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Components#update-the-session-amount).',
          ),
        ),
      }),
    )
    .output(CheckoutSessionPatchSessionResponseSchema),
  getStoredPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/storedPaymentMethods',
      tags: ['Recurring'],
      summary: 'Get tokens for stored payment details',
      description:
        "Lists the tokens for stored payment details for the shopper identified in the path, if there are any available. The token ID can be used with payment requests for the shopper's payment. A summary of the stored details is included.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        shopperReference: v.optional(v.string()),
        merchantAccount: v.optional(v.string()),
      }),
    )
    .output(ListStoredPaymentMethodsResponseSchema),
  postStoredPaymentMethods: oc
    .route({
      method: 'POST',
      path: '/storedPaymentMethods',
      tags: ['Recurring'],
      summary: 'Create a token to store payment details',
      description:
        "Creates a token to store the shopper's payment details. This token can be used for the shopper's future payments.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
      successStatus: 201,
      successDescription:
        'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
    })
    .input(StoredPaymentMethodRequestSchema)
    .output(StoredPaymentMethodResourceSchema),
  deleteStoredPaymentMethodsStoredPaymentMethodId: oc
    .route({
      method: 'DELETE',
      path: '/storedPaymentMethods/{storedPaymentMethodId}',
      tags: ['Recurring'],
      summary: 'Delete a token for stored payment details',
      description:
        'Deletes the token identified in the path. The token can no longer be used with payment requests.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(
      v.object({
        storedPaymentMethodId: v.string(),
        shopperReference: v.string(),
        merchantAccount: v.string(),
      }),
    ),
  postCalculateTax: oc
    .route({
      method: 'POST',
      path: '/calculateTax',
      tags: ['Utility'],
      summary: 'Calculate the tax for a transaction.',
      description:
        'Calculates the applicable tax, for example the India Liberalised Remittance Scheme Tax Collected at Source, based on the taxable amount and the tax calculation context. The response returns the canonical calculation and an opaque token that you submit in /payments. Use taxCalculation.totalAmount as the amount in /payments.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CalculateTaxRequestSchema)
    .output(CalculateTaxResponseSchema),
  postValidateShopperId: oc
    .route({
      method: 'POST',
      path: '/validateShopperId',
      tags: ['Utility'],
      summary: 'Validates shopper Id',
      description: 'Validates the shopperId.\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(ValidateShopperIdRequestSchema)
    .output(ValidateShopperIdResponseSchema),
  postVerifyShopperTaxIdentification: oc
    .route({
      method: 'POST',
      path: '/verifyShopperTaxIdentification',
      tags: ['Utility'],
      summary: "Verify the shopper's tax identification.",
      description:
        "In some countries, collecting and verifying tax information is required for regulatory compliance. Submit the shopper's tax identification for verification; when the verification succeeds, the response returns an opaque token that you submit in /payments.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(VerifyShopperTaxIdentificationRequestSchema)
    .output(VerifyShopperTaxIdentificationResponseSchema),
}
