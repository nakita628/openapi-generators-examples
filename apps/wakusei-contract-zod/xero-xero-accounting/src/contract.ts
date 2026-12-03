import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
    .input(z.object({ AccountID: z.uuid() }))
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
    .input(z.object({ AccountID: z.uuid(), Accounts: z.array(AccountSchema).exactOptional() }))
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
    .input(z.object({ AccountID: z.uuid() }))
    .output(AccountsSchema),
  getAccountsAccountIDAttachments: oc
    .route({
      method: 'GET',
      path: '/Accounts/{AccountID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific accounts by using a unique account Id',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(z.object({ AccountID: z.uuid() }))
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
    .input(z.object({ AccountID: z.uuid(), AttachmentID: z.uuid() })),
  getAccountsAccountIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Accounts/{AccountID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves an attachment for a specific account by filename',
      successDescription: 'Success - return response of attachment for Account as binary data',
    })
    .input(z.object({ AccountID: z.uuid(), FileName: z.string() })),
  postAccountsAccountIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Accounts/{AccountID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates attachment on a specific account by filename',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(z.object({ AccountID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema),
  putAccountsAccountIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/Accounts/{AccountID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates an attachment on a specific account',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(z.object({ AccountID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        BatchPayments: z.array(BatchPaymentSchema).exactOptional(),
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
    .input(z.object({ BatchPaymentID: z.uuid() }))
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
      z.object({
        BatchPaymentID: z.uuid(),
        Status: z
          .string()
          .default('DELETED')
          .meta({ description: 'The status of the batch payment.' }),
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
    .input(z.object({ BatchPaymentID: z.uuid() }))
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
      z.object({
        BatchPaymentID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        References: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        BankTransactions: z.array(BankTransactionSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        BankTransactions: z.array(BankTransactionSchema).exactOptional(),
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
      z.object({
        BankTransactionID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        BankTransactionID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        BankTransactions: z.array(BankTransactionSchema).exactOptional(),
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
    .input(z.object({ BankTransactionID: z.uuid() }))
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
    .input(z.object({ BankTransactionID: z.uuid(), AttachmentID: z.uuid() })),
  getBankTransactionsBankTransactionIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific bank transaction by filename',
      successDescription:
        'Success - return response of attachment for BankTransaction as binary data',
    })
    .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() })),
  postBankTransactionsBankTransactionIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific bank transaction by filename',
      successDescription: 'Success - return response of Attachments array of Attachment',
    })
    .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema),
  putBankTransactionsBankTransactionIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates an attachment for a specific bank transaction by filename',
      successDescription: 'Success - return response of Attachments array of Attachment',
    })
    .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ BankTransactionID: z.uuid() }))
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
      z.object({
        BankTransactionID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        BankTransfers: z.array(BankTransferDeleteSchema).exactOptional(),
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
    .input(z.object({ BankTransferID: z.uuid() }))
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
      z.object({
        BankTransferID: z.uuid(),
        Status: z
          .string()
          .default('DELETED')
          .meta({ description: 'The status of the bank transfer.' }),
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
    .input(z.object({ BankTransferID: z.uuid() }))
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
    .input(z.object({ BankTransferID: z.uuid(), AttachmentID: z.uuid() })),
  getBankTransfersBankTransferIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment on a specific bank transfer by file name',
      successDescription:
        'Success - return response of binary data from the Attachment to a Bank Transfer',
    })
    .input(z.object({ BankTransferID: z.uuid(), FileName: z.string() })),
  postBankTransfersBankTransferIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
      tags: ['Accounting'],
      successDescription:
        'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
    })
    .input(z.object({ BankTransferID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema),
  putBankTransfersBankTransferIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
      tags: ['Accounting'],
      successDescription:
        'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
    })
    .input(z.object({ BankTransferID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ BankTransferID: z.uuid() }))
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
      z.object({
        BankTransferID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
    .input(z.object({ BrandingThemeID: z.uuid() }))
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
    .input(z.object({ BrandingThemeID: z.uuid() }))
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
      z.object({
        BrandingThemeID: z.uuid(),
        PaymentServices: z.array(PaymentServiceSchema).exactOptional(),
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
      z.object({
        IDs: z
          .preprocess((val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          }, z.string())
          .exactOptional(),
        DateTo: z.iso.date().exactOptional(),
        DateFrom: z.iso.date().exactOptional(),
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
      z.object({
        BudgetID: z.uuid(),
        DateTo: z.iso.date().exactOptional(),
        DateFrom: z.iso.date().exactOptional(),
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        IDs: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includeArchived: z.stringbool().exactOptional(),
        summaryOnly: z.stringbool().default(false).exactOptional(),
        searchTerm: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Contacts: z.array(ContactSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Contacts: z.array(ContactSchema).exactOptional(),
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
    .input(z.object({ ContactNumber: z.string() }))
    .output(ContactsSchema),
  getContactsContactID: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific contacts in a Xero organisation using a unique contact Id',
      successDescription: 'Success - return response of type Contacts array with a unique Contact',
    })
    .input(z.object({ ContactID: z.uuid() }))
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
      z.object({
        ContactID: z.uuid(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Contacts: z.array(ContactSchema).exactOptional(),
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
    .input(z.object({ ContactID: z.uuid() }))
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
    .input(z.object({ ContactID: z.uuid(), AttachmentID: z.uuid() })),
  getContactsContactIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific contact by file name',
      successDescription: 'Success - return response of attachment for Contact as binary data',
    })
    .input(z.object({ ContactID: z.uuid(), FileName: z.string() })),
  postContactsContactIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Contacts/{ContactID}/Attachments/{FileName}',
      tags: ['Accounting'],
      successDescription:
        'Success - return response of type Attachments array with an updated Attachment',
    })
    .input(z.object({ ContactID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema),
  putContactsContactIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/Contacts/{ContactID}/Attachments/{FileName}',
      tags: ['Accounting'],
      successDescription:
        'Success - return response of type Attachments array with an newly created Attachment',
    })
    .input(z.object({ ContactID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema),
  getContactsContactIDCISSettings: oc
    .route({
      method: 'GET',
      path: '/Contacts/{ContactID}/CISSettings',
      tags: ['Accounting'],
      summary: 'Retrieves CIS settings for a specific contact in a Xero organisation',
      successDescription: 'Success - return response of type CISSettings for a specific Contact',
    })
    .input(z.object({ ContactID: z.uuid() }))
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
    .input(z.object({ ContactID: z.uuid() }))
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
      z.object({
        ContactID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
    .input(z.object({ ContactGroupID: z.uuid() }))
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
      z.object({
        ContactGroupID: z.uuid(),
        ContactGroups: z.array(ContactGroupSchema).exactOptional(),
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
      z.object({
        ContactGroupID: z.uuid(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Contacts: z.array(ContactSchema).exactOptional(),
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
    .input(z.object({ ContactGroupID: z.uuid() })),
  deleteContactGroupsContactGroupIDContactsContactID: oc
    .route({
      method: 'DELETE',
      path: '/ContactGroups/{ContactGroupID}/Contacts/{ContactID}',
      tags: ['Accounting'],
      summary: 'Deletes a specific contact from a contact group using a unique contact Id',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(z.object({ ContactGroupID: z.uuid(), ContactID: z.uuid() })),
  getCreditNotes: oc
    .route({
      method: 'GET',
      path: '/CreditNotes',
      tags: ['Accounting'],
      summary: 'Retrieves any credit notes',
      successDescription: 'Success - return response of type Credit Notes array of CreditNote',
    })
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        CreditNotes: z.array(CreditNoteSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        CreditNotes: z.array(CreditNoteSchema).exactOptional(),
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
      z.object({
        CreditNoteID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        CreditNoteID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        CreditNotes: z.array(CreditNoteSchema).exactOptional(),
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
    .input(z.object({ CreditNoteID: z.uuid() }))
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
    .input(z.object({ CreditNoteID: z.uuid(), AttachmentID: z.uuid() })),
  getCreditNotesCreditNoteIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment on a specific credit note by file name',
      successDescription: 'Success - return response of attachment for Credit Note as binary data',
    })
    .input(z.object({ CreditNoteID: z.uuid(), FileName: z.string() })),
  postCreditNotesCreditNoteIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates attachments on a specific credit note by file name',
      successDescription:
        'Success - return response of type Attachments array with updated Attachment for specific Credit Note',
    })
    .input(z.object({ CreditNoteID: z.uuid(), FileName: z.string() }))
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
      z.object({
        CreditNoteID: z.uuid(),
        FileName: z.string(),
        IncludeOnline: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ CreditNoteID: z.uuid() })),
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
      z.object({
        CreditNoteID: z.uuid(),
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        Allocations: z.array(AllocationSchema).exactOptional(),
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
    .input(z.object({ CreditNoteID: z.uuid(), AllocationID: z.uuid() }))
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
    .input(z.object({ CreditNoteID: z.uuid() }))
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
      z.object({
        CreditNoteID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
    .input(z.object({ ExpenseClaimID: z.uuid() }))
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
      z.object({
        ExpenseClaimID: z.uuid(),
        ExpenseClaims: z.array(ExpenseClaimSchema).exactOptional(),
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
    .input(z.object({ ExpenseClaimID: z.uuid() }))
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
      z.object({
        ExpenseClaimID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        IDs: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            ),
          )
          .exactOptional(),
        InvoiceNumbers: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        ContactIDs: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            ),
          )
          .exactOptional(),
        Statuses: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includeArchived: z.stringbool().exactOptional(),
        createdByMyApp: z.stringbool().exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        summaryOnly: z.stringbool().default(false).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        allowBackorders: z.stringbool().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Invoices: z.array(InvoiceSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        allowBackorders: z.stringbool().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Invoices: z.array(InvoiceSchema).exactOptional(),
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
      z.object({
        InvoiceID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        InvoiceID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        allowBackorders: z.stringbool().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Invoices: z.array(InvoiceSchema).exactOptional(),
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
    .input(z.object({ InvoiceID: z.uuid() })),
  getInvoicesInvoiceIDAttachments: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific invoice or purchase bill',
      successDescription:
        'Success - return response of type Attachments array of Attachments for specified Invoices',
    })
    .input(z.object({ InvoiceID: z.uuid() }))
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
    .input(z.object({ InvoiceID: z.uuid(), AttachmentID: z.uuid() })),
  getInvoicesInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves an attachment from a specific invoice or purchase bill by filename',
      successDescription: 'Success - return response of attachment for Invoice as binary data',
    })
    .input(z.object({ InvoiceID: z.uuid(), FileName: z.string() })),
  postInvoicesInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates an attachment from a specific invoices or purchase bill by filename',
      successDescription:
        'Success - return response of type Attachments array with updated Attachment',
    })
    .input(z.object({ InvoiceID: z.uuid(), FileName: z.string() }))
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
      z.object({
        InvoiceID: z.uuid(),
        FileName: z.string(),
        IncludeOnline: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ InvoiceID: z.uuid() }))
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
      z.object({
        InvoiceID: z.uuid(),
        Status: z
          .string()
          .meta({ description: 'Need at least one field to create an empty JSON payload' })
          .exactOptional(),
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
    .input(z.object({ InvoiceID: z.uuid() }))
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
      z.object({
        InvoiceID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Items: z.array(ItemSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Items: z.array(ItemSchema).exactOptional(),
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
      z.object({
        ItemID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        ItemID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Items: z.array(ItemSchema).exactOptional(),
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
    .input(z.object({ ItemID: z.uuid() })),
  getItemsItemIDHistory: oc
    .route({
      method: 'GET',
      path: '/Items/{ItemID}/History',
      tags: ['Accounting'],
      summary: 'Retrieves history for a specific item',
      successDescription:
        'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
    })
    .input(z.object({ ItemID: z.uuid() }))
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
      z.object({ ItemID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        paymentsOnly: z.stringbool().exactOptional(),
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
    .input(z.object({ JournalID: z.uuid() }))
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
      z.object({
        JournalNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        LinkedTransactionID: z.uuid().exactOptional(),
        SourceTransactionID: z.uuid().exactOptional(),
        ContactID: z.uuid().exactOptional(),
        Status: z.string().exactOptional(),
        TargetTransactionID: z.uuid().exactOptional(),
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
    .input(z.object({ LinkedTransactionID: z.uuid() }))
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
      z.object({
        LinkedTransactionID: z.uuid(),
        LinkedTransactions: z.array(LinkedTransactionSchema).exactOptional(),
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
    .input(z.object({ LinkedTransactionID: z.uuid() })),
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        ManualJournals: z.array(ManualJournalSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        ManualJournals: z.array(ManualJournalSchema).exactOptional(),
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
    .input(z.object({ ManualJournalID: z.uuid() }))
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
      z.object({
        ManualJournalID: z.uuid(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        ManualJournals: z.array(ManualJournalSchema).exactOptional(),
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
    .input(z.object({ ManualJournalID: z.uuid() }))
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
    .input(z.object({ ManualJournalID: z.uuid(), AttachmentID: z.uuid() })),
  getManualJournalsManualJournalIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific manual journal by file name',
      successDescription:
        'Success - return response of attachment for Manual Journal as binary data',
    })
    .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() })),
  postManualJournalsManualJournalIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific manual journal by file name',
      successDescription:
        'Success - return response of type Attachments array with an update Attachment for a ManualJournals',
    })
    .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ ManualJournalID: z.uuid() }))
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
      z.object({
        ManualJournalID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
    .input(z.object({ OrganisationID: z.uuid() }))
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        References: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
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
    .input(z.object({ OverpaymentID: z.uuid() }))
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
      z.object({
        OverpaymentID: z.uuid(),
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        Allocations: z.array(AllocationSchema).exactOptional(),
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
    .input(z.object({ OverpaymentID: z.uuid(), AllocationID: z.uuid() }))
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
    .input(z.object({ OverpaymentID: z.uuid() }))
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
      z.object({
        OverpaymentID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Payments: z.array(PaymentSchema).exactOptional(),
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
    .input(z.object({ PaymentID: z.uuid() }))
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
      z.object({
        PaymentID: z.uuid(),
        Status: z.string().default('DELETED').meta({ description: 'The status of the payment.' }),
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
    .input(z.object({ PaymentID: z.uuid() }))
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
      z.object({
        PaymentID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        InvoiceNumbers: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        References: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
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
    .input(z.object({ PrepaymentID: z.uuid() }))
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
      z.object({
        PrepaymentID: z.uuid(),
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        Allocations: z.array(AllocationSchema).exactOptional(),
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
    .input(z.object({ PrepaymentID: z.uuid(), AllocationID: z.uuid() }))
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
    .input(z.object({ PrepaymentID: z.uuid() }))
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
      z.object({
        PrepaymentID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
      z.object({
        Status: z.enum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']).exactOptional(),
        DateFrom: z.string().exactOptional(),
        DateTo: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        PurchaseOrders: z.array(PurchaseOrderSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        PurchaseOrders: z.array(PurchaseOrderSchema).exactOptional(),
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
    .input(z.object({ PurchaseOrderID: z.uuid() })),
  getPurchaseOrdersPurchaseOrderID: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific purchase order using a unique purchase order Id',
      successDescription:
        'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
    })
    .input(z.object({ PurchaseOrderID: z.uuid() }))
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
      z.object({
        PurchaseOrderID: z.uuid(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        PurchaseOrders: z.array(PurchaseOrderSchema).exactOptional(),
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
    .input(z.object({ PurchaseOrderNumber: z.string() }))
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
    .input(z.object({ PurchaseOrderID: z.uuid() }))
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
      z.object({
        PurchaseOrderID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
    .input(z.object({ PurchaseOrderID: z.uuid() }))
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
    .input(z.object({ PurchaseOrderID: z.uuid(), AttachmentID: z.uuid() })),
  getPurchaseOrdersPurchaseOrderIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment for a specific purchase order by filename',
      successDescription:
        'Success - return response of attachment for Purchase Order as binary data',
    })
    .input(z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() })),
  postPurchaseOrdersPurchaseOrderIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment for a specific purchase order by filename',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema),
  putPurchaseOrdersPurchaseOrderIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates attachment for a specific purchase order',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() }))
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
      z.object({
        DateFrom: z.iso.date().exactOptional(),
        DateTo: z.iso.date().exactOptional(),
        ExpiryDateFrom: z.iso.date().exactOptional(),
        ExpiryDateTo: z.iso.date().exactOptional(),
        ContactID: z.uuid().exactOptional(),
        Status: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order: z.string().exactOptional(),
        QuoteNumber: z.string().exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        Quotes: z.array(QuoteSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        Quotes: z.array(QuoteSchema).exactOptional(),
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
    .input(z.object({ QuoteID: z.uuid() }))
    .output(QuotesSchema),
  postQuotesQuoteID: oc
    .route({
      method: 'POST',
      path: '/Quotes/{QuoteID}',
      tags: ['Accounting'],
      summary: 'Updates a specific quote',
      successDescription: 'Success - return response of type Quotes array with updated Quote',
    })
    .input(z.object({ QuoteID: z.uuid(), Quotes: z.array(QuoteSchema).exactOptional() }))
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
    .input(z.object({ QuoteID: z.uuid() }))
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
      z.object({ QuoteID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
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
    .input(z.object({ QuoteID: z.uuid() })),
  getQuotesQuoteIDAttachments: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}/Attachments',
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific quote',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(z.object({ QuoteID: z.uuid() }))
    .output(AttachmentsSchema),
  getQuotesQuoteIDAttachmentsAttachmentID: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}/Attachments/{AttachmentID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific quote using a unique attachment Id',
      successDescription: 'Success - return response of attachment for Quote as binary data',
    })
    .input(z.object({ QuoteID: z.uuid(), AttachmentID: z.uuid() })),
  getQuotesQuoteIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Quotes/{QuoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific quote by filename',
      successDescription: 'Success - return response of attachment for Quote as binary data',
    })
    .input(z.object({ QuoteID: z.uuid(), FileName: z.string() })),
  postQuotesQuoteIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Quotes/{QuoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific quote by filename',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(z.object({ QuoteID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema),
  putQuotesQuoteIDAttachmentsFileName: oc
    .route({
      method: 'PUT',
      path: '/Quotes/{QuoteID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Creates attachment for a specific quote',
      successDescription: 'Success - return response of type Attachments array of Attachment',
    })
    .input(z.object({ QuoteID: z.uuid(), FileName: z.string() }))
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Receipts: z.array(ReceiptSchema).exactOptional(),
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
      z.object({
        ReceiptID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        ReceiptID: z.uuid(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Receipts: z.array(ReceiptSchema).exactOptional(),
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
    .input(z.object({ ReceiptID: z.uuid() }))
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
    .input(z.object({ ReceiptID: z.uuid(), AttachmentID: z.uuid() })),
  getReceiptsReceiptIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific expense claim receipts by file name',
      successDescription: 'Success - return response of attachment for Receipt as binary data',
    })
    .input(z.object({ ReceiptID: z.uuid(), FileName: z.string() })),
  postReceiptsReceiptIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment on a specific expense claim receipts by file name',
      successDescription:
        'Success - return response of type Attachments array with updated Attachment for a specified Receipt',
    })
    .input(z.object({ ReceiptID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ ReceiptID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ ReceiptID: z.uuid() }))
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
      z.object({
        ReceiptID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        RepeatingInvoices: z.array(RepeatingInvoiceSchema).exactOptional(),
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
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        RepeatingInvoices: z.array(RepeatingInvoiceSchema).exactOptional(),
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
    .input(z.object({ RepeatingInvoiceID: z.uuid() }))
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
      z.object({
        RepeatingInvoiceID: z.uuid(),
        RepeatingInvoices: z.array(RepeatingInvoiceSchema).exactOptional(),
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
    .input(z.object({ RepeatingInvoiceID: z.uuid() }))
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
    .input(z.object({ RepeatingInvoiceID: z.uuid(), AttachmentID: z.uuid() })),
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'GET',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific repeating invoices by file name',
      successDescription:
        'Success - return response of attachment for Repeating Invoice as binary data',
    })
    .input(z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() })),
  postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: oc
    .route({
      method: 'POST',
      path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific repeating invoices by file name',
      successDescription:
        'Success - return response of type Attachments array with specified Attachment for a specified Repeating Invoice',
    })
    .input(z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() }))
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
    .input(z.object({ RepeatingInvoiceID: z.uuid() }))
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
      z.object({
        RepeatingInvoiceID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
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
    .input(z.object({ reportYear: z.string().exactOptional() }))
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
      z.object({
        contactId: z.uuid(),
        date: z.iso.date().exactOptional(),
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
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
      z.object({
        contactId: z.uuid(),
        date: z.iso.date().exactOptional(),
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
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
      z.object({
        date: z.iso.date().exactOptional(),
        periods: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
        trackingOptionID1: z.string().exactOptional(),
        trackingOptionID2: z.string().exactOptional(),
        standardLayout: z.stringbool().exactOptional(),
        paymentsOnly: z.stringbool().exactOptional(),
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
      z.object({ fromDate: z.iso.date().exactOptional(), toDate: z.iso.date().exactOptional() }),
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
    .input(z.object({ ReportID: z.string() }))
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
      z.object({
        date: z.iso.date().exactOptional(),
        periods: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeframe: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ date: z.iso.date().exactOptional() }))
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
      z.object({
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
        periods: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
        trackingCategoryID: z.string().exactOptional(),
        trackingCategoryID2: z.string().exactOptional(),
        trackingOptionID: z.string().exactOptional(),
        trackingOptionID2: z.string().exactOptional(),
        standardLayout: z.stringbool().exactOptional(),
        paymentsOnly: z.stringbool().exactOptional(),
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
      z.object({
        date: z.iso.date().exactOptional(),
        paymentsOnly: z.stringbool().exactOptional(),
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
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
    .input(z.object({ TaxType: z.string() }))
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        includeArchived: z.stringbool().exactOptional(),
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
    .input(z.object({ TrackingCategoryID: z.uuid() }))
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
      z.object({
        TrackingCategoryID: z.uuid(),
        TrackingOptionID: z
          .uuid()
          .meta({
            description:
              'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
          })
          .exactOptional(),
        Name: z
          .string()
          .max(100)
          .meta({
            description:
              'The name of the tracking category e.g. Department, Region (max length = 100)',
          })
          .exactOptional(),
        Option: z
          .string()
          .max(100)
          .meta({
            description:
              'The option name of the tracking option e.g. East, West (max length = 100)',
          })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
          .meta({ description: 'The status of a tracking category' })
          .exactOptional(),
        Options: z
          .array(TrackingOptionSchema)
          .meta({ description: 'See Tracking Options' })
          .exactOptional(),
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
    .input(z.object({ TrackingCategoryID: z.uuid() }))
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
      z.object({
        TrackingCategoryID: z.uuid(),
        TrackingOptionID: z
          .uuid()
          .meta({
            description:
              'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
          })
          .exactOptional(),
        Name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
          })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
          .meta({ description: 'The status of a tracking option' })
          .exactOptional(),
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
      z.object({
        TrackingCategoryID: z.uuid(),
        TrackingOptionID: z.uuid(),
        Name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
          })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
          .meta({ description: 'The status of a tracking option' })
          .exactOptional(),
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
    .input(z.object({ TrackingCategoryID: z.uuid(), TrackingOptionID: z.uuid() }))
    .output(TrackingOptionsSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/Users',
      tags: ['Accounting'],
      summary: 'Retrieves users',
      successDescription: 'Success - return response of type Users array of all User',
    })
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
    .output(UsersSchema),
  getUsersUserID: oc
    .route({
      method: 'GET',
      path: '/Users/{UserID}',
      tags: ['Accounting'],
      summary: 'Retrieves a specific user',
      successDescription: 'Success - return response of type Users array of specified User',
    })
    .input(z.object({ UserID: z.uuid() }))
    .output(UsersSchema),
}
