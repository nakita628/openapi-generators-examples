import { os } from '@orpc/server'
import * as z from 'zod'
import {
  Antifraud1Schema,
  ConfigurationSchema,
  ConnectorSchema,
  InsertAffiliationRequestSchema,
  InsertRuleRequestSchema,
  InstallmentOptionsSchema,
  IssuerSchema,
  PaymentSystemSchema,
  SalesChannelSchema,
  SettleResponseSchema,
  TransactionSettlementDetailsSchema,
  _1CreateanewtransactionRequestSchema,
} from '../components'

export const postApiPubTransactionsTransactionIdPayments = os
  .route({
    method: 'POST',
    path: '/api/pub/transactions/{transactionId}/payments',
    tags: ['Transaction Process'],
    summary: '2.1 Send Payments Information Public',
    description:
      'The second step to create a new transaction. Here, you have the option to send the data in three diferent ways: doing a private request, a public request or a private request that uses a saved Credit Card. ',
  })
  .input(
    z.object({
      transactionId: z.string(),
      orderId: z.string().meta({ examples: ['{{orderId}}'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtAffiliations = os
  .route({
    method: 'GET',
    path: '/api/pvt/affiliations',
    tags: ['Configuration'],
    summary: 'Affiliations',
    description: 'Returns all affiliations that your provider can handle.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtAffiliations = os
  .route({
    method: 'POST',
    path: '/api/pvt/affiliations',
    tags: ['Configuration'],
    summary: 'Insert Affiliation',
    description: 'Creates a new affiliation and returns a successful response.',
  })
  .input(InsertAffiliationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtAffiliationsAffiliationId = os
  .route({
    method: 'GET',
    path: '/api/pvt/affiliations/{affiliationId}',
    tags: ['Configuration'],
    summary: 'Affiliation By Id',
    description:
      'Returns associated data for the specified affiliation Id, like name and implementation, for example.',
  })
  .input(
    z.object({
      affiliationId: z.string().meta({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPvtAffiliationsAffiliationId = os
  .route({
    method: 'PUT',
    path: '/api/pvt/affiliations/{affiliationId}',
    tags: ['Configuration'],
    summary: 'Update Affiliation',
    description: 'Returns all affiliations.',
  })
  .input(
    z.object({
      affiliationId: z.string().meta({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
      configuration: z.array(ConfigurationSchema).meta({ description: '' }),
      id: z.string(),
      implementation: z.string(),
      isConfigured: z.boolean(),
      isdelivered: z.boolean(),
      name: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtInstallments = os
  .route({
    method: 'GET',
    path: '/api/pvt/installments',
    tags: ['Installments'],
    summary: 'Installments options',
    description: 'Returns the best installment options according to the informed params.',
  })
  .input(
    z.object({
      'request.value': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [10] }),
      'request.salesChannel': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      'request.paymentDetails[0].id': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2] })
        .exactOptional(),
      'request.paymentDetails[0].value': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      'request.paymentDetails[0].bin': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [411111] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtMerchantsPaymentSystems = os
  .route({
    method: 'GET',
    path: '/api/pvt/merchants/payment-systems',
    tags: ['Configuration'],
    summary: 'Available Payment Methods',
    description:
      'Returns enabled payment methods, like visa, master, bankissueinvoice that are shown for the final user and enabled to receive payment.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtRules = os
  .route({
    method: 'GET',
    path: '/api/pvt/rules',
    tags: ['Configuration'],
    summary: 'Rules',
    description: 'Returns all rules conditions your provider can handle.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtRules = os
  .route({
    method: 'POST',
    path: '/api/pvt/rules',
    tags: ['Configuration'],
    summary: 'Insert Rule',
    description: 'Creates a new rule and returns a successful response.',
  })
  .input(InsertRuleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtRulesRuleId = os
  .route({
    method: 'GET',
    path: '/api/pvt/rules/{ruleId}',
    tags: ['Configuration'],
    summary: 'Rule By Id',
    description: 'Returns rule by specified RuleId.',
  })
  .input(z.object({ ruleId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPvtRulesRuleId = os
  .route({
    method: 'PUT',
    path: '/api/pvt/rules/{ruleId}',
    tags: ['Configuration'],
    summary: 'Rule By Id',
    description: 'Update Rule.',
  })
  .input(
    z.object({
      ruleId: z.string(),
      antifraud: Antifraud1Schema,
      beginDate: z.string(),
      condition: z.string().nullable(),
      connector: ConnectorSchema,
      country: z.string().nullable(),
      dateIntervals: z.string().nullable(),
      enabled: z.boolean(),
      endDate: z.string(),
      id: z.string(),
      installmentOptions: InstallmentOptionsSchema,
      isDefault: z.string().nullable(),
      isSelfAuthorized: z.string().nullable(),
      issuer: IssuerSchema,
      multiMerchantList: z.string().nullable(),
      name: z.string(),
      paymentSystem: PaymentSystemSchema,
      salesChannels: z.array(SalesChannelSchema).meta({ description: '' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPvtRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/api/pvt/rules/{ruleId}',
    tags: ['Configuration'],
    summary: 'Delete Rule',
    description: 'Deletes rules by specified Id.',
  })
  .input(z.object({ ruleId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtTransactions = os
  .route({
    method: 'POST',
    path: '/api/pvt/transactions',
    tags: ['Transaction Process'],
    summary: '1. Starts a new transaction',
    description: 'This request is the first step to create a new transaction.',
  })
  .input(_1CreateanewtransactionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/api/pvt/transactions/{transactionId}',
    tags: ['Transaction Process'],
    summary: 'Transaction Details',
    description:
      'Returns associated data for the specified transaction id, like value and status, for exemple.',
  })
  .input(z.object({ transactionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtTransactionsTransactionIdAdditionalData = os
  .route({
    method: 'POST',
    path: '/api/pvt/transactions/{transactionId}/additional-data',
    tags: ['Transaction Process'],
    summary: '3. Send Additional Data',
    description:
      'The third step to create a new transaction. It will send the additional related data to the transaction, like billig and shipping adress.',
  })
  .input(
    z.object({
      transactionId: z.string(),
      name: z
        .string()
        .meta({ description: 'Type of data that will be added to the transaction.' })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Data to be added to the transaction.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtTransactionsTransactionIdAuthorizationRequest = os
  .route({
    method: 'POST',
    path: '/api/pvt/transactions/{transactionId}/authorization-request',
    tags: ['Transaction Process'],
    summary: 'Do authorization',
    description:
      'The fouth and last step to create a new transaction. It will authorized the new transction creation acorrdint to the data previously informed in the latests requests.',
  })
  .input(
    z.object({
      transactionId: z.string(),
      prepareForRecurrency: z.boolean(),
      softDescriptor: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtTransactionsTransactionIdCancellationRequest = os
  .route({
    method: 'POST',
    path: '/api/pvt/transactions/{transactionId}/cancellation-request',
    tags: ['Transaction Flow'],
    summary: 'Cancel the transaction',
    description: "Cancel's transaction that was previously approved, but not settled.",
  })
  .input(
    z.object({
      transactionId: z.string(),
      minicart: z
        .object({
          freight: z.int32().exactOptional(),
          items: z.array(z.any()).exactOptional(),
          tax: z.int32().exactOptional(),
        })
        .default({})
        .meta({
          description:
            'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
        })
        .exactOptional(),
      value: z.int32().meta({ description: 'Value of the purchase.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtTransactionsTransactionIdPayments = os
  .route({
    method: 'POST',
    path: '/api/pvt/transactions/{transactionId}/payments',
    tags: ['Transaction Process'],
    summary: '2.2 Send Payments With Saved Credit Card',
    description:
      'The second step to create a new transaction. Here, you have the option to send the data in three diferent ways: doing a private request, a public request or a private request that uses a saved Credit Card.',
  })
  .input(z.object({ transactionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtTransactionsTransactionIdPaymentsPaymentId = os
  .route({
    method: 'GET',
    path: '/api/pvt/transactions/{transactionId}/payments/{paymentId}',
    tags: ['Transaction Process'],
    summary: 'Payment Details',
    description: 'Returns associated information details for the specified payment id.',
  })
  .input(z.object({ transactionId: z.string(), paymentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtTransactionsTransactionIdRefundingRequest = os
  .route({
    method: 'POST',
    path: '/api/pvt/transactions/{transactionId}/refunding-request',
    tags: ['Transaction Flow'],
    summary: 'Refund the transaction',
    description: "Refunds transaction's value that was previously settled.",
  })
  .input(
    z.object({
      transactionId: z.string(),
      minicart: z
        .object({
          freight: z.int32().exactOptional(),
          items: z.array(z.any()).exactOptional(),
          tax: z.int32().exactOptional(),
        })
        .default({})
        .meta({
          description:
            'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
        })
        .exactOptional(),
      value: z.int32().meta({ description: 'Value of the purchase.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPvtTransactionsTransactionIdSettlementRequest = os
  .route({
    method: 'POST',
    path: '/api/pvt/transactions/{transactionId}/settlement-request',
    tags: ['Transaction Flow'],
    summary: 'Settle the transaction',
    description: "Settles transaction's value.",
  })
  .input(z.object({ transactionId: z.string(), value: z.int32() }))
  .output(SettleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtTransactionsTransactionIdSettlements = os
  .route({
    method: 'GET',
    path: '/api/pvt/transactions/{transactionId}/settlements',
    tags: ['Transaction Process'],
    summary: 'Transaction Settlement  Details',
    description: 'Returns associated settlements data for the specified transaction id.',
  })
  .input(z.object({ transactionId: z.string() }))
  .output(TransactionSettlementDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
