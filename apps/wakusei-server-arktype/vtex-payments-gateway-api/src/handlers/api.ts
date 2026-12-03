import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ transactionId: type('string'), orderId: type('string') }))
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
  .input(type({ affiliationId: type('string') }))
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
    type({
      affiliationId: type('string'),
      configuration: type(ConfigurationSchema).array().describe(''),
      id: type('string'),
      implementation: type('string'),
      isConfigured: type('boolean'),
      isdelivered: type('boolean'),
      name: type('string'),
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
    type({
      'request.value': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'request.salesChannel?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'request.paymentDetails[0].id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'request.paymentDetails[0].value?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'request.paymentDetails[0].bin?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ ruleId: type('string') }))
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
    type({
      ruleId: type('string'),
      antifraud: Antifraud1Schema,
      beginDate: type('string'),
      condition: type('string | null'),
      connector: ConnectorSchema,
      country: type('string | null'),
      dateIntervals: type('string | null'),
      enabled: type('boolean'),
      endDate: type('string'),
      id: type('string'),
      installmentOptions: InstallmentOptionsSchema,
      isDefault: type('string | null'),
      isSelfAuthorized: type('string | null'),
      issuer: IssuerSchema,
      multiMerchantList: type('string | null'),
      name: type('string'),
      paymentSystem: PaymentSystemSchema,
      salesChannels: type(SalesChannelSchema).array().describe(''),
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
  .input(type({ ruleId: type('string') }))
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
  .input(type({ transactionId: type('string') }))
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
    type({
      transactionId: type('string'),
      'name?': type('string').describe('Type of data that will be added to the transaction.'),
      'value?': type('string').describe('Data to be added to the transaction.'),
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
    type({
      transactionId: type('string'),
      prepareForRecurrency: type('boolean'),
      softDescriptor: type('string'),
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
    type({
      transactionId: type('string'),
      'minicart?': type({
        'freight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'items?': 'unknown[]',
        'tax?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }).describe(
        'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
      ),
      value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Value of the purchase.',
      ),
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
  .input(type({ transactionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvtTransactionsTransactionIdPaymentsPaymentId = os
  .route({
    method: 'GET',
    path: '/api/pvt/transactions/{transactionId}/payments/{paymentId}',
    tags: ['Transaction Process'],
    summary: 'Payment Details',
    description: 'Returns associated information details for the specified payment id.',
  })
  .input(type({ transactionId: type('string'), paymentId: type('string') }))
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
    type({
      transactionId: type('string'),
      'minicart?': type({
        'freight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'items?': 'unknown[]',
        'tax?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }).describe(
        'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
      ),
      value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Value of the purchase.',
      ),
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
  .input(
    type({
      transactionId: type('string'),
      value: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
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
  .input(type({ transactionId: type('string') }))
  .output(TransactionSettlementDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
