import { oc } from '@orpc/contract'
import {
  AdjustAuthorisationRequestSchema,
  AuthenticationResultRequestSchema,
  AuthenticationResultResponseSchema,
  CancelOrRefundRequestSchema,
  CancelRequestSchema,
  CaptureRequestSchema,
  DonationRequestSchema,
  ModificationResultSchema,
  PaymentRequest3dSchema,
  PaymentRequest3ds2Schema,
  PaymentRequestSchema,
  PaymentResultSchema,
  RefundRequestSchema,
  TechnicalCancelRequestSchema,
  ThreeDS2ResultRequestSchema,
  ThreeDS2ResultResponseSchema,
  VoidPendingRefundRequestSchema,
} from './components'

export const contract = {
  postAdjustAuthorisation: oc
    .route({
      method: 'POST',
      path: '/adjustAuthorisation',
      tags: ['Modifications'],
      summary: 'Change the authorised amount',
      description:
        'Allows you to increase or decrease the authorised amount after the initial authorisation has taken place. This functionality enables for example tipping, improving the chances your authorisation will be valid, or charging the shopper when they have already left the merchant premises.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/amountUpdates`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/amountUpdates) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n>The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(AdjustAuthorisationRequestSchema)
    .output(ModificationResultSchema),
  postAuthorise: oc
    .route({
      method: 'POST',
      path: '/authorise',
      tags: ['Payments'],
      summary: 'Create an authorisation',
      description:
        "Creates a payment with a unique reference (`pspReference`) and attempts to obtain an authorisation hold. For cards, this amount can be captured or cancelled later. Non-card payment methods typically don't support this and will automatically capture as part of the authorisation.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n>The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentRequestSchema)
    .output(PaymentResultSchema),
  postAuthorise3d: oc
    .route({
      method: 'POST',
      path: '/authorise3d',
      tags: ['Payments'],
      summary: 'Complete a 3DS authorisation',
      description:
        'For an authenticated 3D Secure session, completes the payment authorisation. This endpoint must receive the `md` and `paResponse` parameters that you get from the card issuer after a shopper pays via 3D Secure.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/details`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/details) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentRequest3dSchema)
    .output(PaymentResultSchema),
  postAuthorise3ds2: oc
    .route({
      method: 'POST',
      path: '/authorise3ds2',
      tags: ['Payments'],
      summary: 'Complete a 3DS2 authorisation',
      description:
        'For an authenticated 3D Secure 2 session, completes the payment authorisation. This endpoint must receive the `threeDS2Token` and `threeDS2Result` parameters.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/details`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/details) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n>The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentRequest3ds2Schema)
    .output(PaymentResultSchema),
  postCancel: oc
    .route({
      method: 'POST',
      path: '/cancel',
      tags: ['Modifications'],
      summary: 'Cancel an authorisation',
      description:
        'Cancels the authorisation hold on a payment, returning a unique reference for this request. You can cancel payments after authorisation only for payment methods that support distinct authorisations and captures.\n\nFor more information, refer to [Cancel](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/cancel).\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/cancels`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/cancels) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CancelRequestSchema)
    .output(ModificationResultSchema),
  postCancelOrRefund: oc
    .route({
      method: 'POST',
      path: '/cancelOrRefund',
      tags: ['Modifications'],
      summary: 'Cancel or refund a payment',
      description:
        'Cancels a payment if it has not been captured yet, or refunds it if it has already been captured. This is useful when it is not certain if the payment has been captured or not (for example, when using auto-capture).\n\nDo not use this endpoint for payments that involve:\n * [Multiple partial captures](https://docs.adyen.com/online-payments/capture).\n * [Split data](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information) either at time of payment or capture for Adyen for Platforms.\n\n Instead, check if the payment has been captured and make a corresponding [`/refund`](https://docs.adyen.com/api-explorer/#/Payment/refund) or [`/cancel`](https://docs.adyen.com/api-explorer/#/Payment/cancel) call.\n\nFor more information, refer to [Cancel or refund](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/cancel-or-refund).\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/reversals) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CancelOrRefundRequestSchema)
    .output(ModificationResultSchema),
  postCapture: oc
    .route({
      method: 'POST',
      path: '/capture',
      tags: ['Modifications'],
      summary: 'Capture an authorisation',
      description:
        "Captures the authorisation hold on a payment, returning a unique reference for this request. Usually the full authorisation amount is captured, however it's also possible to capture a smaller amount, which results in cancelling the remaining authorisation balance.\n\nPayment methods that are captured automatically after authorisation don't need to be captured. However, submitting a capture request on these transactions will not result in double charges. If immediate or delayed auto-capture is enabled, calling the capture method is not necessary.\n\nFor more information refer to [Capture](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/capture).\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/captures`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/captures) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CaptureRequestSchema)
    .output(ModificationResultSchema),
  postDonate: oc
    .route({
      method: 'POST',
      path: '/donate',
      tags: ['Modifications'],
      summary: 'Create a donation',
      description:
        'Schedules a new payment to be created (including a new authorisation request) for the specified donation using the payment details of the original payment.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/donations`](https://docs.adyen.com/api-explorer/Checkout/latest/post/donations) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DonationRequestSchema)
    .output(ModificationResultSchema),
  postGetAuthenticationResult: oc
    .route({
      method: 'POST',
      path: '/getAuthenticationResult',
      tags: ['Payments'],
      summary: 'Get the 3DS authentication result',
      description: 'Return the authentication result after doing a 3D Secure authentication only.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(AuthenticationResultRequestSchema)
    .output(AuthenticationResultResponseSchema),
  postRefund: oc
    .route({
      method: 'POST',
      path: '/refund',
      tags: ['Modifications'],
      summary: 'Refund a captured payment',
      description:
        "Refunds a payment that has previously been captured, returning a unique reference for this request. Refunding can be done on the full captured amount or a partial amount. Multiple (partial) refunds will be accepted as long as their sum doesn't exceed the captured amount. Payments which have been authorised, but not captured, cannot be refunded, use the /cancel method instead.\n\nSome payment methods/gateways do not support partial/multiple refunds.\nA margin above the captured limit can be configured to cover shipping/handling costs.\n\nFor more information, refer to [Refund](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/refund).\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/refunds`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/refunds) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(RefundRequestSchema)
    .output(ModificationResultSchema),
  postRetrieve3ds2Result: oc
    .route({
      method: 'POST',
      path: '/retrieve3ds2Result',
      tags: ['Payments'],
      summary: 'Get the 3DS2 authentication result',
      description: 'Retrieves the `threeDS2Result` after doing a 3D Secure 2 authentication only.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(ThreeDS2ResultRequestSchema)
    .output(ThreeDS2ResultResponseSchema),
  postTechnicalCancel: oc
    .route({
      method: 'POST',
      path: '/technicalCancel',
      tags: ['Modifications'],
      summary: 'Cancel an authorisation using your reference',
      description:
        'This endpoint allows you to cancel a payment if you do not have the PSP reference of the original payment request available.\n\nIn your call, refer to the original payment by using the `reference` that you specified in your payment request.\n\nFor more information, see [Technical cancel](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/cancel#technical-cancel). \n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/cancels`](https://docs.adyen.com/api-explorer/Checkout/latest/post/cancels) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(TechnicalCancelRequestSchema)
    .output(ModificationResultSchema),
  postVoidPendingRefund: oc
    .route({
      method: 'POST',
      path: '/voidPendingRefund',
      tags: ['Modifications'],
      summary: 'Cancel an in-person refund',
      description:
        'This endpoint allows you to cancel an unreferenced refund request before it has been completed.\n\nIn your call, you can refer to the original refund request either by using the `tenderReference`, or the `pspReference`. We recommend implementing based on the `tenderReference`, as this is generated for both offline and online transactions.\n\nFor more information, refer to [Cancel an unreferenced refund](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/cancel-unreferenced).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(VoidPendingRefundRequestSchema)
    .output(ModificationResultSchema),
}
