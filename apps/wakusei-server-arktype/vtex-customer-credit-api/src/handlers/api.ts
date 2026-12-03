import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiCreditcontrolAccounts = os
  .route({
    method: 'GET',
    path: '/api/creditcontrol/accounts',
    tags: ['Account'],
    summary: 'Search all accounts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCreditcontrolAccounts = os
  .route({
    method: 'POST',
    path: '/api/creditcontrol/accounts',
    tags: ['Account'],
    summary: 'Open an Account',
    description: 'Open an account.',
  })
  .input(
    type({
      creditLimit: 'string',
      description: 'string',
      document: 'string',
      documentType: 'string',
      email: 'string',
      tolerance: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsAccountId = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{accountId}',
    tags: ['Account'],
    summary: 'Open or Change Account',
    description: 'Open or Change an account.',
  })
  .input(
    type({
      accountId: type('string'),
      'creditLimit?': type('number.integer').describe(
        "If the user don't set a credit limit, the system will define 100 for default",
      ),
      'document?': type('string'),
      email: type('string'),
      id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditcontrolAccountsCreditAccountId = os
  .route({
    method: 'GET',
    path: '/api/creditcontrol/accounts/{creditAccountId}',
    tags: ['Account'],
    summary: 'Retrieve an Account by Id',
    description: 'Retrieve an account by id.',
  })
  .input(type({ creditAccountId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsCreditAccountId = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{creditAccountId}',
    tags: ['Account'],
    summary: 'Update email and description of a account',
    description: 'Update a checking account.',
  })
  .input(
    type({ creditAccountId: type('string'), description: type('string'), email: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCreditcontrolAccountsCreditAccountId = os
  .route({
    method: 'DELETE',
    path: '/api/creditcontrol/accounts/{creditAccountId}',
    tags: ['Account'],
    summary: 'Close an Account',
    description: 'Closes an account.',
  })
  .input(
    type({
      creditAccountId: type('string'),
      'document?': type('string'),
      'documentType?': type('string'),
      'email?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsCreditAccountIdCreditlimit = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{creditAccountId}/creditlimit',
    tags: ['Account'],
    summary: 'Change credit limit of an Account',
    description: 'Increase the credit limit of an account.',
  })
  .input(type({ creditAccountId: type('string'), value: type('number.integer') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCreditcontrolAccountsCreditAccountIdHolders = os
  .route({
    method: 'POST',
    path: '/api/creditcontrol/accounts/{creditAccountId}/holders',
    tags: ['Account'],
    summary: 'Add an account Holder',
  })
  .input(type({ creditAccountId: type('string'), claims: type({ email: 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderId = os
  .route({
    method: 'DELETE',
    path: '/api/creditcontrol/accounts/{creditAccountId}/holders/{holderId}',
    tags: ['Account'],
    summary: 'Delete an account holder',
  })
  .input(type({ creditAccountId: type('string'), holderId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditcontrolAccountsCreditAccountIdInvoices = os
  .route({
    method: 'GET',
    path: '/api/creditcontrol/accounts/{creditAccountId}/invoices',
    tags: ['Invoices'],
    summary: 'Retrieve invoice by creditAccountId',
    description:
      "Returns associated invoices by specified creditAccountId, the param that identifies a client in VTEX's system.",
  })
  .input(type({ creditAccountId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    tags: ['Invoices'],
    summary: 'Retrieve Invoice by Id',
    description:
      'Returns associated data for the specified Invoice Id, like status  and value, for example.',
  })
  .input(type({ creditAccountId: type('string'), invoiceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    tags: ['Invoices'],
    summary: 'Change Invoice',
    description: "Updates invoice's attributes `status`, `paymentLink` and `observation`.",
  })
  .input(
    type({
      creditAccountId: type('string'),
      invoiceId: type('string'),
      'friendlyId?': type('string'),
      observation: type('string'),
      paymentLink: type('string'),
      status: type('string').describe(
        "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId = os
  .route({
    method: 'DELETE',
    path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
    tags: ['Invoices'],
    summary: 'Cancel Invoice',
    description: "Changes invoice's status from ancells invoice by specified Id.",
  })
  .input(type({ creditAccountId: type('string'), invoiceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPayments = os
  .route({
    method: 'POST',
    path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}/payments',
    tags: ['Invoices'],
    summary: 'Mark an invoice as Paid',
    description: 'Pay an invoice.',
  })
  .input(
    type({ creditAccountId: type('string'), invoiceId: type('string'), value: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponement = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}/postponement',
    tags: ['Invoices'],
    summary: 'Postpone an invoice',
    description: 'Postpone an invoice.',
  })
  .input(
    type({ creditAccountId: type('string'), invoiceId: type('string'), dueDays: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditcontrolAccountsCreditAccountIdStatements = os
  .route({
    method: 'GET',
    path: '/api/creditcontrol/accounts/{creditAccountId}/statements',
    tags: ['Account'],
    summary: 'Account statements',
    description: 'Get the account statements.',
  })
  .input(type({ creditAccountId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsCreditAccountIdStatementsStatementId = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{creditAccountId}/statements/{statementId}',
    tags: ['Account'],
    summary: 'Decrease balance of an account',
    description: 'Create a debit value updating the account BALANCE.',
  })
  .input(
    type({ creditAccountId: type('string'), statementId: type('string'), value: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsCreditAccountIdTolerance = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{creditAccountId}/tolerance',
    tags: ['Account'],
    summary: 'Change tolerance of an account',
    description: 'Increase the credit limit of a checking account.',
  })
  .input(type({ creditAccountId: type('string'), value: type('number') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCreditcontrolAccountsCreditAccountIdTransaction = os
  .route({
    method: 'POST',
    path: '/api/creditcontrol/accounts/{creditAccountId}/transaction',
    tags: ['Account'],
    summary: 'Create a Pre Authorization',
  })
  .input(
    type({
      creditAccountId: type('string'),
      expirationDate: type('string').describe(
        'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
      ),
      installments: type('string'),
      settle: type('boolean'),
      value: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}',
    tags: ['Account'],
    summary: 'Create a Pre Authorization (using id)',
  })
  .input(
    type({
      creditAccountId: type('string'),
      transactionId: type('string'),
      expirationDate: type('string').describe(
        'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
      ),
      installments: type('string'),
      settle: type('boolean'),
      value: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId = os
  .route({
    method: 'DELETE',
    path: '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}',
    tags: ['Account'],
    summary: 'Cancel a Pre Authorization',
  })
  .input(type({ creditAccountId: type('string'), transactionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefunds = os
  .route({
    method: 'POST',
    path: '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}/refunds',
    tags: ['Account'],
    summary: 'Partial or Total Refund a Settlement',
    description: 'Refund a value from a already settled transaction.',
  })
  .input(
    type({ creditAccountId: type('string'), transactionId: type('string'), value: type('string') }),
  )
  .output(type({ id: 'string', value: 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlement = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}/settlement',
    tags: ['Account'],
    summary: 'Create or Update Settlement',
    description: 'Debit a value from checking account.',
  })
  .input(
    type({ creditAccountId: type('string'), transactionId: type('string'), value: type('string') }),
  )
  .output(type({ id: 'string', value: 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditcontrolInvoices = os
  .route({
    method: 'GET',
    path: '/api/creditcontrol/invoices',
    tags: ['Invoices'],
    summary: 'Search all invoices',
    description: 'Returns all invoices according to the informed query params in the request.',
  })
  .input(
    type({
      'from?': type('string'),
      'to?': type('string'),
      'createdDateFrom?': type('string'),
      'createdDateTo?': type('string'),
      'value?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'status?': type('string'),
      'friendlyId?': type('string'),
      'creditAccountId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditcontrolStoreconfig = os
  .route({
    method: 'GET',
    path: '/api/creditcontrol/storeconfig',
    tags: ['Store Configuration'],
    summary: 'Retrieve store configuration',
    description: 'Get store configuration data.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCreditcontrolStoreconfig = os
  .route({
    method: 'PUT',
    path: '/api/creditcontrol/storeconfig',
    tags: ['Store Configuration'],
    summary: 'Create or change store configuration',
    description: 'Create or change store configuration data.',
  })
  .input(
    type({
      automaticCheckingAccountCreationEnabled: 'boolean',
      dailyInterestRate: 'string',
      defaultCreditValue: 'string',
      invoicePostponementLimit: 'string',
      maxPostponementDays: 'string',
      maxPreAuthorizationGrowthRate: 'string',
      myCreditsEnabled: 'boolean',
      'notificationsSettings?': type({
        'daysAfter?': type(type({ days: 'number.integer', timeOfDay: 'string' })).array(),
        'daysPrior?': type(type({ days: 'number.integer', timeOfDay: 'string' })).array(),
      }),
      postponementEnabled: 'boolean',
      taxRate: 'string',
      toleranceEnabled: 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
