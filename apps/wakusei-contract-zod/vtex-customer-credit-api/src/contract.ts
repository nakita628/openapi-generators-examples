import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApiCreditcontrolAccounts: oc.route({
    method: 'GET',
    path: '/api/creditcontrol/accounts',
    tags: ['Account'],
    summary: 'Search all accounts',
  }),
  postApiCreditcontrolAccounts: oc
    .route({
      method: 'POST',
      path: '/api/creditcontrol/accounts',
      tags: ['Account'],
      summary: 'Open an Account',
      description: 'Open an account.',
    })
    .input(
      z
        .object({
          creditLimit: z.string().default('500'),
          description: z.string().default('example'),
          document: z.string().default('99999999999'),
          documentType: z.string().default('CPF'),
          email: z.string().default('email@domain.com'),
          tolerance: z.string().default('1'),
        })
        .meta({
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
  putApiCreditcontrolAccountsAccountId: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{accountId}',
      tags: ['Account'],
      summary: 'Open or Change Account',
      description: 'Open or Change an account.',
    })
    .input(
      z.object({
        accountId: z.string().default('insert identifier here'),
        creditLimit: z
          .int()
          .default(100)
          .meta({
            description:
              "If the user don't set a credit limit, the system will define 100 for default",
          })
          .exactOptional(),
        document: z.string().default('00221292404').exactOptional(),
        email: z.string().default('email@email.com'),
        id: z.string().default('teste'),
      }),
    ),
  getApiCreditcontrolAccountsCreditAccountId: oc
    .route({
      method: 'GET',
      path: '/api/creditcontrol/accounts/{creditAccountId}',
      tags: ['Account'],
      summary: 'Retrieve an Account by Id',
      description: 'Retrieve an account by id.',
    })
    .input(z.object({ creditAccountId: z.string().default('insert identifier here') })),
  putApiCreditcontrolAccountsCreditAccountId: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{creditAccountId}',
      tags: ['Account'],
      summary: 'Update email and description of a account',
      description: 'Update a checking account.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        description: z.string().default('example'),
        email: z.string().default('email@domain.com'),
      }),
    ),
  deleteApiCreditcontrolAccountsCreditAccountId: oc
    .route({
      method: 'DELETE',
      path: '/api/creditcontrol/accounts/{creditAccountId}',
      tags: ['Account'],
      summary: 'Close an Account',
      description: 'Closes an account.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        document: z.string().default('99999999999').exactOptional(),
        documentType: z.string().default('CPF').exactOptional(),
        email: z.string().default('email@domain.com').exactOptional(),
      }),
    ),
  putApiCreditcontrolAccountsCreditAccountIdCreditlimit: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{creditAccountId}/creditlimit',
      tags: ['Account'],
      summary: 'Change credit limit of an Account',
      description: 'Increase the credit limit of an account.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        value: z.int().default(500),
      }),
    ),
  postApiCreditcontrolAccountsCreditAccountIdHolders: oc
    .route({
      method: 'POST',
      path: '/api/creditcontrol/accounts/{creditAccountId}/holders',
      tags: ['Account'],
      summary: 'Add an account Holder',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        claims: z
          .object({ email: z.string().default('email@domain.com') })
          .meta({ examples: [{ email: 'USER-EMAIL' }] }),
      }),
    ),
  deleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderId: oc
    .route({
      method: 'DELETE',
      path: '/api/creditcontrol/accounts/{creditAccountId}/holders/{holderId}',
      tags: ['Account'],
      summary: 'Delete an account holder',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        holderId: z.string().default('insert identifier here'),
      }),
    ),
  getApiCreditcontrolAccountsCreditAccountIdInvoices: oc
    .route({
      method: 'GET',
      path: '/api/creditcontrol/accounts/{creditAccountId}/invoices',
      tags: ['Invoices'],
      summary: 'Retrieve invoice by creditAccountId',
      description:
        "Returns associated invoices by specified creditAccountId, the param that identifies a client in VTEX's system.",
    })
    .input(z.object({ creditAccountId: z.string().default('insert identifier here') })),
  getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId: oc
    .route({
      method: 'GET',
      path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
      tags: ['Invoices'],
      summary: 'Retrieve Invoice by Id',
      description:
        'Returns associated data for the specified Invoice Id, like status  and value, for example.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        invoiceId: z.string().default('insert identifier here'),
      }),
    ),
  putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
      tags: ['Invoices'],
      summary: 'Change Invoice',
      description: "Updates invoice's attributes `status`, `paymentLink` and `observation`.",
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        invoiceId: z.string().default('insert identifier here'),
        friendlyId: z.string().default('insert identifier here').exactOptional(),
        observation: z.string().default('example'),
        paymentLink: z.string().default('example'),
        status: z
          .string()
          .default('Paid')
          .meta({
            description:
              "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
          }),
      }),
    ),
  deleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceId: oc
    .route({
      method: 'DELETE',
      path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}',
      tags: ['Invoices'],
      summary: 'Cancel Invoice',
      description: "Changes invoice's status from ancells invoice by specified Id.",
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        invoiceId: z.string().default('insert identifier here'),
      }),
    ),
  postApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPayments: oc
    .route({
      method: 'POST',
      path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}/payments',
      tags: ['Invoices'],
      summary: 'Mark an invoice as Paid',
      description: 'Pay an invoice.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('isert indentifier here'),
        invoiceId: z.string().default('insert identifier here'),
        value: z.string().default('example'),
      }),
    ),
  putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponement: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{creditAccountId}/invoices/{invoiceId}/postponement',
      tags: ['Invoices'],
      summary: 'Postpone an invoice',
      description: 'Postpone an invoice.',
    })
    .input(z.object({ creditAccountId: z.string(), invoiceId: z.string(), dueDays: z.string() })),
  getApiCreditcontrolAccountsCreditAccountIdStatements: oc
    .route({
      method: 'GET',
      path: '/api/creditcontrol/accounts/{creditAccountId}/statements',
      tags: ['Account'],
      summary: 'Account statements',
      description: 'Get the account statements.',
    })
    .input(z.object({ creditAccountId: z.string().default('insert identifier here') })),
  putApiCreditcontrolAccountsCreditAccountIdStatementsStatementId: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{creditAccountId}/statements/{statementId}',
      tags: ['Account'],
      summary: 'Decrease balance of an account',
      description: 'Create a debit value updating the account BALANCE.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert example here'),
        statementId: z.string().default('insert example here'),
        value: z.string().default('-490.0'),
      }),
    ),
  putApiCreditcontrolAccountsCreditAccountIdTolerance: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{creditAccountId}/tolerance',
      tags: ['Account'],
      summary: 'Change tolerance of an account',
      description: 'Increase the credit limit of a checking account.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        value: z.number().default(0.2),
      }),
    ),
  postApiCreditcontrolAccountsCreditAccountIdTransaction: oc
    .route({
      method: 'POST',
      path: '/api/creditcontrol/accounts/{creditAccountId}/transaction',
      tags: ['Account'],
      summary: 'Create a Pre Authorization',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        expirationDate: z
          .string()
          .default('1')
          .meta({
            description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
          }),
        installments: z.string().default('1'),
        settle: z.boolean().default(false),
        value: z.string().default('490.0'),
      }),
    ),
  putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}',
      tags: ['Account'],
      summary: 'Create a Pre Authorization (using id)',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        transactionId: z.string().default('insert identifier here'),
        expirationDate: z
          .string()
          .default('1')
          .meta({
            description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
          }),
        installments: z.string().default('1'),
        settle: z.boolean().default(false),
        value: z.string().default('20.0'),
      }),
    ),
  deleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionId: oc
    .route({
      method: 'DELETE',
      path: '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}',
      tags: ['Account'],
      summary: 'Cancel a Pre Authorization',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        transactionId: z.string().default('insert identifier here'),
      }),
    ),
  postApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefunds: oc
    .route({
      method: 'POST',
      path: '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}/refunds',
      tags: ['Account'],
      summary: 'Partial or Total Refund a Settlement',
      description: 'Refund a value from a already settled transaction.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        transactionId: z.string().default('insert identifier here'),
        value: z.string().default('20'),
      }),
    )
    .output(
      z
        .object({ id: z.string(), value: z.number() })
        .meta({ examples: [{ id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 }] }),
    ),
  putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlement: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/accounts/{creditAccountId}/transactions/{transactionId}/settlement',
      tags: ['Account'],
      summary: 'Create or Update Settlement',
      description: 'Debit a value from checking account.',
    })
    .input(
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        transactionId: z.string().default('insert identifier here'),
        value: z.string().default('490.0'),
      }),
    )
    .output(
      z
        .object({ id: z.string(), value: z.number() })
        .meta({ examples: [{ id: 'd7d135000a8347ec8b0a0f9edceccefd', value: 100 }] }),
    ),
  getApiCreditcontrolInvoices: oc
    .route({
      method: 'GET',
      path: '/api/creditcontrol/invoices',
      tags: ['Invoices'],
      summary: 'Search all invoices',
      description: 'Returns all invoices according to the informed query params in the request.',
    })
    .input(
      z.object({
        from: z.string().default('').exactOptional(),
        to: z.string().default('').exactOptional(),
        createdDateFrom: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        createdDateTo: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(101.22)
          .exactOptional(),
        status: z.string().default('Paid').exactOptional(),
        friendlyId: z.string().default('insert identifier here').exactOptional(),
        creditAccountId: z.string().default('B75F0').exactOptional(),
      }),
    ),
  getApiCreditcontrolStoreconfig: oc.route({
    method: 'GET',
    path: '/api/creditcontrol/storeconfig',
    tags: ['Store Configuration'],
    summary: 'Retrieve store configuration',
    description: 'Get store configuration data.',
  }),
  putApiCreditcontrolStoreconfig: oc
    .route({
      method: 'PUT',
      path: '/api/creditcontrol/storeconfig',
      tags: ['Store Configuration'],
      summary: 'Create or change store configuration',
      description: 'Create or change store configuration data.',
    })
    .input(
      z
        .object({
          automaticCheckingAccountCreationEnabled: z.boolean().default(false),
          dailyInterestRate: z.string().default('0.6'),
          defaultCreditValue: z.string().default('150.0'),
          invoicePostponementLimit: z.string().default('2'),
          maxPostponementDays: z.string().default('3'),
          maxPreAuthorizationGrowthRate: z.string().default('0.1'),
          myCreditsEnabled: z.boolean().default(true),
          notificationsSettings: z
            .object({
              daysAfter: z
                .array(
                  z.object({ days: z.int().default(0), timeOfDay: z.string().default('12:00:00') }),
                )
                .exactOptional(),
              daysPrior: z
                .array(
                  z.object({ days: z.int().default(1), timeOfDay: z.string().default('16:00:00') }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          postponementEnabled: z.boolean().default(false),
          taxRate: z.string().default('0.4'),
          toleranceEnabled: z.boolean().default(true),
        })
        .meta({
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
}
