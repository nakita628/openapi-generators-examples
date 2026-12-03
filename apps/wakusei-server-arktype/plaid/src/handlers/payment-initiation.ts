import { os } from '@orpc/server'
import {
  PaymentInitiationConsentCreateRequestSchema,
  PaymentInitiationConsentCreateResponseSchema,
  PaymentInitiationConsentGetRequestSchema,
  PaymentInitiationConsentGetResponseSchema,
  PaymentInitiationConsentPaymentExecuteRequestSchema,
  PaymentInitiationConsentPaymentExecuteResponseSchema,
  PaymentInitiationConsentRevokeRequestSchema,
  PaymentInitiationConsentRevokeResponseSchema,
  PaymentInitiationPaymentCreateRequestSchema,
  PaymentInitiationPaymentCreateResponseSchema,
  PaymentInitiationPaymentGetRequestSchema,
  PaymentInitiationPaymentGetResponseSchema,
  PaymentInitiationPaymentListRequestSchema,
  PaymentInitiationPaymentListResponseSchema,
  PaymentInitiationPaymentReverseRequestSchema,
  PaymentInitiationPaymentReverseResponseSchema,
  PaymentInitiationPaymentTokenCreateRequestSchema,
  PaymentInitiationPaymentTokenCreateResponseSchema,
  PaymentInitiationRecipientCreateRequestSchema,
  PaymentInitiationRecipientCreateResponseSchema,
  PaymentInitiationRecipientGetRequestSchema,
  PaymentInitiationRecipientGetResponseSchema,
  PaymentInitiationRecipientListRequestSchema,
  PaymentInitiationRecipientListResponseSchema,
} from '../components'

export const postPaymentInitiationRecipientCreate = os
  .route({
    method: 'POST',
    path: '/payment_initiation/recipient/create',
    tags: ['plaid'],
    summary: 'Create payment recipient',
    description:
      'Create a payment recipient for payment initiation.  The recipient must be in Europe, within a country that is a member of the Single Euro Payments Area (SEPA) or a non-Eurozone country [supported](https://support.plaid.com/hc/en-us/articles/27895826947735-What-Plaid-products-are-supported-in-each-country-and-region) by Plaid. For a standing order (recurring) payment, the recipient must be in the UK.\n\nIt is recommended to use `bacs` in the UK and `iban` in EU.\n\nThe endpoint is idempotent: if a developer has already made a request with the same payment details, Plaid will return the same `recipient_id`.\n',
  })
  .input(PaymentInitiationRecipientCreateRequestSchema)
  .output(PaymentInitiationRecipientCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationPaymentReverse = os
  .route({
    method: 'POST',
    path: '/payment_initiation/payment/reverse',
    tags: ['plaid'],
    summary: 'Reverse an existing payment',
    description:
      'Reverse a settled payment from a Plaid virtual account.\n\nThe original payment must be in a settled state to be refunded.\nTo refund partially, specify the amount as part of the request.\nIf the amount is not specified, the refund amount will be equal to all\nof the remaining payment amount that has not been refunded yet.\n\nThe refund will go back to the source account that initiated the payment.\nThe original payment must have been initiated to a Plaid virtual account\nso that this account can be used to initiate the refund.\n\nProviding counterparty information such as date of birth and address increases\nthe likelihood of refund being successful without human intervention.\n',
  })
  .input(PaymentInitiationPaymentReverseRequestSchema)
  .output(PaymentInitiationPaymentReverseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationRecipientGet = os
  .route({
    method: 'POST',
    path: '/payment_initiation/recipient/get',
    tags: ['plaid'],
    summary: 'Get payment recipient',
    description: 'Get details about a payment recipient you have previously created.',
  })
  .input(PaymentInitiationRecipientGetRequestSchema)
  .output(PaymentInitiationRecipientGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationRecipientList = os
  .route({
    method: 'POST',
    path: '/payment_initiation/recipient/list',
    tags: ['plaid'],
    summary: 'List payment recipients',
    description:
      'The `/payment_initiation/recipient/list` endpoint lists the payment recipients that you have previously created.',
  })
  .input(PaymentInitiationRecipientListRequestSchema)
  .output(PaymentInitiationRecipientListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationPaymentCreate = os
  .route({
    method: 'POST',
    path: '/payment_initiation/payment/create',
    tags: ['plaid'],
    summary: 'Create a payment',
    description:
      "After creating a payment recipient, you can use the `/payment_initiation/payment/create` endpoint to create a payment to that recipient.  Payments can be one-time or standing order (recurring) and can be denominated in EUR, GBP, or another chosen [currency](https://plaid.com/docs/api/products/payment-initiation/#payment_initiation-payment-create-request-amount-currency).  If making domestic GBP-denominated payments, your recipient must have been created with Bacs numbers. In general, EUR-denominated payments will be sent via SEPA Credit Transfer, GBP-denominated payments will be sent via the Faster Payments network and for non-Eurozone markets typically via the local payment scheme, but the payment network used will be determined by the institution. Payments sent via Faster Payments will typically arrive immediately, while payments sent via SEPA Credit Transfer or other local payment schemes will typically arrive in one business day.\n\nStanding orders (recurring payments) must be denominated in GBP and can only be sent to recipients in the UK. Once created, standing order payments cannot be modified or canceled via the API. An end user can cancel or modify a standing order directly on their banking application or website, or by contacting the bank. Standing orders will follow the payment rules of the underlying rails (Faster Payments in UK). Payments can be sent Monday to Friday, excluding bank holidays. If the pre-arranged date falls on a weekend or bank holiday, the payment is made on the next working day. It is not possible to guarantee the exact time the payment will reach the recipient's account, although at least 90% of standing order payments are sent by 6am.",
  })
  .input(PaymentInitiationPaymentCreateRequestSchema)
  .output(PaymentInitiationPaymentCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationPaymentTokenCreate = os
  .route({
    method: 'POST',
    path: '/payment_initiation/payment/token/create',
    tags: ['plaid'],
    summary: 'Create payment token',
    description:
      'The `/payment_initiation/payment/token/create` endpoint has been deprecated. New Plaid customers will be unable to use this endpoint, and existing customers are encouraged to migrate to the newer, `link_token`-based flow. The recommended flow is to provide the `payment_id` to `/link/token/create`, which returns a `link_token` used to initialize Link.\n\nThe `/payment_initiation/payment/token/create` endpoint is used to create a `payment_token`, which can then be used in Link initialization to enter a payment initiation flow. You can only use a `payment_token` once. If this attempt fails, the end user aborts the flow, or the token expires, you will need to create a new payment token. Creating a new payment token does not require end user input.',
    deprecated: true,
  })
  .input(PaymentInitiationPaymentTokenCreateRequestSchema)
  .output(PaymentInitiationPaymentTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationConsentCreate = os
  .route({
    method: 'POST',
    path: '/payment_initiation/consent/create',
    tags: ['plaid'],
    summary: 'Create payment consent',
    description:
      'The `/payment_initiation/consent/create` endpoint is used to create a payment consent, which can be used to initiate payments on behalf of the user. Payment consents are created with `UNAUTHORISED` status by default and must be authorised by the user before payments can be initiated.\n\nConsents can be limited in time and scope, and have constraints that describe limitations for payments.',
  })
  .input(PaymentInitiationConsentCreateRequestSchema)
  .output(PaymentInitiationConsentCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationConsentGet = os
  .route({
    method: 'POST',
    path: '/payment_initiation/consent/get',
    tags: ['plaid'],
    summary: 'Get payment consent',
    description:
      'The `/payment_initiation/consent/get` endpoint can be used to check the status of a payment consent, as well as to receive basic information such as recipient and constraints.',
  })
  .input(PaymentInitiationConsentGetRequestSchema)
  .output(PaymentInitiationConsentGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationConsentRevoke = os
  .route({
    method: 'POST',
    path: '/payment_initiation/consent/revoke',
    tags: ['plaid'],
    summary: 'Revoke payment consent',
    description:
      'The `/payment_initiation/consent/revoke` endpoint can be used to revoke the payment consent. Once the consent is revoked, it is not possible to initiate payments using it.',
  })
  .input(PaymentInitiationConsentRevokeRequestSchema)
  .output(PaymentInitiationConsentRevokeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationConsentPaymentExecute = os
  .route({
    method: 'POST',
    path: '/payment_initiation/consent/payment/execute',
    tags: ['plaid'],
    summary: 'Execute a single payment using consent',
    description:
      'The `/payment_initiation/consent/payment/execute` endpoint can be used to execute payments using payment consent.',
  })
  .input(PaymentInitiationConsentPaymentExecuteRequestSchema)
  .output(PaymentInitiationConsentPaymentExecuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationPaymentGet = os
  .route({
    method: 'POST',
    path: '/payment_initiation/payment/get',
    tags: ['plaid'],
    summary: 'Get payment details',
    description:
      "The `/payment_initiation/payment/get` endpoint can be used to check the status of a payment, as well as to receive basic information such as recipient and payment amount. In the case of standing orders, the `/payment_initiation/payment/get` endpoint will provide information about the status of the overall standing order itself; the API cannot be used to retrieve payment status for individual payments within a standing order.\n\nPolling for status updates in Production is highly discouraged. Repeatedly calling `/payment_initiation/payment/get` to check a payment's status is unreliable and may trigger API rate limits. Only the `PAYMENT_STATUS_UPDATE` webhook should be used to receive real-time status updates in Production.",
  })
  .input(PaymentInitiationPaymentGetRequestSchema)
  .output(PaymentInitiationPaymentGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInitiationPaymentList = os
  .route({
    method: 'POST',
    path: '/payment_initiation/payment/list',
    tags: ['plaid'],
    summary: 'List payments',
    description:
      'The `/payment_initiation/payment/list` endpoint can be used to retrieve all created payments. By default, the 10 most recent payments are returned. You can request more payments and paginate through the results using the optional `count` and `cursor` parameters.',
  })
  .input(PaymentInitiationPaymentListRequestSchema)
  .output(PaymentInitiationPaymentListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
