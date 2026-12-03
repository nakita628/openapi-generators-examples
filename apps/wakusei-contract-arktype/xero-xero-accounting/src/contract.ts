import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountsSchema,
  ActionsSchema,
  AllocationSchema,
  AllocationsSchema,
  AttachmentsSchema,
  BankTransactionSchema,
  BankTransactionsSchema,
  BankTransferDeleteSchema,
  BankTransfersSchema,
  BatchPaymentDeleteSchema,
  BatchPaymentSchema,
  BatchPaymentsSchema,
  BrandingThemesSchema,
  BudgetsSchema,
  CISOrgSettingsSchema,
  CISSettingsSchema,
  ContactGroupSchema,
  ContactGroupsSchema,
  ContactSchema,
  ContactsSchema,
  CreditNoteSchema,
  CreditNotesSchema,
  CurrenciesSchema,
  CurrencySchema,
  ExpenseClaimSchema,
  ExpenseClaimsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ImportSummaryObjectSchema,
  InvoiceRemindersSchema,
  InvoiceSchema,
  InvoicesSchema,
  ItemSchema,
  ItemsSchema,
  JournalsSchema,
  LinkedTransactionSchema,
  LinkedTransactionsSchema,
  ManualJournalSchema,
  ManualJournalsSchema,
  OnlineInvoicesSchema,
  OrganisationsSchema,
  OverpaymentsSchema,
  PaginationSchema,
  PaymentSchema,
  PaymentServiceSchema,
  PaymentServicesSchema,
  PaymentsSchema,
  PrepaymentsSchema,
  PurchaseOrderSchema,
  PurchaseOrdersSchema,
  QuoteSchema,
  QuotesSchema,
  ReceiptSchema,
  ReceiptsSchema,
  RepeatingInvoiceSchema,
  RepeatingInvoicesSchema,
  ReportWithRowsSchema,
  ReportsSchema,
  SetupSchema,
  TaxRatesSchema,
  TrackingCategoriesSchema,
  TrackingCategorySchema,
  TrackingOptionSchema,
  TrackingOptionsSchema,
  UsersSchema,
  ValidationErrorSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/Accounts',
      tags: ['Accounting'],
      summary: 'Retrieves the full chart of accounts',
      successDescription: 'Success - return response of type Accounts array with 0 to n Account',
    })
    .input(type({ 'where?': type('string'), 'order?': type('string') }))
    .output(AccountsSchema),
  putAccounts: oc
    .route({
      method: 'PUT',
      path: '/Accounts',
      tags: ['Accounting'],
      summary: 'Creates a new chart of accounts',
      successDescription:
        'Success - created new Account and return response of type Accounts array with new Account',
    })
    .input(AccountSchema)
    .output(AccountsSchema),
  getAccountsAccountID: oc
    .route({
      method: 'GET',
      path: '/Accounts/{AccountID}',
      tags: ['Accounting'],
      summary: 'Retrieves a single chart of accounts by using a unique account Id',
      successDescription: 'Success - return response of type Accounts array with one Account',
    })
    .input(type({ AccountID: type('string.uuid') }))
    .output(AccountsSchema),
  postAccountsAccountID: oc
    .route({
      method: 'POST',
      path: '/Accounts/{AccountID}',
      tags: ['Accounting'],
      summary: 'Updates a chart of accounts',
      successDescription:
        'Success - update existing Account and return response of type Accounts array with updated Account',
    })
    .input(type({ AccountID: type('string.uuid'), 'Accounts?': type(AccountSchema).array() }))
    .output(AccountsSchema),
  deleteAccountsAccountID: oc
    .route({
      method: 'DELETE',
      path: '/Accounts/{AccountID}',
      tags: ['Accounting'],
      summary: 'Deletes a chart of accounts',
      successDescription:
        'Success - delete existing Account and return response of type Accounts array with deleted Account',
    })
    .input(type({ AccountID: type('string.uuid') }))
    .output(AccountsSchema),
  getAccountsAccountIDAttachments: oc
    .route({
      method: 'GET',
      path: '/Accounts/{AccountID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific accounts by using a unique account Id',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(type({ AccountID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getAccountsAccountIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/Accounts/{AccountID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific account using a unique attachment Id',
      successDescription: 'Success - return response of attachment for Account as binary data',
    })
    .input(type({ AccountID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getAccountsAccountIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Accounts/{AccountID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves an attachment for a specific account by filename',
      successDescription: 'Success - return response of attachment for Account as binary data',
    })
    .input(type({ AccountID: type('string.uuid'), FileName: type('string') })),
  postAccountsAccountIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Accounts/{AccountID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates attachment on a specific account by filename',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(type({ AccountID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putAccountsAccountIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/Accounts/{AccountID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates an attachment on a specific account',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(type({ AccountID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getBatchPayments: oc
    .route({
      method: 'GET',
      path: '/BatchPayments',
      tags: ['Accounting'],
      summary: 'Retrieves either one or many batch payments for invoices',
      successDescription:
        'Success - return response of type BatchPayments array of BatchPayment objects',
    })
    .input(type({ 'where?': type('string'), 'order?': type('string') }))
    .output(BatchPaymentsSchema),
  postBatchPayments: oc
    .route({
      method: 'POST',
      path: '/BatchPayments',
      tags: ['Accounting'],
      summary: 'Updates a specific batch payment for invoices and credit notes',
      successDescription:
        'Success - return response of type BatchPayments array for updated BatchPayment',
    })
    .input(BatchPaymentDeleteSchema)
    .output(BatchPaymentsSchema),
  putBatchPayments: oc
    .route({
      method: 'PUT',
      path: '/BatchPayments',
      tags: ['Accounting'],
      summary: 'Creates one or many batch payments for invoices',
      successDescription:
        'Success - return response of type BatchPayments array of BatchPayment objects',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'BatchPayments?': type(BatchPaymentSchema).array(),
      }),
    )
    .output(BatchPaymentsSchema),
  getBatchPaymentsBatchPaymentID: oc
    .route({
      method: 'GET',
      path: '/BatchPayments/{BatchPaymentID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific batch payment using a unique batch payment Id',
      successDescription:
        'Success - return response of type BatchPayments array with matching batch payment Id',
    })
    .input(type({ BatchPaymentID: type('string.uuid') }))
    .output(BatchPaymentsSchema),
  postBatchPaymentsBatchPaymentID: oc
    .route({
      method: 'POST',
      path: '/BatchPayments/{BatchPaymentID}',
      tags: ['Accounting'],
      summary: 'Updates a specific batch payment for invoices and credit notes',
      successDescription:
        'Success - return response of type BatchPayments array for updated BatchPayment',
    })
    .input(
      type({
        BatchPaymentID: type('string.uuid'),
        Status: type('string').describe('The status of the batch payment.'),
      }),
    )
    .output(BatchPaymentsSchema),
  getBatchPaymentsBatchPaymentIDHistory: oc
    .route({
      method: 'GET',
      path: '/BatchPayments/{BatchPaymentID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history from a specific batch payment',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ BatchPaymentID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putBatchPaymentsBatchPaymentIDHistory: oc
    .route({
      method: 'PUT',
      path: '/BatchPayments/{BatchPaymentID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific batch payment',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        BatchPaymentID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getBankTransactions: oc
    .route({
      method: 'GET',
      path: '/BankTransactions',
      tags: ['Accounting'],
      summary: 'Retrieves any spent or received money transactions',
      successDescription:
        'Success - return response of type BankTransactions array with 0 to n BankTransaction',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'References?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(BankTransactionsSchema),
  postBankTransactions: oc
    .route({
      method: 'POST',
      path: '/BankTransactions',
      tags: ['Accounting'],
      summary: 'Updates or creates one or more spent or received money transaction',
      successDescription:
        'Success - return response of type BankTransactions array with new BankTransaction',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'BankTransactions?': type(BankTransactionSchema).array(),
      }),
    )
    .output(BankTransactionsSchema),
  putBankTransactions: oc
    .route({
      method: 'PUT',
      path: '/BankTransactions',
      tags: ['Accounting'],
      summary: 'Creates one or more spent or received money transaction',
      successDescription:
        'Success - return response of type BankTransactions array with new BankTransaction',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'BankTransactions?': type(BankTransactionSchema).array(),
      }),
    )
    .output(BankTransactionsSchema),
  getBankTransactionsBankTransactionID: oc
    .route({
      method: 'GET',
      path: '/BankTransactions/{BankTransactionID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a single spent or received money transaction by using a unique bank transaction Id',
      successDescription:
        'Success - return response of type BankTransactions array with a specific BankTransaction',
    })
    .input(
      type({
        BankTransactionID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(BankTransactionsSchema),
  postBankTransactionsBankTransactionID: oc
    .route({
      method: 'POST',
      path: '/BankTransactions/{BankTransactionID}',
      tags: ['Accounting'],
      summary: 'Updates a single spent or received money transaction',
      successDescription:
        'Success - return response of type BankTransactions array with updated BankTransaction',
    })
    .input(
      type({
        BankTransactionID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'BankTransactions?': type(BankTransactionSchema).array(),
      }),
    )
    .output(BankTransactionsSchema),
  getBankTransactionsBankTransactionIDAttachments: oc
    .route({
      method: 'GET',
      path: '/BankTransactions/{BankTransactionID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves any attachments from a specific bank transactions',
      successDescription:
        'Success - return response of type Attachments array with 0 to n Attachment',
    })
    .input(type({ BankTransactionID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getBankTransactionsBankTransactionIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/BankTransactions/{BankTransactionID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves specific attachments from a specific BankTransaction using a unique attachment Id',
      successDescription:
        'Success - return response of attachment for BankTransaction as binary data',
    })
    .input(type({ BankTransactionID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getBankTransactionsBankTransactionIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific bank transaction by filename',
      successDescription:
        'Success - return response of attachment for BankTransaction as binary data',
    })
    .input(type({ BankTransactionID: type('string.uuid'), FileName: type('string') })),
  postBankTransactionsBankTransactionIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific bank transaction by filename',
      successDescription: 'Success - return response of Attachments array of Attachment',
    })
    .input(type({ BankTransactionID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putBankTransactionsBankTransactionIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates an attachment for a specific bank transaction by filename',
      successDescription: 'Success - return response of Attachments array of Attachment',
    })
    .input(type({ BankTransactionID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getBankTransactionsBankTransactionIDHistory: oc
    .route({
      method: 'GET',
      path: '/BankTransactions/{BankTransactionID}/History',
      tags: ['Accounting'],
      summary:
        'Retrieves history from a specific bank transaction using a unique bank transaction Id',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ BankTransactionID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putBankTransactionsBankTransactionIDHistory: oc
    .route({
      method: 'PUT',
      path: '/BankTransactions/{BankTransactionID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific bank transactions',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        BankTransactionID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getBankTransfers: oc
    .route({
      method: 'GET',
      path: '/BankTransfers',
      tags: ['Accounting'],
      summary: 'Retrieves all bank transfers',
      successDescription: 'Success - return response of BankTransfers array of 0 to N BankTransfer',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BankTransfersSchema),
  postBankTransfers: oc
    .route({
      method: 'POST',
      path: '/BankTransfers',
      tags: ['Accounting'],
      summary: 'Deletes one or more bank transfers',
      successDescription:
        'Success - return response of BankTransfers array of deleted BankTransfer',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'BankTransfers?': type(BankTransferDeleteSchema).array(),
      }),
    )
    .output(BankTransfersSchema),
  putBankTransfers: oc
    .route({
      method: 'PUT',
      path: '/BankTransfers',
      tags: ['Accounting'],
      summary: 'Creates a bank transfer',
      successDescription: 'Success - return response of BankTransfers array of one BankTransfer',
    })
    .input(BankTransfersSchema)
    .output(BankTransfersSchema),
  getBankTransfersBankTransferID: oc
    .route({
      method: 'GET',
      path: '/BankTransfers/{BankTransferID}',
      tags: ['Accounting'],
      summary: 'Retrieves specific bank transfers by using a unique bank transfer Id',
      successDescription: 'Success - return response of BankTransfers array with one BankTransfer',
    })
    .input(type({ BankTransferID: type('string.uuid') }))
    .output(BankTransfersSchema),
  postBankTransfersBankTransferID: oc
    .route({
      method: 'POST',
      path: '/BankTransfers/{BankTransferID}',
      tags: ['Accounting'],
      summary: 'Deletes a specific bank transfer',
      successDescription:
        'Success - return response of BankTransfers array with one deleted BankTransfer',
    })
    .input(
      type({
        BankTransferID: type('string.uuid'),
        Status: type('string').describe('The status of the bank transfer.'),
      }),
    )
    .output(BankTransfersSchema),
  getBankTransfersBankTransferIDAttachments: oc
    .route({
      method: 'GET',
      path: '/BankTransfers/{BankTransferID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments from a specific bank transfer',
      successDescription:
        'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
    })
    .input(type({ BankTransferID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getBankTransfersBankTransferIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/BankTransfers/{BankTransferID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific bank transfer using a unique attachment ID',
      successDescription:
        'Success - return response of binary data from the Attachment to a Bank Transfer',
    })
    .input(type({ BankTransferID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getBankTransfersBankTransferIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment on a specific bank transfer by file name',
      successDescription:
        'Success - return response of binary data from the Attachment to a Bank Transfer',
    })
    .input(type({ BankTransferID: type('string.uuid'), FileName: type('string') })),
  postBankTransfersBankTransferIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
      tags: ['Accounting'],
      successDescription:
        'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
    })
    .input(type({ BankTransferID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putBankTransfersBankTransferIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
      tags: ['Accounting'],
      successDescription:
        'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
    })
    .input(type({ BankTransferID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getBankTransfersBankTransferIDHistory: oc
    .route({
      method: 'GET',
      path: '/BankTransfers/{BankTransferID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history from a specific bank transfer using a unique bank transfer Id',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ BankTransferID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putBankTransfersBankTransferIDHistory: oc
    .route({
      method: 'PUT',
      path: '/BankTransfers/{BankTransferID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific bank transfer',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        BankTransferID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getBrandingThemes: oc
    .route({
      method: 'GET',
      path: '/BrandingThemes',
      tags: ['Accounting'],
      summary: 'Retrieves all the branding themes',
      successDescription: 'Success - return response of type BrandingThemes',
    })
    .output(BrandingThemesSchema),
  getBrandingThemesBrandingThemeID: oc
    .route({
      method: 'GET',
      path: '/BrandingThemes/{BrandingThemeID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific branding theme using a unique branding theme Id',
      successDescription: 'Success - return response of type BrandingThemes with one BrandingTheme',
    })
    .input(type({ BrandingThemeID: type('string.uuid') }))
    .output(BrandingThemesSchema),
  getBrandingThemesBrandingThemeIDPaymentServices: oc
    .route({
      method: 'GET',
      path: '/BrandingThemes/{BrandingThemeID}/PaymentServices',
      tags: ['Accounting'],
      summary: 'Retrieves the payment services for a specific branding theme',
      successDescription:
        'Success - return response of type PaymentServices array with 0 to N PaymentService',
    })
    .input(type({ BrandingThemeID: type('string.uuid') }))
    .output(PaymentServicesSchema),
  postBrandingThemesBrandingThemeIDPaymentServices: oc
    .route({
      method: 'POST',
      path: '/BrandingThemes/{BrandingThemeID}/PaymentServices',
      tags: ['Accounting'],
      summary: 'Creates a new custom payment service for a specific branding theme',
      successDescription:
        'Success - return response of type PaymentServices array with newly created PaymentService',
    })
    .input(
      type({
        BrandingThemeID: type('string.uuid'),
        'PaymentServices?': type(PaymentServiceSchema).array(),
      }),
    )
    .output(PaymentServicesSchema),
  getBudgets: oc
    .route({
      method: 'GET',
      path: '/Budgets',
      tags: ['Accounting'],
      summary: 'Retrieve a list of budgets',
      successDescription: 'Success - return response of type Budgets array with 0 to N Budgets',
    })
    .input(
      type({
        'IDs?': type('unknown')
          .pipe((data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          })
          .to('string'),
        'DateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'DateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(BudgetsSchema),
  getBudgetsBudgetID: oc
    .route({
      method: 'GET',
      path: '/Budgets/{BudgetID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific budget, which includes budget lines',
      successDescription:
        'Success - return response of type Invoices array with specified Invoices',
    })
    .input(
      type({
        BudgetID: type('string.uuid'),
        'DateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'DateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(BudgetsSchema),
  getContacts: oc
    .route({
      method: 'GET',
      path: '/Contacts',
      tags: ['Accounting'],
      summary: 'Retrieves all contacts in a Xero organisation',
      successDescription: 'Success - return response of type Contacts array with 0 to N Contact',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'IDs?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'summaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'searchTerm?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContactsSchema),
  postContacts: oc
    .route({
      method: 'POST',
      path: '/Contacts',
      tags: ['Accounting'],
      summary: 'Updates or creates one or more contacts in a Xero organisation',
      successDescription:
        'Success - return response of type Contacts array with newly created Contact',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Contacts?': type(ContactSchema).array(),
      }),
    )
    .output(ContactsSchema),
  putContacts: oc
    .route({
      method: 'PUT',
      path: '/Contacts',
      tags: ['Accounting'],
      summary: 'Creates multiple contacts (bulk) in a Xero organisation',
      successDescription:
        'Success - return response of type Contacts array with newly created Contact',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Contacts?': type(ContactSchema).array(),
      }),
    )
    .output(ContactsSchema),
  getContactsContactNumber: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactNumber}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific contact by contact number in a Xero organisation',
      successDescription: 'Success - return response of type Contacts array with a unique Contact',
    })
    .input(type({ ContactNumber: type('string') }))
    .output(ContactsSchema),
  getContactsContactID: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific contacts in a Xero organisation using a unique contact Id',
      successDescription: 'Success - return response of type Contacts array with a unique Contact',
    })
    .input(type({ ContactID: type('string.uuid') }))
    .output(ContactsSchema),
  postContactsContactID: oc
    .route({
      method: 'POST',
      path: '/Contacts/{ContactID}',
      tags: ['Accounting'],
      summary: 'Updates a specific contact in a Xero organisation',
      successDescription:
        'Success - return response of type Contacts array with an updated Contact',
    })
    .input(
      type({
        ContactID: type('string.uuid'),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Contacts?': type(ContactSchema).array(),
      }),
    )
    .output(ContactsSchema),
  getContactsContactIDAttachments: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific contact in a Xero organisation',
      successDescription:
        'Success - return response of type Attachments array with 0 to N Attachment',
    })
    .input(type({ ContactID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getContactsContactIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific contact using a unique attachment Id',
      successDescription: 'Success - return response of attachment for Contact as binary data',
    })
    .input(type({ ContactID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getContactsContactIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific contact by file name',
      successDescription: 'Success - return response of attachment for Contact as binary data',
    })
    .input(type({ ContactID: type('string.uuid'), FileName: type('string') })),
  postContactsContactIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Contacts/{ContactID}/Attachments/{FileName}',
      tags: ['Accounting'],
      successDescription:
        'Success - return response of type Attachments array with an updated Attachment',
    })
    .input(type({ ContactID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putContactsContactIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/Contacts/{ContactID}/Attachments/{FileName}',
      tags: ['Accounting'],
      successDescription:
        'Success - return response of type Attachments array with an newly created Attachment',
    })
    .input(type({ ContactID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getContactsContactIDCISSettings: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}/CISSettings',
      tags: ['Accounting'],
      summary: 'Retrieves CIS settings for a specific contact in a Xero organisation',
      successDescription: 'Success - return response of type CISSettings for a specific Contact',
    })
    .input(type({ ContactID: type('string.uuid') }))
    .output(CISSettingsSchema),
  getContactsContactIDHistory: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history records for a specific contact',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ ContactID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putContactsContactIDHistory: oc
    .route({
      method: 'PUT',
      path: '/Contacts/{ContactID}/History',
      tags: ['Accounting'],
      summary: 'Creates a new history record for a specific contact',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        ContactID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getContactGroups: oc
    .route({
      method: 'GET',
      path: '/ContactGroups',
      tags: ['Accounting'],
      summary: 'Retrieves the contact Id and name of each contact group',
      successDescription: 'Success - return response of type Contact Groups array of Contact Group',
    })
    .input(type({ 'where?': type('string'), 'order?': type('string') }))
    .output(ContactGroupsSchema),
  putContactGroups: oc
    .route({
      method: 'PUT',
      path: '/ContactGroups',
      tags: ['Accounting'],
      summary: 'Creates a contact group',
      successDescription:
        'Success - return response of type Contact Groups array of newly created Contact Group',
    })
    .input(ContactGroupsSchema)
    .output(ContactGroupsSchema),
  getContactGroupsContactGroupID: oc
    .route({
      method: 'GET',
      path: '/ContactGroups/{ContactGroupID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific contact group by using a unique contact group Id',
      successDescription:
        'Success - return response of type Contact Groups array with a specific Contact Group',
    })
    .input(type({ ContactGroupID: type('string.uuid') }))
    .output(ContactGroupsSchema),
  postContactGroupsContactGroupID: oc
    .route({
      method: 'POST',
      path: '/ContactGroups/{ContactGroupID}',
      tags: ['Accounting'],
      summary: 'Updates a specific contact group',
      successDescription:
        'Success - return response of type Contact Groups array of updated Contact Group',
    })
    .input(
      type({
        ContactGroupID: type('string.uuid'),
        'ContactGroups?': type(ContactGroupSchema).array(),
      }),
    )
    .output(ContactGroupsSchema),
  putContactGroupsContactGroupIDContacts: oc
    .route({
      method: 'PUT',
      path: '/ContactGroups/{ContactGroupID}/Contacts',
      tags: ['Accounting'],
      summary: 'Creates contacts to a specific contact group',
      successDescription: 'Success - return response of type Contacts array of added Contacts',
    })
    .input(
      type({
        ContactGroupID: type('string.uuid'),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Contacts?': type(ContactSchema).array(),
      }),
    )
    .output(ContactsSchema),
  deleteContactGroupsContactGroupIDContacts: oc
    .route({
      method: 'DELETE',
      path: '/ContactGroups/{ContactGroupID}/Contacts',
      tags: ['Accounting'],
      summary: 'Deletes all contacts from a specific contact group',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(type({ ContactGroupID: type('string.uuid') })),
  deleteContactGroupsContactGroupIDContactsContactID: oc
    .route({
      method: 'DELETE',
      path: '/ContactGroups/{ContactGroupID}/Contacts/{ContactID}',
      tags: ['Accounting'],
      summary: 'Deletes a specific contact from a contact group using a unique contact Id',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(type({ ContactGroupID: type('string.uuid'), ContactID: type('string.uuid') })),
  getCreditNotes: oc
    .route({
      method: 'GET',
      path: '/CreditNotes',
      tags: ['Accounting'],
      summary: 'Retrieves any credit notes',
      successDescription: 'Success - return response of type Credit Notes array of CreditNote',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CreditNotesSchema),
  postCreditNotes: oc
    .route({
      method: 'POST',
      path: '/CreditNotes',
      tags: ['Accounting'],
      summary: 'Updates or creates one or more credit notes',
      successDescription:
        'Success - return response of type Credit Notes array of newly created CreditNote',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'CreditNotes?': type(CreditNoteSchema).array(),
      }),
    )
    .output(CreditNotesSchema),
  putCreditNotes: oc
    .route({
      method: 'PUT',
      path: '/CreditNotes',
      tags: ['Accounting'],
      summary: 'Creates a new credit note',
      successDescription:
        'Success - return response of type Credit Notes array of newly created CreditNote',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'CreditNotes?': type(CreditNoteSchema).array(),
      }),
    )
    .output(CreditNotesSchema),
  getCreditNotesCreditNoteID: oc
    .route({
      method: 'GET',
      path: '/CreditNotes/{CreditNoteID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific credit note using a unique credit note Id',
      successDescription:
        'Success - return response of type Credit Notes array with a unique CreditNote',
    })
    .input(
      type({
        CreditNoteID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CreditNotesSchema),
  postCreditNotesCreditNoteID: oc
    .route({
      method: 'POST',
      path: '/CreditNotes/{CreditNoteID}',
      tags: ['Accounting'],
      summary: 'Updates a specific credit note',
      successDescription:
        'Success - return response of type Credit Notes array with updated CreditNote',
    })
    .input(
      type({
        CreditNoteID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'CreditNotes?': type(CreditNoteSchema).array(),
      }),
    )
    .output(CreditNotesSchema),
  getCreditNotesCreditNoteIDAttachments: oc
    .route({
      method: 'GET',
      path: '/CreditNotes/{CreditNoteID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific credit notes',
      successDescription:
        'Success - return response of type Attachments array with all Attachment for specific Credit Note',
    })
    .input(type({ CreditNoteID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getCreditNotesCreditNoteIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/CreditNotes/{CreditNoteID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific credit note using a unique attachment Id',
      successDescription: 'Success - return response of attachment for Credit Note as binary data',
    })
    .input(type({ CreditNoteID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getCreditNotesCreditNoteIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment on a specific credit note by file name',
      successDescription: 'Success - return response of attachment for Credit Note as binary data',
    })
    .input(type({ CreditNoteID: type('string.uuid'), FileName: type('string') })),
  postCreditNotesCreditNoteIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates attachments on a specific credit note by file name',
      successDescription:
        'Success - return response of type Attachments array with updated Attachment for specific Credit Note',
    })
    .input(type({ CreditNoteID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putCreditNotesCreditNoteIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates an attachment for a specific credit note',
      successDescription:
        'Success - return response of type Attachments array with newly created Attachment for specific Credit Note',
    })
    .input(
      type({
        CreditNoteID: type('string.uuid'),
        FileName: type('string'),
        'IncludeOnline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AttachmentsSchema),
  getCreditNotesCreditNoteIDPdf: oc
    .route({
      method: 'GET',
      path: '/CreditNotes/{CreditNoteID}/pdf',
      tags: ['Accounting'],
      summary: 'Retrieves credit notes as PDF files',
      successDescription:
        'Success - return response of binary data from the Attachment to a Credit Note',
    })
    .input(type({ CreditNoteID: type('string.uuid') })),
  putCreditNotesCreditNoteIDAllocations: oc
    .route({
      method: 'PUT',
      path: '/CreditNotes/{CreditNoteID}/Allocations',
      tags: ['Accounting'],
      summary: 'Creates allocation for a specific credit note',
      successDescription:
        'Success - return response of type Allocations array with newly created Allocation for specific Credit Note',
    })
    .input(
      type({
        CreditNoteID: type('string.uuid'),
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Allocations?': type(AllocationSchema).array(),
      }),
    )
    .output(AllocationsSchema),
  deleteCreditNotesCreditNoteIDAllocationsAllocationID: oc
    .route({
      method: 'DELETE',
      path: '/CreditNotes/{CreditNoteID}/Allocations/{AllocationID}',
      tags: ['Accounting'],
      summary: 'Deletes an Allocation from a Credit Note',
      successDescription:
        'Success - return response of type Allocation with the isDeleted flag as true',
    })
    .input(type({ CreditNoteID: type('string.uuid'), AllocationID: type('string.uuid') }))
    .output(AllocationSchema),
  getCreditNotesCreditNoteIDHistory: oc
    .route({
      method: 'GET',
      path: '/CreditNotes/{CreditNoteID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific credit note',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ CreditNoteID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putCreditNotesCreditNoteIDHistory: oc
    .route({
      method: 'PUT',
      path: '/CreditNotes/{CreditNoteID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific credit note',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        CreditNoteID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getCurrencies: oc
    .route({
      method: 'GET',
      path: '/Currencies',
      tags: ['Accounting'],
      summary: 'Retrieves currencies for your Xero organisation',
      successDescription: 'Success - return response of type Currencies array with all Currencies',
    })
    .input(type({ 'where?': type('string'), 'order?': type('string') }))
    .output(CurrenciesSchema),
  putCurrencies: oc
    .route({
      method: 'PUT',
      path: '/Currencies',
      tags: ['Accounting'],
      summary: 'Create a new currency for a Xero organisation',
      successDescription:
        'Unsupported - return response incorrect exception, API is not able to create new Currency',
    })
    .input(CurrencySchema)
    .output(CurrenciesSchema),
  getExpenseClaims: oc
    .route({
      method: 'GET',
      path: '/ExpenseClaims',
      tags: ['Accounting'],
      summary: 'Retrieves expense claims',
      successDescription:
        'Success - return response of type ExpenseClaims array with all ExpenseClaims',
    })
    .input(type({ 'where?': type('string'), 'order?': type('string') }))
    .output(ExpenseClaimsSchema),
  putExpenseClaims: oc
    .route({
      method: 'PUT',
      path: '/ExpenseClaims',
      tags: ['Accounting'],
      summary: 'Creates expense claims',
      successDescription:
        'Success - return response of type ExpenseClaims array with newly created ExpenseClaim',
    })
    .input(ExpenseClaimsSchema)
    .output(ExpenseClaimsSchema),
  getExpenseClaimsExpenseClaimID: oc
    .route({
      method: 'GET',
      path: '/ExpenseClaims/{ExpenseClaimID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific expense claim using a unique expense claim Id',
      successDescription:
        'Success - return response of type ExpenseClaims array with specified ExpenseClaim',
    })
    .input(type({ ExpenseClaimID: type('string.uuid') }))
    .output(ExpenseClaimsSchema),
  postExpenseClaimsExpenseClaimID: oc
    .route({
      method: 'POST',
      path: '/ExpenseClaims/{ExpenseClaimID}',
      tags: ['Accounting'],
      summary: 'Updates a specific expense claims',
      successDescription:
        'Success - return response of type ExpenseClaims array with updated ExpenseClaim',
    })
    .input(
      type({
        ExpenseClaimID: type('string.uuid'),
        'ExpenseClaims?': type(ExpenseClaimSchema).array(),
      }),
    )
    .output(ExpenseClaimsSchema),
  getExpenseClaimsExpenseClaimIDHistory: oc
    .route({
      method: 'GET',
      path: '/ExpenseClaims/{ExpenseClaimID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific expense claim',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ ExpenseClaimID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putExpenseClaimsExpenseClaimIDHistory: oc
    .route({
      method: 'PUT',
      path: '/ExpenseClaims/{ExpenseClaimID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific expense claim',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        ExpenseClaimID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getInvoices: oc
    .route({
      method: 'GET',
      path: '/Invoices',
      tags: ['Accounting'],
      summary: 'Retrieves sales invoices or purchase bills',
      successDescription: 'Success - return response of type Invoices array with all Invoices',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'IDs?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        ),
        'InvoiceNumbers?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'ContactIDs?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        ),
        'Statuses?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdByMyApp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'summaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchTerm?': type('string'),
      }),
    )
    .output(InvoicesSchema),
  postInvoices: oc
    .route({
      method: 'POST',
      path: '/Invoices',
      tags: ['Accounting'],
      summary: 'Updates or creates one or more sales invoices or purchase bills',
      successDescription:
        'Success - return response of type Invoices array with newly created Invoice',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Invoices?': type(InvoiceSchema).array(),
      }),
    )
    .output(InvoicesSchema),
  putInvoices: oc
    .route({
      method: 'PUT',
      path: '/Invoices',
      tags: ['Accounting'],
      summary: 'Creates one or more sales invoices or purchase bills',
      successDescription:
        'Success - return response of type Invoices array with newly created Invoice',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Invoices?': type(InvoiceSchema).array(),
      }),
    )
    .output(InvoicesSchema),
  getInvoicesInvoiceID: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific sales invoice or purchase bill using a unique invoice Id',
      successDescription:
        'Success - return response of type Invoices array with specified Invoices',
    })
    .input(
      type({
        InvoiceID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InvoicesSchema),
  postInvoicesInvoiceID: oc
    .route({
      method: 'POST',
      path: '/Invoices/{InvoiceID}',
      tags: ['Accounting'],
      summary: 'Updates a specific sales invoices or purchase bills',
      successDescription: 'Success - return response of type Invoices array with updated Invoice',
    })
    .input(
      type({
        InvoiceID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Invoices?': type(InvoiceSchema).array(),
      }),
    )
    .output(InvoicesSchema),
  getInvoicesInvoiceIDPdf: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}/pdf',
      tags: ['Accounting'],
      summary: 'Retrieves invoices or purchase bills as PDF files',
      successDescription:
        'Success - return response of byte array pdf version of specified Invoices',
    })
    .input(type({ InvoiceID: type('string.uuid') })),
  getInvoicesInvoiceIDAttachments: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific invoice or purchase bill',
      successDescription:
        'Success - return response of type Attachments array of Attachments for specified Invoices',
    })
    .input(type({ InvoiceID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getInvoicesInvoiceIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific invoices or purchase bills by using a unique attachment Id',
      successDescription: 'Success - return response of attachment for Invoice as binary data',
    })
    .input(type({ InvoiceID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getInvoicesInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves an attachment from a specific invoice or purchase bill by filename',
      successDescription: 'Success - return response of attachment for Invoice as binary data',
    })
    .input(type({ InvoiceID: type('string.uuid'), FileName: type('string') })),
  postInvoicesInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates an attachment from a specific invoices or purchase bill by filename',
      successDescription:
        'Success - return response of type Attachments array with updated Attachment',
    })
    .input(type({ InvoiceID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putInvoicesInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates an attachment for a specific invoice or purchase bill by filename',
      successDescription:
        'Success - return response of type Attachments array with newly created Attachment',
    })
    .input(
      type({
        InvoiceID: type('string.uuid'),
        FileName: type('string'),
        'IncludeOnline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AttachmentsSchema),
  getInvoicesInvoiceIDOnlineInvoice: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}/OnlineInvoice',
      tags: ['Accounting'],
      summary: 'Retrieves a URL to an online invoice',
      successDescription:
        'Success - return response of type OnlineInvoice array with one OnlineInvoice',
    })
    .input(type({ InvoiceID: type('string.uuid') }))
    .output(OnlineInvoicesSchema),
  postInvoicesInvoiceIDEmail: oc
    .route({
      method: 'POST',
      path: '/Invoices/{InvoiceID}/Email',
      tags: ['Accounting'],
      summary: 'Sends a copy of a specific invoice to related contact via email',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(
      type({
        InvoiceID: type('string.uuid'),
        'Status?': type('string').describe(
          'Need at least one field to create an empty JSON payload',
        ),
      }),
    ),
  getInvoicesInvoiceIDHistory: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history records for a specific invoice',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ InvoiceID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putInvoicesInvoiceIDHistory: oc
    .route({
      method: 'PUT',
      path: '/Invoices/{InvoiceID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific invoice',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        InvoiceID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getInvoiceRemindersSettings: oc
    .route({
      method: 'GET',
      path: '/InvoiceReminders/Settings',
      tags: ['Accounting'],
      summary: 'Retrieves invoice reminder settings',
      successDescription: 'Success - return response of Invoice Reminders',
    })
    .output(InvoiceRemindersSchema),
  getItems: oc
    .route({
      method: 'GET',
      path: '/Items',
      tags: ['Accounting'],
      summary: 'Retrieves items',
      successDescription: 'Success - return response of type Items array with all Item',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ItemsSchema),
  postItems: oc
    .route({
      method: 'POST',
      path: '/Items',
      tags: ['Accounting'],
      summary: 'Updates or creates one or more items',
      successDescription: 'Success - return response of type Items array with newly created Item',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Items?': type(ItemSchema).array(),
      }),
    )
    .output(ItemsSchema),
  putItems: oc
    .route({
      method: 'PUT',
      path: '/Items',
      tags: ['Accounting'],
      summary: 'Creates one or more items',
      successDescription: 'Success - return response of type Items array with newly created Item',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Items?': type(ItemSchema).array(),
      }),
    )
    .output(ItemsSchema),
  getItemsItemID: oc
    .route({
      method: 'GET',
      path: '/Items/{ItemID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific item using a unique item Id',
      successDescription: 'Success - return response of type Items array with specified Item',
    })
    .input(
      type({
        ItemID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ItemsSchema),
  postItemsItemID: oc
    .route({
      method: 'POST',
      path: '/Items/{ItemID}',
      tags: ['Accounting'],
      summary: 'Updates a specific item',
      successDescription: 'Success - return response of type Items array with updated Item',
    })
    .input(
      type({
        ItemID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Items?': type(ItemSchema).array(),
      }),
    )
    .output(ItemsSchema),
  deleteItemsItemID: oc
    .route({
      method: 'DELETE',
      path: '/Items/{ItemID}',
      tags: ['Accounting'],
      summary: 'Deletes a specific item',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(type({ ItemID: type('string.uuid') })),
  getItemsItemIDHistory: oc
    .route({
      method: 'GET',
      path: '/Items/{ItemID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history for a specific item',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ ItemID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putItemsItemIDHistory: oc
    .route({
      method: 'PUT',
      path: '/Items/{ItemID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific item',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({ ItemID: type('string.uuid'), 'HistoryRecords?': type(HistoryRecordSchema).array() }),
    )
    .output(HistoryRecordsSchema),
  getJournals: oc
    .route({
      method: 'GET',
      path: '/Journals',
      tags: ['Accounting'],
      summary: 'Retrieves journals',
      successDescription: 'Success - return response of type Journals array with all Journals',
    })
    .input(
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(JournalsSchema),
  getJournalsJournalID: oc
    .route({
      method: 'GET',
      path: '/Journals/{JournalID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific journal using a unique journal Id.',
      successDescription: 'Success - return response of type Journals array with specified Journal',
    })
    .input(type({ JournalID: type('string.uuid') }))
    .output(JournalsSchema),
  getJournalsJournalNumber: oc
    .route({
      method: 'GET',
      path: '/Journals/{JournalNumber}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific journal using a unique journal number.',
      successDescription: 'Success - return response of type Journals array with specified Journal',
    })
    .input(
      type({
        JournalNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(JournalsSchema),
  getLinkedTransactions: oc
    .route({
      method: 'GET',
      path: '/LinkedTransactions',
      tags: ['Accounting'],
      summary: 'Retrieves linked transactions (billable expenses)',
      successDescription:
        'Success - return response of type LinkedTransactions array with all LinkedTransaction',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'LinkedTransactionID?': type('string.uuid'),
        'SourceTransactionID?': type('string.uuid'),
        'ContactID?': type('string.uuid'),
        'Status?': type('string'),
        'TargetTransactionID?': type('string.uuid'),
      }),
    )
    .output(LinkedTransactionsSchema),
  putLinkedTransactions: oc
    .route({
      method: 'PUT',
      path: '/LinkedTransactions',
      tags: ['Accounting'],
      summary: 'Creates linked transactions (billable expenses)',
      successDescription:
        'Success - return response of type LinkedTransactions array with newly created LinkedTransaction',
    })
    .input(LinkedTransactionSchema)
    .output(LinkedTransactionsSchema),
  getLinkedTransactionsLinkedTransactionID: oc
    .route({
      method: 'GET',
      path: '/LinkedTransactions/{LinkedTransactionID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific linked transaction (billable expenses) using a unique linked transaction Id',
      successDescription:
        'Success - return response of type LinkedTransactions array with a specified LinkedTransaction',
    })
    .input(type({ LinkedTransactionID: type('string.uuid') }))
    .output(LinkedTransactionsSchema),
  postLinkedTransactionsLinkedTransactionID: oc
    .route({
      method: 'POST',
      path: '/LinkedTransactions/{LinkedTransactionID}',
      tags: ['Accounting'],
      summary: 'Updates a specific linked transactions (billable expenses)',
      successDescription:
        'Success - return response of type LinkedTransactions array with updated LinkedTransaction',
    })
    .input(
      type({
        LinkedTransactionID: type('string.uuid'),
        'LinkedTransactions?': type(LinkedTransactionSchema).array(),
      }),
    )
    .output(LinkedTransactionsSchema),
  deleteLinkedTransactionsLinkedTransactionID: oc
    .route({
      method: 'DELETE',
      path: '/LinkedTransactions/{LinkedTransactionID}',
      tags: ['Accounting'],
      summary: 'Deletes a specific linked transactions (billable expenses)',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(type({ LinkedTransactionID: type('string.uuid') })),
  getManualJournals: oc
    .route({
      method: 'GET',
      path: '/ManualJournals',
      tags: ['Accounting'],
      summary: 'Retrieves manual journals',
      successDescription:
        'Success - return response of type ManualJournals array with a all ManualJournals',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ManualJournalsSchema),
  postManualJournals: oc
    .route({
      method: 'POST',
      path: '/ManualJournals',
      tags: ['Accounting'],
      summary: 'Updates or creates a single manual journal',
      successDescription:
        'Success - return response of type ManualJournals array with newly created ManualJournal',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'ManualJournals?': type(ManualJournalSchema).array(),
      }),
    )
    .output(ManualJournalsSchema),
  putManualJournals: oc
    .route({
      method: 'PUT',
      path: '/ManualJournals',
      tags: ['Accounting'],
      summary: 'Creates one or more manual journals',
      successDescription:
        'Success - return response of type ManualJournals array with newly created ManualJournal',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'ManualJournals?': type(ManualJournalSchema).array(),
      }),
    )
    .output(ManualJournalsSchema),
  getManualJournalsManualJournalID: oc
    .route({
      method: 'GET',
      path: '/ManualJournals/{ManualJournalID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific manual journal',
      successDescription:
        'Success - return response of type ManualJournals array with a specified ManualJournals',
    })
    .input(type({ ManualJournalID: type('string.uuid') }))
    .output(ManualJournalsSchema),
  postManualJournalsManualJournalID: oc
    .route({
      method: 'POST',
      path: '/ManualJournals/{ManualJournalID}',
      tags: ['Accounting'],
      summary: 'Updates a specific manual journal',
      successDescription:
        'Success - return response of type ManualJournals array with an updated ManualJournal',
    })
    .input(
      type({
        ManualJournalID: type('string.uuid'),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'ManualJournals?': type(ManualJournalSchema).array(),
      }),
    )
    .output(ManualJournalsSchema),
  getManualJournalsManualJournalIDAttachments: oc
    .route({
      method: 'GET',
      path: '/ManualJournals/{ManualJournalID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachment for a specific manual journal',
      successDescription:
        'Success - return response of type Attachments array with all Attachments for a ManualJournals',
    })
    .input(type({ ManualJournalID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getManualJournalsManualJournalIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/ManualJournals/{ManualJournalID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Allows you to retrieve a specific attachment from a specific manual journal using a unique attachment Id',
      successDescription:
        'Success - return response of attachment for Manual Journal as binary data',
    })
    .input(type({ ManualJournalID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getManualJournalsManualJournalIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific manual journal by file name',
      successDescription:
        'Success - return response of attachment for Manual Journal as binary data',
    })
    .input(type({ ManualJournalID: type('string.uuid'), FileName: type('string') })),
  postManualJournalsManualJournalIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific manual journal by file name',
      successDescription:
        'Success - return response of type Attachments array with an update Attachment for a ManualJournals',
    })
    .input(type({ ManualJournalID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putManualJournalsManualJournalIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates a specific attachment for a specific manual journal by file name',
      successDescription:
        'Success - return response of type Attachments array with a newly created Attachment for a ManualJournals',
    })
    .input(type({ ManualJournalID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getManualJournalsManualJournalIDHistory: oc
    .route({
      method: 'GET',
      path: '/ManualJournals/{ManualJournalID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history for a specific manual journal',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ ManualJournalID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putManualJournalsManualJournalIDHistory: oc
    .route({
      method: 'PUT',
      path: '/ManualJournals/{ManualJournalID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific manual journal',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        ManualJournalID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getOrganisation: oc
    .route({
      method: 'GET',
      path: '/Organisation',
      tags: ['Accounting'],
      summary: 'Retrieves Xero organisation details',
      successDescription:
        'Success - return response of type Organisation array with all Organisation',
    })
    .output(OrganisationsSchema),
  getOrganisationActions: oc
    .route({
      method: 'GET',
      path: '/Organisation/Actions',
      tags: ['Accounting'],
      summary:
        'Retrieves a list of the key actions your app has permission to perform in the connected Xero organisation.',
      successDescription: 'Success - return response of type Actions array with all key actions',
    })
    .output(ActionsSchema),
  getOrganisationOrganisationIDCISSettings: oc
    .route({
      method: 'GET',
      path: '/Organisation/{OrganisationID}/CISSettings',
      tags: ['Accounting'],
      summary: 'Retrieves the CIS settings for the Xero organistaion.',
      successDescription:
        'Success - return response of type Organisation array with specified Organisation',
    })
    .input(type({ OrganisationID: type('string.uuid') }))
    .output(CISOrgSettingsSchema),
  getOverpayments: oc
    .route({
      method: 'GET',
      path: '/Overpayments',
      tags: ['Accounting'],
      summary: 'Retrieves overpayments',
      successDescription:
        'Success - return response of type Overpayments array with all Overpayments',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'References?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(OverpaymentsSchema),
  getOverpaymentsOverpaymentID: oc
    .route({
      method: 'GET',
      path: '/Overpayments/{OverpaymentID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific overpayment using a unique overpayment Id',
      successDescription:
        'Success - return response of type Overpayments array with specified Overpayments',
    })
    .input(type({ OverpaymentID: type('string.uuid') }))
    .output(OverpaymentsSchema),
  putOverpaymentsOverpaymentIDAllocations: oc
    .route({
      method: 'PUT',
      path: '/Overpayments/{OverpaymentID}/Allocations',
      tags: ['Accounting'],
      summary: 'Creates a single allocation for a specific overpayment',
      successDescription:
        'Success - return response of type Allocations array with all Allocation for Overpayments',
    })
    .input(
      type({
        OverpaymentID: type('string.uuid'),
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Allocations?': type(AllocationSchema).array(),
      }),
    )
    .output(AllocationsSchema),
  deleteOverpaymentsOverpaymentIDAllocationsAllocationID: oc
    .route({
      method: 'DELETE',
      path: '/Overpayments/{OverpaymentID}/Allocations/{AllocationID}',
      tags: ['Accounting'],
      summary: 'Deletes an Allocation from an overpayment',
      successDescription:
        'Success - return response of type Allocation with the isDeleted flag as true',
    })
    .input(type({ OverpaymentID: type('string.uuid'), AllocationID: type('string.uuid') }))
    .output(AllocationSchema),
  getOverpaymentsOverpaymentIDHistory: oc
    .route({
      method: 'GET',
      path: '/Overpayments/{OverpaymentID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific overpayment',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ OverpaymentID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putOverpaymentsOverpaymentIDHistory: oc
    .route({
      method: 'PUT',
      path: '/Overpayments/{OverpaymentID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific overpayment',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        OverpaymentID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getPayments: oc
    .route({
      method: 'GET',
      path: '/Payments',
      tags: ['Accounting'],
      summary: 'Retrieves payments for invoices and credit notes',
      successDescription: 'Success - return response of type Payments array for all Payments',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaymentsSchema),
  postPayments: oc
    .route({
      method: 'POST',
      path: '/Payments',
      tags: ['Accounting'],
      summary: 'Creates a single payment for invoice or credit notes',
      successDescription:
        'Success - return response of type Payments array for newly created Payment',
    })
    .input(PaymentSchema)
    .output(PaymentsSchema),
  putPayments: oc
    .route({
      method: 'PUT',
      path: '/Payments',
      tags: ['Accounting'],
      summary: 'Creates multiple payments for invoices or credit notes',
      successDescription:
        'Success - return response of type Payments array for newly created Payment',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Payments?': type(PaymentSchema).array(),
      }),
    )
    .output(PaymentsSchema),
  getPaymentsPaymentID: oc
    .route({
      method: 'GET',
      path: '/Payments/{PaymentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific payment for invoices and credit notes using a unique payment Id',
      successDescription: 'Success - return response of type Payments array for specified Payment',
    })
    .input(type({ PaymentID: type('string.uuid') }))
    .output(PaymentsSchema),
  postPaymentsPaymentID: oc
    .route({
      method: 'POST',
      path: '/Payments/{PaymentID}',
      tags: ['Accounting'],
      summary: 'Updates a specific payment for invoices and credit notes',
      successDescription: 'Success - return response of type Payments array for updated Payment',
    })
    .input(
      type({
        PaymentID: type('string.uuid'),
        Status: type('string').describe('The status of the payment.'),
      }),
    )
    .output(PaymentsSchema),
  getPaymentsPaymentIDHistory: oc
    .route({
      method: 'GET',
      path: '/Payments/{PaymentID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific payment',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ PaymentID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putPaymentsPaymentIDHistory: oc
    .route({
      method: 'PUT',
      path: '/Payments/{PaymentID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific payment',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        PaymentID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getPaymentServices: oc
    .route({
      method: 'GET',
      path: '/PaymentServices',
      tags: ['Accounting'],
      summary: 'Retrieves payment services',
      successDescription:
        'Success - return response of type PaymentServices array for all PaymentService',
    })
    .output(PaymentServicesSchema),
  putPaymentServices: oc
    .route({
      method: 'PUT',
      path: '/PaymentServices',
      tags: ['Accounting'],
      summary: 'Creates a payment service',
      successDescription:
        'Success - return response of type PaymentServices array for newly created PaymentService',
    })
    .input(PaymentServicesSchema)
    .output(PaymentServicesSchema),
  getPrepayments: oc
    .route({
      method: 'GET',
      path: '/Prepayments',
      tags: ['Accounting'],
      summary: 'Retrieves prepayments',
      successDescription: 'Success - return response of type Prepayments array for all Prepayment',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'InvoiceNumbers?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'References?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(PrepaymentsSchema),
  getPrepaymentsPrepaymentID: oc
    .route({
      method: 'GET',
      path: '/Prepayments/{PrepaymentID}',
      tags: ['Accounting'],
      summary: 'Allows you to retrieve a specified prepayments',
      successDescription:
        'Success - return response of type Prepayments array for a specified Prepayment',
    })
    .input(type({ PrepaymentID: type('string.uuid') }))
    .output(PrepaymentsSchema),
  putPrepaymentsPrepaymentIDAllocations: oc
    .route({
      method: 'PUT',
      path: '/Prepayments/{PrepaymentID}/Allocations',
      tags: ['Accounting'],
      summary: 'Allows you to create an Allocation for prepayments',
      successDescription:
        'Success - return response of type Allocations array of Allocation for all Prepayment',
    })
    .input(
      type({
        PrepaymentID: type('string.uuid'),
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Allocations?': type(AllocationSchema).array(),
      }),
    )
    .output(AllocationsSchema),
  deletePrepaymentsPrepaymentIDAllocationsAllocationID: oc
    .route({
      method: 'DELETE',
      path: '/Prepayments/{PrepaymentID}/Allocations/{AllocationID}',
      tags: ['Accounting'],
      summary: 'Deletes an Allocation from a Prepayment',
      successDescription:
        'Success - return response of type Allocation with the isDeleted flag as true',
    })
    .input(type({ PrepaymentID: type('string.uuid'), AllocationID: type('string.uuid') }))
    .output(AllocationSchema),
  getPrepaymentsPrepaymentIDHistory: oc
    .route({
      method: 'GET',
      path: '/Prepayments/{PrepaymentID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history record for a specific prepayment',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ PrepaymentID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putPrepaymentsPrepaymentIDHistory: oc
    .route({
      method: 'PUT',
      path: '/Prepayments/{PrepaymentID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific prepayment',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        PrepaymentID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getPurchaseOrders: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders',
      tags: ['Accounting'],
      summary: 'Retrieves purchase orders',
      successDescription:
        'Success - return response of type PurchaseOrder array of all PurchaseOrder',
    })
    .input(
      type({
        'Status?': type("'DRAFT' | 'SUBMITTED' | 'AUTHORISED' | 'BILLED' | 'DELETED'"),
        'DateFrom?': type('string'),
        'DateTo?': type('string'),
        'order?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PurchaseOrdersSchema),
  postPurchaseOrders: oc
    .route({
      method: 'POST',
      path: '/PurchaseOrders',
      tags: ['Accounting'],
      summary: 'Updates or creates one or more purchase orders',
      successDescription:
        'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'PurchaseOrders?': type(PurchaseOrderSchema).array(),
      }),
    )
    .output(PurchaseOrdersSchema),
  putPurchaseOrders: oc
    .route({
      method: 'PUT',
      path: '/PurchaseOrders',
      tags: ['Accounting'],
      summary: 'Creates one or more purchase orders',
      successDescription:
        'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'PurchaseOrders?': type(PurchaseOrderSchema).array(),
      }),
    )
    .output(PurchaseOrdersSchema),
  getPurchaseOrdersPurchaseOrderIDPdf: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderID}/pdf',
      tags: ['Accounting'],
      summary: 'Retrieves specific purchase order as PDF files using a unique purchase order Id',
      successDescription:
        'Success - return response of byte array pdf version of specified Purchase Orders',
    })
    .input(type({ PurchaseOrderID: type('string.uuid') })),
  getPurchaseOrdersPurchaseOrderID: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific purchase order using a unique purchase order Id',
      successDescription:
        'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
    })
    .input(type({ PurchaseOrderID: type('string.uuid') }))
    .output(PurchaseOrdersSchema),
  postPurchaseOrdersPurchaseOrderID: oc
    .route({
      method: 'POST',
      path: '/PurchaseOrders/{PurchaseOrderID}',
      tags: ['Accounting'],
      summary: 'Updates a specific purchase order',
      successDescription:
        'Success - return response of type PurchaseOrder array for updated PurchaseOrder',
    })
    .input(
      type({
        PurchaseOrderID: type('string.uuid'),
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'PurchaseOrders?': type(PurchaseOrderSchema).array(),
      }),
    )
    .output(PurchaseOrdersSchema),
  getPurchaseOrdersPurchaseOrderNumber: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderNumber}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific purchase order using purchase order number',
      successDescription:
        'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
    })
    .input(type({ PurchaseOrderNumber: type('string') }))
    .output(PurchaseOrdersSchema),
  getPurchaseOrdersPurchaseOrderIDHistory: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history for a specific purchase order',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ PurchaseOrderID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putPurchaseOrdersPurchaseOrderIDHistory: oc
    .route({
      method: 'PUT',
      path: '/PurchaseOrders/{PurchaseOrderID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific purchase orders',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        PurchaseOrderID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getPurchaseOrdersPurchaseOrderIDAttachments: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific purchase order',
      successDescription: 'Success - return response of type Attachments array of Purchase Orders',
    })
    .input(type({ PurchaseOrderID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves specific attachment for a specific purchase order using a unique attachment Id',
      successDescription: 'Success - return response of attachment for Account as binary data',
    })
    .input(type({ PurchaseOrderID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getPurchaseOrdersPurchaseOrderIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment for a specific purchase order by filename',
      successDescription:
        'Success - return response of attachment for Purchase Order as binary data',
    })
    .input(type({ PurchaseOrderID: type('string.uuid'), FileName: type('string') })),
  postPurchaseOrdersPurchaseOrderIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment for a specific purchase order by filename',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(type({ PurchaseOrderID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putPurchaseOrdersPurchaseOrderIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates attachment for a specific purchase order',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(type({ PurchaseOrderID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getQuotes: oc
    .route({
      method: 'GET',
      path: '/Quotes',
      tags: ['Accounting'],
      summary: 'Retrieves sales quotes',
      successDescription: 'Success - return response of type quotes array with all quotes',
    })
    .input(
      type({
        'DateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'DateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ExpiryDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ExpiryDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ContactID?': type('string.uuid'),
        'Status?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order?': type('string'),
        'QuoteNumber?': type('string'),
      }),
    )
    .output(QuotesSchema),
  postQuotes: oc
    .route({
      method: 'POST',
      path: '/Quotes',
      tags: ['Accounting'],
      summary: 'Updates or creates one or more quotes',
      successDescription:
        'Success - return response of type Quotes array with updated or created Quote',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Quotes?': type(QuoteSchema).array(),
      }),
    )
    .output(QuotesSchema),
  putQuotes: oc
    .route({
      method: 'PUT',
      path: '/Quotes',
      tags: ['Accounting'],
      summary: 'Create one or more quotes',
      successDescription:
        'Success - return response of type Quotes with array with newly created Quote',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Quotes?': type(QuoteSchema).array(),
      }),
    )
    .output(QuotesSchema),
  getQuotesQuoteID: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific quote using a unique quote Id',
      successDescription: 'Success - return response of type Quotes array with specified Quote',
    })
    .input(type({ QuoteID: type('string.uuid') }))
    .output(QuotesSchema),
  postQuotesQuoteID: oc
    .route({
      method: 'POST',
      path: '/Quotes/{QuoteID}',
      tags: ['Accounting'],
      summary: 'Updates a specific quote',
      successDescription: 'Success - return response of type Quotes array with updated Quote',
    })
    .input(type({ QuoteID: type('string.uuid'), 'Quotes?': type(QuoteSchema).array() }))
    .output(QuotesSchema),
  getQuotesQuoteIDHistory: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific quote',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ QuoteID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putQuotesQuoteIDHistory: oc
    .route({
      method: 'PUT',
      path: '/Quotes/{QuoteID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific quote',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({ QuoteID: type('string.uuid'), 'HistoryRecords?': type(HistoryRecordSchema).array() }),
    )
    .output(HistoryRecordsSchema),
  getQuotesQuoteIDPdf: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}/pdf',
      tags: ['Accounting'],
      summary: 'Retrieves a specific quote as a PDF file using a unique quote Id',
      successDescription: 'Success - return response of byte array pdf version of specified Quotes',
    })
    .input(type({ QuoteID: type('string.uuid') })),
  getQuotesQuoteIDAttachments: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific quote',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(type({ QuoteID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getQuotesQuoteIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific quote using a unique attachment Id',
      successDescription: 'Success - return response of attachment for Quote as binary data',
    })
    .input(type({ QuoteID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getQuotesQuoteIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific quote by filename',
      successDescription: 'Success - return response of attachment for Quote as binary data',
    })
    .input(type({ QuoteID: type('string.uuid'), FileName: type('string') })),
  postQuotesQuoteIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Quotes/{QuoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific quote by filename',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(type({ QuoteID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putQuotesQuoteIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/Quotes/{QuoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates attachment for a specific quote',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(type({ QuoteID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getReceipts: oc
    .route({
      method: 'GET',
      path: '/Receipts',
      tags: ['Accounting'],
      summary: 'Retrieves draft expense claim receipts for any user',
      successDescription: 'Success - return response of type Receipts array for all Receipt',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ReceiptsSchema),
  putReceipts: oc
    .route({
      method: 'PUT',
      path: '/Receipts',
      tags: ['Accounting'],
      summary: 'Creates draft expense claim receipts for any user',
      successDescription:
        'Success - return response of type Receipts array for newly created Receipt',
    })
    .input(
      type({
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Receipts?': type(ReceiptSchema).array(),
      }),
    )
    .output(ReceiptsSchema),
  getReceiptsReceiptID: oc
    .route({
      method: 'GET',
      path: '/Receipts/{ReceiptID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific draft expense claim receipt by using a unique receipt Id',
      successDescription:
        'Success - return response of type Receipts array for a specified Receipt',
    })
    .input(
      type({
        ReceiptID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ReceiptsSchema),
  postReceiptsReceiptID: oc
    .route({
      method: 'POST',
      path: '/Receipts/{ReceiptID}',
      tags: ['Accounting'],
      summary: 'Updates a specific draft expense claim receipts',
      successDescription: 'Success - return response of type Receipts array for updated Receipt',
    })
    .input(
      type({
        ReceiptID: type('string.uuid'),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Receipts?': type(ReceiptSchema).array(),
      }),
    )
    .output(ReceiptsSchema),
  getReceiptsReceiptIDAttachments: oc
    .route({
      method: 'GET',
      path: '/Receipts/{ReceiptID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific expense claim receipt',
      successDescription:
        'Success - return response of type Attachments array of Attachments for a specified Receipt',
    })
    .input(type({ ReceiptID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getReceiptsReceiptIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/Receipts/{ReceiptID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachments from a specific expense claim receipts by using a unique attachment Id',
      successDescription: 'Success - return response of attachment for Receipt as binary data',
    })
    .input(type({ ReceiptID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getReceiptsReceiptIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific expense claim receipts by file name',
      successDescription: 'Success - return response of attachment for Receipt as binary data',
    })
    .input(type({ ReceiptID: type('string.uuid'), FileName: type('string') })),
  postReceiptsReceiptIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment on a specific expense claim receipts by file name',
      successDescription:
        'Success - return response of type Attachments array with updated Attachment for a specified Receipt',
    })
    .input(type({ ReceiptID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putReceiptsReceiptIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates an attachment on a specific expense claim receipts by file name',
      successDescription:
        'Success - return response of type Attachments array with newly created Attachment for a specified Receipt',
    })
    .input(type({ ReceiptID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getReceiptsReceiptIDHistory: oc
    .route({
      method: 'GET',
      path: '/Receipts/{ReceiptID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves a history record for a specific receipt',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ ReceiptID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putReceiptsReceiptIDHistory: oc
    .route({
      method: 'PUT',
      path: '/Receipts/{ReceiptID}/History',
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific receipt',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        ReceiptID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getRepeatingInvoices: oc
    .route({
      method: 'GET',
      path: '/RepeatingInvoices',
      tags: ['Accounting'],
      summary: 'Retrieves repeating invoices',
      successDescription:
        'Success - return response of type Repeating Invoices array for all Repeating Invoice',
    })
    .input(type({ 'where?': type('string'), 'order?': type('string') }))
    .output(RepeatingInvoicesSchema),
  postRepeatingInvoices: oc
    .route({
      method: 'POST',
      path: '/RepeatingInvoices',
      tags: ['Accounting'],
      summary: 'Creates or deletes one or more repeating invoice templates',
      successDescription:
        'Success - return response of type RepeatingInvoices array with newly created RepeatingInvoice',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
      }),
    )
    .output(RepeatingInvoicesSchema),
  putRepeatingInvoices: oc
    .route({
      method: 'PUT',
      path: '/RepeatingInvoices',
      tags: ['Accounting'],
      summary: 'Creates one or more repeating invoice templates',
      successDescription:
        'Success - return response of type RepeatingInvoices array with newly created RepeatingInvoice',
    })
    .input(
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
      }),
    )
    .output(RepeatingInvoicesSchema),
  getRepeatingInvoicesRepeatingInvoiceID: oc
    .route({
      method: 'GET',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific repeating invoice by using a unique repeating invoice Id',
      successDescription:
        'Success - return response of type Repeating Invoices array with a specified Repeating Invoice',
    })
    .input(type({ RepeatingInvoiceID: type('string.uuid') }))
    .output(RepeatingInvoicesSchema),
  postRepeatingInvoicesRepeatingInvoiceID: oc
    .route({
      method: 'POST',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}',
      tags: ['Accounting'],
      summary: 'Deletes a specific repeating invoice template',
      successDescription:
        'Success - return response of type RepeatingInvoices array with deleted Invoice',
    })
    .input(
      type({
        RepeatingInvoiceID: type('string.uuid'),
        'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
      }),
    )
    .output(RepeatingInvoicesSchema),
  getRepeatingInvoicesRepeatingInvoiceIDAttachments: oc
    .route({
      method: 'GET',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments from a specific repeating invoice',
      successDescription:
        'Success - return response of type Attachments array with all Attachments for a specified Repeating Invoice',
    })
    .input(type({ RepeatingInvoiceID: type('string.uuid') }))
    .output(AttachmentsSchema),
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific repeating invoice',
      successDescription:
        'Success - return response of attachment for Repeating Invoice as binary data',
    })
    .input(type({ RepeatingInvoiceID: type('string.uuid'), AttachmentID: type('string.uuid') })),
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific repeating invoices by file name',
      successDescription:
        'Success - return response of attachment for Repeating Invoice as binary data',
    })
    .input(type({ RepeatingInvoiceID: type('string.uuid'), FileName: type('string') })),
  postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific repeating invoices by file name',
      successDescription:
        'Success - return response of type Attachments array with specified Attachment for a specified Repeating Invoice',
    })
    .input(type({ RepeatingInvoiceID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates an attachment from a specific repeating invoices by file name',
      successDescription:
        'Success - return response of type Attachments array with updated Attachment for a specified Repeating Invoice',
    })
    .input(type({ RepeatingInvoiceID: type('string.uuid'), FileName: type('string') }))
    .output(AttachmentsSchema),
  getRepeatingInvoicesRepeatingInvoiceIDHistory: oc
    .route({
      method: 'GET',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history record for a specific repeating invoice',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(type({ RepeatingInvoiceID: type('string.uuid') }))
    .output(HistoryRecordsSchema),
  putRepeatingInvoicesRepeatingInvoiceIDHistory: oc
    .route({
      method: 'PUT',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/History',
      tags: ['Accounting'],
      summary: 'Creates a  history record for a specific repeating invoice',
      successDescription:
        'Success - return response of type HistoryRecords array of HistoryRecord objects',
    })
    .input(
      type({
        RepeatingInvoiceID: type('string.uuid'),
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema),
  getReportsTenNinetyNine: oc
    .route({
      method: 'GET',
      path: '/Reports/TenNinetyNine',
      tags: ['Accounting'],
      summary: 'Retrieve reports for 1099',
      successDescription: 'Success - return response of type Reports',
    })
    .input(type({ 'reportYear?': type('string') }))
    .output(ReportsSchema),
  getReportsAgedPayablesByContact: oc
    .route({
      method: 'GET',
      path: '/Reports/AgedPayablesByContact',
      tags: ['Accounting'],
      summary: 'Retrieves report for aged payables by contact',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .input(
      type({
        contactId: type('string.uuid'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(ReportWithRowsSchema),
  getReportsAgedReceivablesByContact: oc
    .route({
      method: 'GET',
      path: '/Reports/AgedReceivablesByContact',
      tags: ['Accounting'],
      summary: 'Retrieves report for aged receivables by contact',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .input(
      type({
        contactId: type('string.uuid'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(ReportWithRowsSchema),
  getReportsBalanceSheet: oc
    .route({
      method: 'GET',
      path: '/Reports/BalanceSheet',
      tags: ['Accounting'],
      summary: 'Retrieves report for balancesheet',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'periods?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeframe?': type("'MONTH' | 'QUARTER' | 'YEAR'"),
        'trackingOptionID1?': type('string'),
        'trackingOptionID2?': type('string'),
        'standardLayout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ReportWithRowsSchema),
  getReportsBankSummary: oc
    .route({
      method: 'GET',
      path: '/Reports/BankSummary',
      tags: ['Accounting'],
      summary: 'Retrieves report for bank summary',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .input(
      type({
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(ReportWithRowsSchema),
  getReportsReportID: oc
    .route({
      method: 'GET',
      path: '/Reports/{ReportID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific report using a unique ReportID',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .input(type({ ReportID: type('string') }))
    .output(ReportWithRowsSchema),
  getReportsBudgetSummary: oc
    .route({
      method: 'GET',
      path: '/Reports/BudgetSummary',
      tags: ['Accounting'],
      summary: 'Retrieves report for budget summary',
      successDescription: 'success- return a Report with Rows object',
    })
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'periods?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeframe?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ReportWithRowsSchema),
  getReportsExecutiveSummary: oc
    .route({
      method: 'GET',
      path: '/Reports/ExecutiveSummary',
      tags: ['Accounting'],
      summary: 'Retrieves report for executive summary',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(ReportWithRowsSchema),
  getReports: oc
    .route({
      method: 'GET',
      path: '/Reports',
      tags: ['Accounting'],
      summary: 'Retrieves a list of the organistaions unique reports that require a uuid to fetch',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .output(ReportWithRowsSchema),
  getReportsProfitAndLoss: oc
    .route({
      method: 'GET',
      path: '/Reports/ProfitAndLoss',
      tags: ['Accounting'],
      summary: 'Retrieves report for profit and loss',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .input(
      type({
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'periods?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeframe?': type("'MONTH' | 'QUARTER' | 'YEAR'"),
        'trackingCategoryID?': type('string'),
        'trackingCategoryID2?': type('string'),
        'trackingOptionID?': type('string'),
        'trackingOptionID2?': type('string'),
        'standardLayout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ReportWithRowsSchema),
  getReportsTrialBalance: oc
    .route({
      method: 'GET',
      path: '/Reports/TrialBalance',
      tags: ['Accounting'],
      summary: 'Retrieves report for trial balance',
      successDescription: 'Success - return response of type ReportWithRows',
    })
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ReportWithRowsSchema),
  postSetup: oc
    .route({
      method: 'POST',
      path: '/Setup',
      tags: ['Accounting'],
      summary: 'Sets the chart of accounts, the conversion date and conversion balances',
      successDescription: 'Success - returns a summary of the chart of accounts updates',
    })
    .input(SetupSchema)
    .output(ImportSummaryObjectSchema),
  getTaxRates: oc
    .route({
      method: 'GET',
      path: '/TaxRates',
      tags: ['Accounting'],
      summary: 'Retrieves tax rates',
      successDescription: 'Success - return response of type TaxRates array with TaxRates',
    })
    .input(type({ 'where?': type('string'), 'order?': type('string') }))
    .output(TaxRatesSchema),
  postTaxRates: oc
    .route({
      method: 'POST',
      path: '/TaxRates',
      tags: ['Accounting'],
      summary: 'Updates tax rates',
      successDescription: 'Success - return response of type TaxRates array updated TaxRate',
    })
    .input(TaxRatesSchema)
    .output(TaxRatesSchema),
  putTaxRates: oc
    .route({
      method: 'PUT',
      path: '/TaxRates',
      tags: ['Accounting'],
      summary: 'Creates one or more tax rates',
      successDescription: 'Success - return response of type TaxRates array newly created TaxRate',
    })
    .input(TaxRatesSchema)
    .output(TaxRatesSchema),
  getTaxRatesTaxType: oc
    .route({
      method: 'GET',
      path: '/TaxRates/{TaxType}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific tax rate according to given TaxType code',
      successDescription: 'Success - return response of type TaxRates array with one TaxRate',
    })
    .input(type({ TaxType: type('string') }))
    .output(TaxRatesSchema),
  getTrackingCategories: oc
    .route({
      method: 'GET',
      path: '/TrackingCategories',
      tags: ['Accounting'],
      summary: 'Retrieves tracking categories and options',
      successDescription:
        'Success - return response of type TrackingCategories array of TrackingCategory',
    })
    .input(
      type({
        'where?': type('string'),
        'order?': type('string'),
        'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TrackingCategoriesSchema),
  putTrackingCategories: oc
    .route({
      method: 'PUT',
      path: '/TrackingCategories',
      tags: ['Accounting'],
      summary: 'Create tracking categories',
      successDescription:
        'Success - return response of type TrackingCategories array of newly created TrackingCategory',
    })
    .input(TrackingCategorySchema)
    .output(TrackingCategoriesSchema),
  getTrackingCategoriesTrackingCategoryID: oc
    .route({
      method: 'GET',
      path: '/TrackingCategories/{TrackingCategoryID}',
      tags: ['Accounting'],
      summary:
        'Retrieves specific tracking categories and options using a unique tracking category Id',
      successDescription:
        'Success - return response of type TrackingCategories array of specified TrackingCategory',
    })
    .input(type({ TrackingCategoryID: type('string.uuid') }))
    .output(TrackingCategoriesSchema),
  postTrackingCategoriesTrackingCategoryID: oc
    .route({
      method: 'POST',
      path: '/TrackingCategories/{TrackingCategoryID}',
      tags: ['Accounting'],
      summary: 'Updates a specific tracking category',
      successDescription:
        'Success - return response of type TrackingCategories array of updated TrackingCategory',
    })
    .input(
      type({
        TrackingCategoryID: type('string.uuid'),
        'TrackingOptionID?': type('string.uuid').describe(
          'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
        ),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the tracking category e.g. Department, Region (max length = 100)'),
        'Option?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The option name of the tracking option e.g. East, West (max length = 100)'),
        'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
          'The status of a tracking category',
        ),
        'Options?': type(TrackingOptionSchema).array().describe('See Tracking Options'),
      }),
    )
    .output(TrackingCategoriesSchema),
  deleteTrackingCategoriesTrackingCategoryID: oc
    .route({
      method: 'DELETE',
      path: '/TrackingCategories/{TrackingCategoryID}',
      tags: ['Accounting'],
      summary: 'Deletes a specific tracking category',
      successDescription:
        'Success - return response of type TrackingCategories array of deleted TrackingCategory',
    })
    .input(type({ TrackingCategoryID: type('string.uuid') }))
    .output(TrackingCategoriesSchema),
  putTrackingCategoriesTrackingCategoryIDOptions: oc
    .route({
      method: 'PUT',
      path: '/TrackingCategories/{TrackingCategoryID}/Options',
      tags: ['Accounting'],
      summary: 'Creates options for a specific tracking category',
      successDescription:
        'Success - return response of type TrackingOptions array of options for a specified category',
    })
    .input(
      type({
        TrackingCategoryID: type('string.uuid'),
        'TrackingOptionID?': type('string.uuid').describe(
          'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
        ),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the tracking option e.g. Marketing, East (max length = 100)'),
        'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
          'The status of a tracking option',
        ),
      }),
    )
    .output(TrackingOptionsSchema),
  postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: oc
    .route({
      method: 'POST',
      path: '/TrackingCategories/{TrackingCategoryID}/Options/{TrackingOptionID}',
      tags: ['Accounting'],
      summary: 'Updates a specific option for a specific tracking category',
      successDescription:
        'Success - return response of type TrackingOptions array of options for a specified category',
    })
    .input(
      type({
        TrackingCategoryID: type('string.uuid'),
        TrackingOptionID: type('string.uuid'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the tracking option e.g. Marketing, East (max length = 100)'),
        'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
          'The status of a tracking option',
        ),
      }),
    )
    .output(TrackingOptionsSchema),
  deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: oc
    .route({
      method: 'DELETE',
      path: '/TrackingCategories/{TrackingCategoryID}/Options/{TrackingOptionID}',
      tags: ['Accounting'],
      summary: 'Deletes a specific option for a specific tracking category',
      successDescription:
        'Success - return response of type TrackingOptions array of remaining options for a specified category',
    })
    .input(type({ TrackingCategoryID: type('string.uuid'), TrackingOptionID: type('string.uuid') }))
    .output(TrackingOptionsSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/Users',
      tags: ['Accounting'],
      summary: 'Retrieves users',
      successDescription: 'Success - return response of type Users array of all User',
    })
    .input(type({ 'where?': type('string'), 'order?': type('string') }))
    .output(UsersSchema),
  getUsersUserID: oc
    .route({
      method: 'GET',
      path: '/Users/{UserID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific user',
      successDescription: 'Success - return response of type Users array of specified User',
    })
    .input(type({ UserID: type('string.uuid') }))
    .output(UsersSchema),
}
