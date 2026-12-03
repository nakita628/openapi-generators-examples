import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({
        creditLimit: v.optional(v.string(), '500'),
        description: v.optional(v.string(), 'example'),
        document: v.optional(v.string(), '99999999999'),
        documentType: v.optional(v.string(), 'CPF'),
        email: v.optional(v.string(), 'email@domain.com'),
        tolerance: v.optional(v.string(), '1'),
      }),
      v.metadata({
        examples: [
          {
            creditLimit: 'number',
            description: 'description',
            document: 'number',
            documentType: 'CPF ou CNPJ ou Other',
            email: 'email',
            tolerance: '1 is 100%',
          },
        ],
      }),
    ),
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
    v.object({
      accountId: v.optional(v.string(), 'insert identifier here'),
      creditLimit: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 100),
          v.description(
            "If the user don't set a credit limit, the system will define 100 for default",
          ),
        ),
      ),
      document: v.optional(v.optional(v.string(), '00221292404')),
      email: v.optional(v.string(), 'email@email.com'),
      id: v.optional(v.string(), 'teste'),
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
  .input(v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }))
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
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      description: v.optional(v.string(), 'example'),
      email: v.optional(v.string(), 'email@domain.com'),
    }),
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
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      document: v.optional(v.optional(v.string(), '99999999999')),
      documentType: v.optional(v.optional(v.string(), 'CPF')),
      email: v.optional(v.optional(v.string(), 'email@domain.com')),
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
  .input(
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      value: v.optional(v.pipe(v.number(), v.integer()), 500),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCreditcontrolAccountsCreditAccountIdHolders = os
  .route({
    method: 'POST',
    path: '/api/creditcontrol/accounts/{creditAccountId}/holders',
    tags: ['Account'],
    summary: 'Add an account Holder',
  })
  .input(
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      claims: v.pipe(
        v.object({ email: v.optional(v.string(), 'email@domain.com') }),
        v.metadata({ examples: [{ email: 'USER-EMAIL' }] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderId = os
  .route({
    method: 'DELETE',
    path: '/api/creditcontrol/accounts/{creditAccountId}/holders/{holderId}',
    tags: ['Account'],
    summary: 'Delete an account holder',
  })
  .input(
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      holderId: v.optional(v.string(), 'insert identifier here'),
    }),
  )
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
  .input(v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }))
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
  .input(
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      invoiceId: v.optional(v.string(), 'insert identifier here'),
    }),
  )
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
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      invoiceId: v.optional(v.string(), 'insert identifier here'),
      friendlyId: v.optional(v.optional(v.string(), 'insert identifier here')),
      observation: v.optional(v.string(), 'example'),
      paymentLink: v.optional(v.string(), 'example'),
      status: v.pipe(
        v.optional(v.string(), 'Paid'),
        v.description(
          "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
        ),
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
  .input(
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      invoiceId: v.optional(v.string(), 'insert identifier here'),
    }),
  )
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
    v.object({
      creditAccountId: v.optional(v.string(), 'isert indentifier here'),
      invoiceId: v.optional(v.string(), 'insert identifier here'),
      value: v.optional(v.string(), 'example'),
    }),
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
  .input(v.object({ creditAccountId: v.string(), invoiceId: v.string(), dueDays: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCreditcontrolAccountsCreditAccountIdStatements = os
  .route({
    method: 'GET',
    path: '/api/creditcontrol/accounts/{creditAccountId}/statements',
    tags: ['Account'],
    summary: 'Account statements',
    description: 'Get the account statements.',
  })
  .input(v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }))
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
    v.object({
      creditAccountId: v.optional(v.string(), 'insert example here'),
      statementId: v.optional(v.string(), 'insert example here'),
      value: v.optional(v.string(), '-490.0'),
    }),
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
  .input(
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      value: v.optional(v.number(), 0.2),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCreditcontrolAccountsCreditAccountIdTransaction = os
  .route({
    method: 'POST',
    path: '/api/creditcontrol/accounts/{creditAccountId}/transaction',
    tags: ['Account'],
    summary: 'Create a Pre Authorization',
  })
  .input(
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      expirationDate: v.pipe(
        v.optional(v.string(), '1'),
        v.description('date in ISO8601 (UTC) dateformat (optional default is 1(one) day)'),
      ),
      installments: v.optional(v.string(), '1'),
      settle: v.optional(v.boolean(), false),
      value: v.optional(v.string(), '490.0'),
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
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      transactionId: v.optional(v.string(), 'insert identifier here'),
      expirationDate: v.pipe(
        v.optional(v.string(), '1'),
        v.description('date in ISO8601 (UTC) dateformat (optional default is 1(one) day)'),
      ),
      installments: v.optional(v.string(), '1'),
      settle: v.optional(v.boolean(), false),
      value: v.optional(v.string(), '20.0'),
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
  .input(
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      transactionId: v.optional(v.string(), 'insert identifier here'),
    }),
  )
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
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      transactionId: v.optional(v.string(), 'insert identifier here'),
      value: v.optional(v.string(), '20'),
    }),
  )
  .output(
    v.pipe(
      v.object({ id: v.string(), value: v.number() }),
      v.metadata({ examples: [{ id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 }] }),
    ),
  )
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
    v.object({
      creditAccountId: v.optional(v.string(), 'insert identifier here'),
      transactionId: v.optional(v.string(), 'insert identifier here'),
      value: v.optional(v.string(), '490.0'),
    }),
  )
  .output(
    v.pipe(
      v.object({ id: v.string(), value: v.number() }),
      v.metadata({ examples: [{ id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 }] }),
    ),
  )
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
    v.object({
      from: v.optional(v.optional(v.string(), '')),
      to: v.optional(v.optional(v.string(), '')),
      createdDateFrom: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
      createdDateTo: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
      value: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '101.22',
          ),
          v.metadata({ default: 101.22 }),
        ),
      ),
      status: v.optional(v.optional(v.string(), 'Paid')),
      friendlyId: v.optional(v.optional(v.string(), 'insert identifier here')),
      creditAccountId: v.optional(v.optional(v.string(), 'B75F0')),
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
    v.pipe(
      v.object({
        automaticCheckingAccountCreationEnabled: v.optional(v.boolean(), false),
        dailyInterestRate: v.optional(v.string(), '0.6'),
        defaultCreditValue: v.optional(v.string(), '150.0'),
        invoicePostponementLimit: v.optional(v.string(), '2'),
        maxPostponementDays: v.optional(v.string(), '3'),
        maxPreAuthorizationGrowthRate: v.optional(v.string(), '0.1'),
        myCreditsEnabled: v.optional(v.boolean(), true),
        notificationsSettings: v.optional(
          v.partial(
            v.object({
              daysAfter: v.array(
                v.object({
                  days: v.optional(v.pipe(v.number(), v.integer()), 0),
                  timeOfDay: v.optional(v.string(), '12:00:00'),
                }),
              ),
              daysPrior: v.array(
                v.object({
                  days: v.optional(v.pipe(v.number(), v.integer()), 1),
                  timeOfDay: v.optional(v.string(), '16:00:00'),
                }),
              ),
            }),
          ),
        ),
        postponementEnabled: v.optional(v.boolean(), false),
        taxRate: v.optional(v.string(), '0.4'),
        toleranceEnabled: v.optional(v.boolean(), true),
      }),
      v.metadata({
        examples: [
          {
            automaticCheckingAccountCreationEnabled: false,
            dailyInterestRate: 'number(percent 0.1=10%) (float)',
            defaultCreditValue: 'number (decimal)',
            invoicePostponementLimit: 'number (int)',
            maxPostponementDays: 'number (int',
            maxPreAuthorizationGrowthRate: 'number (percent 0.1=10%) (float)',
            myCreditsEnabled: false,
            postponementEnabled: false,
            taxRate: 'number(percent 0.1=10%) (float)',
            toleranceEnabled: false,
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
