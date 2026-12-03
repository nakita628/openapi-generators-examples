import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuthorisedCardUsersSchema,
  CardInfoSchema,
  ListNetworkTokensResponseSchema,
  NetworkTokenActivationDataResponseSchema,
  PaymentInstrumentInfoSchema,
  PaymentInstrumentRevealInfoSchema,
  PaymentInstrumentRevealRequestSchema,
  PaymentInstrumentRevealResponseSchema,
  PaymentInstrumentSchema,
  TransactionRulesResponseSchema,
  UpdatePaymentInstrumentSchema,
} from '../components'

export const postPaymentInstruments = os
  .route({
    method: 'POST',
    path: '/paymentInstruments',
    tags: ['Payment instruments'],
    summary: 'Create a payment instrument',
    description:
      'Creates a payment instrument to issue a physical card, a virtual card, or a business account to your user.\n\n For more information, refer to [Issue cards](https://docs.adyen.com/issuing/create-cards) or [Issue business accounts](https://docs.adyen.com/platforms/business-accounts).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PaymentInstrumentInfoSchema)
  .output(PaymentInstrumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInstrumentsReveal = os
  .route({
    method: 'POST',
    path: '/paymentInstruments/reveal',
    tags: ['Payment instruments'],
    summary: 'Reveal the data of a payment instrument',
    description:
      'Returns the encrypted data of a specified payment instrument. These data include:\n\n- The primary account number (PAN)\n- The card verification code (CVC)\n- The expiry date\n\nYou can decrypt the data to reveal it in your user interface.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PAN Reveal Webservice role',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PaymentInstrumentRevealRequestSchema)
  .output(PaymentInstrumentRevealResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentsId = os
  .route({
    method: 'GET',
    path: '/paymentInstruments/{id}',
    tags: ['Payment instruments'],
    summary: 'Get a payment instrument',
    description: 'Returns the details of a payment instrument.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(PaymentInstrumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentInstrumentsId = os
  .route({
    method: 'PATCH',
    path: '/paymentInstruments/{id}',
    tags: ['Payment instruments'],
    summary: 'Update a payment instrument',
    description:
      'Updates a payment instrument. Once a payment instrument is already active, you can only update its status. However, for cards created with **inactive** status, you can still update the balance account associated with the card.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      balanceAccountId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the balance account associated with this payment instrument.\n>You can only change the balance account ID if the payment instrument has **inactive** status.',
          ),
        ),
      ),
      card: v.optional(CardInfoSchema),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'closed', 'inactive', 'suspended']),
          v.description(
            'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
          ),
        ),
      ),
      statusComment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
          ),
        ),
      ),
      statusReason: v.optional(
        v.pipe(
          v.picklist([
            'accountClosure',
            'damaged',
            'endOfLife',
            'expired',
            'lost',
            'other',
            'stolen',
            'suspectedFraud',
            'transactionRule',
          ]),
          v.description(
            'The reason for updating the status of the payment instrument.\n\nPossible values: **lost**, **stolen**, **damaged**, **suspectedFraud**, **expired**, **endOfLife**, **accountClosure**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
          ),
        ),
      ),
    }),
  )
  .output(UpdatePaymentInstrumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentsIdNetworkTokenActivationData = os
  .route({
    method: 'GET',
    path: '/paymentInstruments/{id}/networkTokenActivationData',
    tags: ['Payment instruments'],
    summary: 'Get network token activation data',
    description: 'Get the network token activation data for a payment instrument.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(NetworkTokenActivationDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInstrumentsIdNetworkTokenActivationData = os
  .route({
    method: 'POST',
    path: '/paymentInstruments/{id}/networkTokenActivationData',
    tags: ['Payment instruments'],
    summary: 'Create network token provisioning data',
    description:
      "Create provisioning data for a network token. Use the provisioning data to add a user's payment instrument to their digital wallet.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      sdkOutput: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A block of data automatically generated by Adyen's SDK for network token provisioning. This `sdkOutput` is required to create provisioning data for the network token.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
          ),
        ),
      ),
    }),
  )
  .output(NetworkTokenActivationDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentsIdNetworkTokens = os
  .route({
    method: 'GET',
    path: '/paymentInstruments/{id}/networkTokens',
    tags: ['Payment instruments'],
    summary: 'List network tokens',
    description: 'List the network tokens connected to a payment instrument.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(ListNetworkTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentsIdReveal = os
  .route({
    method: 'GET',
    path: '/paymentInstruments/{id}/reveal',
    tags: ['Payment instruments'],
    summary: 'Get the PAN of a payment instrument',
    description:
      'Returns the primary account number (PAN) of a payment instrument.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/issuing/manage-access/api-credentials-web-service#api-permissions):\n\n* Balance Platform BCL PCI role',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(PaymentInstrumentRevealInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentsIdTransactionRules = os
  .route({
    method: 'GET',
    path: '/paymentInstruments/{id}/transactionRules',
    tags: ['Payment instruments'],
    summary: 'Get all transaction rules for a payment instrument',
    description: 'Returns a list of transaction rules associated with a payment instrument.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(TransactionRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers = os
  .route({
    method: 'GET',
    path: '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    tags: ['Authorized card users'],
    summary: 'Get authorized users for a card.',
    description: 'Returns the authorized users for a card.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ paymentInstrumentId: v.string() }))
  .output(AuthorisedCardUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers = os
  .route({
    method: 'POST',
    path: '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    tags: ['Authorized card users'],
    summary: 'Create authorized users for a card.',
    description:
      'Assigns authorized users to a card. Users must have the **authorisedPaymentInstrumentUser** capability to be able to use the card.',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      paymentInstrumentId: v.string(),
      legalEntityIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The legal entity IDs of the authorized card users linked to the specified payment instrument.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers = os
  .route({
    method: 'DELETE',
    path: '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    tags: ['Authorized card users'],
    summary: 'Delete the authorized users for a card.',
    description: 'Deletes the list of authorized users assigned to a card.',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(v.object({ paymentInstrumentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers = os
  .route({
    method: 'PATCH',
    path: '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    tags: ['Authorized card users'],
    summary: 'Update the authorized users for a card.',
    description:
      'Updates the list of authorized users for a card.\n\n>This request replaces all existing authorized users for the card.',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      paymentInstrumentId: v.string(),
      legalEntityIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The legal entity IDs of the authorized card users linked to the specified payment instrument.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
