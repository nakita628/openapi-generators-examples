import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AmountSchema,
  ApplicationInfoSchema,
  EnhancedSchemeDataSchema,
  LineItemSchema,
  PaymentAmountUpdateResponseSchema,
  PaymentCancelResponseSchema,
  PaymentCaptureResponseSchema,
  PaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
  PaymentRefundResponseSchema,
  PaymentRequestSchema,
  PaymentResponseSchema,
  PaymentReversalResponseSchema,
  PlatformChargebackLogicSchema,
  SplitSchema,
  SubMerchantInfoSchema,
  ThreeDSecureDataSchema,
} from '../components'

export const postPayments = os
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
  .output(PaymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsDetails = os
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
  .output(PaymentDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsPaymentPspReferenceAmountUpdates = os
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
  .output(PaymentAmountUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsPaymentPspReferenceCancels = os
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
  .output(PaymentCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsPaymentPspReferenceCaptures = os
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
  .output(PaymentCaptureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsPaymentPspReferenceRefunds = os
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
  .output(PaymentRefundResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsPaymentPspReferenceReversals = os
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
          v.description('Your reference for the reversal request. Maximum length: 80 characters.'),
        ),
      ),
    }),
  )
  .output(PaymentReversalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
