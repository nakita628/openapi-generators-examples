import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcEntryDtoSchema,
  AccountTranDtoSchema,
  AcudfValueDtoSchema,
  BankAccountDtoSchema,
  BatchItemBankAccountDtoSchema,
  BatchItemCashPaymentDtoSchema,
  BatchItemCashReceiptDtoSchema,
  BatchItemCustomerDtoSchema,
  BatchItemPaymentDtoSchema,
  BatchItemProductDtoSchema,
  BatchItemPurchaseDtoSchema,
  BatchItemQuoteDtoSchema,
  BatchItemSaleRepsDtoSchema,
  BatchItemSalesEntryDtoSchema,
  BatchItemSalesInvoiceCreditNoteDtoSchema,
  BatchItemSupplierDtoSchema,
  CashPaymentDtoSchema,
  CashReceiptDtoSchema,
  CompanyOptionDtoSchema,
  CompanySetupConfigViewModelSchema,
  CustomerDtoSchema,
  EFTBankDtoSchema,
  EmailQuoteDtoSchema,
  EmailStatementDtoSchema,
  FinancialYearDtoSchema,
  OwnerOpeningBalanceDtoSchema,
  OwnerOpeningBalanceInPeriodsDtoSchema,
  PageResultAccountDtoSchema,
  PageResultAnalysisCategoryDtoSchema,
  PageResultBankAccountQueryDtoSchema,
  PageResultBookTranTypeDtoSchema,
  PageResultCashPaymentQueryDtoSchema,
  PageResultCashReceiptQueryDtoSchema,
  PageResultCategoryTypeDtoSchema,
  PageResultCompanySettingDtoSchema,
  PageResultCustomerQueryDtoSchema,
  PageResultOwnerTypeDtoSchema,
  PageResultOwnerTypeGroupDtoSchema,
  PageResultPaymentQueryDtoSchema,
  PageResultProductDtoSchema,
  PageResultPurchaseQueryDtoSchema,
  PageResultQuoteDtoSchema,
  PageResultSaleRepsDtoSchema,
  PageResultSalesCreditNoteQueryDtoSchema,
  PageResultSalesEntryQueryDtoSchema,
  PageResultSalesInvoiceQueryDtoSchema,
  PageResultSalesQueryDtoSchema,
  PageResultSupplierQueryDtoSchema,
  PageResultUserDefinedFieldDtoSchema,
  PageResultVatAnalysisTypeDtoSchema,
  PageResultVatCategoryDtoSchema,
  PageResultVatRateDtoSchema,
  PageResultVatTypeDtoSchema,
  PaymentDtoSchema,
  ProductDtoSchema,
  ProductTranDtoSchema,
  PurchaseDtoSchema,
  QuoteDtoSchema,
  QuoteGeneratingInvoiceDtoSchema,
  QuoteProductTransDtoSchema,
  SaleRepsDtoSchema,
  SalesEntryDtoSchema,
  SalesInvoiceCreditNoteDtoSchema,
  SalesInvoiceEmailInfoDtoSchema,
  SupplierDtoSchema,
  VatEntryDtoSchema,
  VatRatesByVatCategoryDtoSchema,
} from '../components'

export const getV1Accounts = os
  .route({
    method: 'GET',
    path: '/v1/accounts',
    tags: ['Accounts'],
    summary:
      'Returns a list of company\'s Accounts. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
  })
  .output(PageResultAccountDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AnalysisCategories = os
  .route({
    method: 'GET',
    path: '/v1/analysisCategories',
    tags: ['AnalysisCategories'],
    summary:
      'Returns a list of company\'s Analysis Categories. Supports OData querying protocol.\r\nFiltering is allowed by "categoryTypeId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
  })
  .output(PageResultAnalysisCategoryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BankAccounts = os
  .route({
    method: 'GET',
    path: '/v1/bankAccounts',
    tags: ['BankAccounts'],
    summary:
      'Returns a list of company\'s Bank Account. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "acCode" fields.',
  })
  .output(PageResultBankAccountQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BankAccounts = os
  .route({
    method: 'POST',
    path: '/v1/bankAccounts',
    tags: ['BankAccounts'],
    summary: 'Creates a new Bank Account.',
  })
  .input(BankAccountDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BankAccountsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/bankAccounts/batch',
    tags: ['BankAccounts'],
    summary: 'Processes a batch of Bank Accounts.',
  })
  .input(z.array(BatchItemBankAccountDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BankAccountsId = os
  .route({
    method: 'GET',
    path: '/v1/bankAccounts/{id}',
    tags: ['BankAccounts'],
    summary: 'Returns information about a single Bank Account.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(BankAccountDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BankAccountsId = os
  .route({
    method: 'PUT',
    path: '/v1/bankAccounts/{id}',
    tags: ['BankAccounts'],
    summary: 'Updates an existing Bank Account.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      accountName: z.string().exactOptional(),
      accountNumber: z.string().exactOptional(),
      address: z.array(z.string()).exactOptional(),
      bankFeedSource: z.int32().exactOptional(),
      businessIdentifierCodes: z.string().exactOptional(),
      categoryId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      creditorScheme: z.string().exactOptional(),
      details: z.string().exactOptional(),
      internationalBankAccountNumber: z.string().exactOptional(),
      isDefaultBank: z.boolean().exactOptional(),
      lastChq: z.string().exactOptional(),
      nominalAcCode: z.string().exactOptional(),
      oBalance: z.number().exactOptional(),
      sortCode: z.string().exactOptional(),
      timestamp: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BankAccountsId = os
  .route({
    method: 'DELETE',
    path: '/v1/bankAccounts/{id}',
    tags: ['BankAccounts'],
    summary: 'Removes an existing Bank Account.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BookTranTypes = os
  .route({
    method: 'GET',
    path: '/v1/bookTranTypes',
    tags: ['BookTranTypes'],
    summary:
      'Returns a list of global Book Transactions\' Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultBookTranTypeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CashPayments = os
  .route({
    method: 'GET',
    path: '/v1/cashPayments',
    tags: ['CashPayments'],
    summary:
      'Returns a list of company\'s Cash Payments. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultCashPaymentQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CashPayments = os
  .route({
    method: 'POST',
    path: '/v1/cashPayments',
    tags: ['CashPayments'],
    summary: 'Creates a new Cash Payment.',
  })
  .input(CashPaymentDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CashPaymentsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/cashPayments/batch',
    tags: ['CashPayments'],
    summary: 'Processes a batch of Cash Payments.',
  })
  .input(z.array(BatchItemCashPaymentDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CashPaymentsId = os
  .route({
    method: 'GET',
    path: '/v1/cashPayments/{id}',
    tags: ['CashPayments'],
    summary: 'Returns information about a single Cash Payment.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(CashPaymentDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CashPaymentsId = os
  .route({
    method: 'PUT',
    path: '/v1/cashPayments/{id}',
    tags: ['CashPayments'],
    summary: 'Updates an existing Cash Payment.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      acEntries: z.array(AcEntryDtoSchema).exactOptional(),
      bankAccountCode: z.string().exactOptional(),
      bankAccountId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      bookTranTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customFields: z.array(AcudfValueDtoSchema).exactOptional(),
      detailCollection: z.array(z.string()).exactOptional(),
      discount: z.number().exactOptional(),
      entryDate: z.iso.datetime({ offset: true }).exactOptional(),
      ledger: z.number().exactOptional(),
      lodgement: z.number().exactOptional(),
      note: z.string().exactOptional(),
      plaidTransactionId: z.string().exactOptional(),
      procDate: z.iso.datetime({ offset: true }).exactOptional(),
      supplierId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      timestamp: z.string().exactOptional(),
      total: z.number().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CashPaymentsId = os
  .route({
    method: 'DELETE',
    path: '/v1/cashPayments/{id}',
    tags: ['CashPayments'],
    summary: 'Removes an existing Cash Payment.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CashReceipts = os
  .route({
    method: 'GET',
    path: '/v1/cashReceipts',
    tags: ['CashReceipts'],
    summary:
      'Returns a list of company\'s Cash Receipts. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultCashReceiptQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CashReceipts = os
  .route({
    method: 'POST',
    path: '/v1/cashReceipts',
    tags: ['CashReceipts'],
    summary: 'Creates a new Cash Receipt.',
  })
  .input(CashReceiptDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CashReceiptsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/cashReceipts/batch',
    tags: ['CashReceipts'],
    summary: 'Processes a batch of Cash Receipts.',
  })
  .input(z.array(BatchItemCashReceiptDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CashReceiptsId = os
  .route({
    method: 'GET',
    path: '/v1/cashReceipts/{id}',
    tags: ['CashReceipts'],
    summary: 'Returns information about a single Cash Receipt.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(CashReceiptDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CashReceiptsId = os
  .route({
    method: 'PUT',
    path: '/v1/cashReceipts/{id}',
    tags: ['CashReceipts'],
    summary: 'Updates an existing Cash Receipt.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      acEntries: z.array(AcEntryDtoSchema).exactOptional(),
      bookTranTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customFields: z.array(AcudfValueDtoSchema).exactOptional(),
      customerId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      detailCollection: z.array(z.string()).exactOptional(),
      discount: z.number().exactOptional(),
      entryDate: z.iso.datetime({ offset: true }).exactOptional(),
      ledger: z.number().exactOptional(),
      note: z.string().exactOptional(),
      plaidTransactionId: z.string().exactOptional(),
      procDate: z.iso.datetime({ offset: true }).exactOptional(),
      timestamp: z.string().exactOptional(),
      total: z.number().exactOptional(),
      unallocated: z.number().exactOptional(),
      vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
      vatTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CashReceiptsId = os
  .route({
    method: 'DELETE',
    path: '/v1/cashReceipts/{id}',
    tags: ['CashReceipts'],
    summary: 'Removes an existing Cash Receipt.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CategoryTypes = os
  .route({
    method: 'GET',
    path: '/v1/categoryTypes',
    tags: ['CategoryTypes'],
    summary:
      'Returns a list of company\'s Category Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultCategoryTypeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanySettings = os
  .route({
    method: 'GET',
    path: '/v1/companySettings',
    tags: ['CompanySettings'],
    summary:
      'Returns a list of company settings. Supports OData querying protocol.\r\nFiltering is forbidden.',
  })
  .output(PageResultCompanySettingDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanySetupConfig = os
  .route({
    method: 'GET',
    path: '/v1/companySetupConfig',
    tags: ['CompanySetupConfig'],
    summary: 'Returns the company configuration settings.',
  })
  .output(CompanySetupConfigViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanySetupConfigGetCompanyOptions = os
  .route({
    method: 'GET',
    path: '/v1/companySetupConfig/getCompanyOptions',
    tags: ['CompanySetupConfig'],
    summary: 'Returns the company option setting.',
  })
  .output(CompanyOptionDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanySetupConfigGetFinancialYear = os
  .route({
    method: 'GET',
    path: '/v1/companySetupConfig/getFinancialYear',
    tags: ['CompanySetupConfig'],
    summary: 'Returns the financial year.',
  })
  .output(FinancialYearDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Customers = os
  .route({
    method: 'GET',
    path: '/v1/customers',
    tags: ['Customers'],
    summary:
      'Returns a list of company\'s Customers. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
  })
  .output(PageResultCustomerQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Customers = os
  .route({
    method: 'POST',
    path: '/v1/customers',
    tags: ['Customers'],
    summary: 'Creates a new Customer.',
  })
  .input(CustomerDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersBatch = os
  .route({
    method: 'PUT',
    path: '/v1/customers/batch',
    tags: ['Customers'],
    summary: 'Processes a batch of Customers.',
  })
  .input(z.array(BatchItemCustomerDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersId = os
  .route({
    method: 'GET',
    path: '/v1/customers/{id}',
    tags: ['Customers'],
    summary:
      "Returns information about a single Customer. You may specify that Customer's ledger balance should be calculated.",
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      needBalance: z.stringbool().exactOptional(),
    }),
  )
  .output(CustomerDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersId = os
  .route({
    method: 'PUT',
    path: '/v1/customers/{id}',
    tags: ['Customers'],
    summary: 'Updates an existing Customer.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      accountName: z.string().exactOptional(),
      accountNumber: z.string().exactOptional(),
      additionalEmails: z.array(z.string()).exactOptional(),
      address: z.array(z.string()).exactOptional(),
      authCode: z.string().exactOptional(),
      bank: EFTBankDtoSchema.exactOptional(),
      businessIdentifierCode: z.string().exactOptional(),
      code: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      delivery: z.array(z.string()).exactOptional(),
      eFTReference: z.string().exactOptional(),
      email: z.string().exactOptional(),
      fax: z.string().exactOptional(),
      internationalBankAccountNumber: z.string().exactOptional(),
      ledgerBalance: z.number().exactOptional(),
      mobile: z.string().exactOptional(),
      name: z.string().exactOptional(),
      openingBalance: OwnerOpeningBalanceInPeriodsDtoSchema.exactOptional(),
      openingBalances: z.array(OwnerOpeningBalanceDtoSchema).exactOptional(),
      ourCode: z.string().exactOptional(),
      ownerTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      phone: z.string().exactOptional(),
      timestamp: z.string().exactOptional(),
      vatAnalysisTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      vatReg: z.string().exactOptional(),
      vatType: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersId = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{id}',
    tags: ['Customers'],
    summary: 'Removes an existing Customer.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersItemIdAccountTrans = os
  .route({
    method: 'GET',
    path: '/v1/customers/{itemId}/accountTrans',
    tags: ['Customers'],
    summary: "Returns a list of Customer's account transactions.",
  })
  .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(AccountTranDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersItemIdOpeningBalance = os
  .route({
    method: 'GET',
    path: '/v1/customers/{itemId}/openingBalance',
    tags: ['Customers'],
    summary:
      "Returns a Customer's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
  })
  .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
  .output(OwnerOpeningBalanceInPeriodsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersItemIdOpeningBalanceList = os
  .route({
    method: 'GET',
    path: '/v1/customers/{itemId}/openingBalanceList',
    tags: ['Customers'],
    summary: "Returns a list of Customer's opening balance transactions.",
  })
  .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(OwnerOpeningBalanceDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersItemIdQuotes = os
  .route({
    method: 'GET',
    path: '/v1/customers/{itemId}/quotes',
    tags: ['Customers'],
    summary: "Returns a list of Customer's quotes.",
  })
  .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(QuoteDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailSendEmailStatement = os
  .route({
    method: 'POST',
    path: '/v1/email/sendEmailStatement',
    tags: ['Email'],
    summary:
      'Sends a Statement email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
  })
  .input(EmailStatementDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailSendQuote = os
  .route({
    method: 'POST',
    path: '/v1/email/sendQuote',
    tags: ['Email'],
    summary:
      'Sends a Quote email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
  })
  .input(EmailQuoteDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailSendSalesInvoice = os
  .route({
    method: 'POST',
    path: '/v1/email/sendSalesInvoice',
    tags: ['Email'],
    summary:
      'Sends a Sales Invoice email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Sales Invoice Customer\'s address.',
  })
  .input(SalesInvoiceEmailInfoDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OwnerTypeGroups = os
  .route({
    method: 'GET',
    path: '/v1/ownerTypeGroups',
    tags: ['OwnerTypeGroups'],
    summary:
      'Returns a list of global Owner Type Groups. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultOwnerTypeGroupDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OwnerTypes = os
  .route({
    method: 'GET',
    path: '/v1/ownerTypes',
    tags: ['OwnerTypes'],
    summary:
      'Returns a list of global Owner Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultOwnerTypeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Payments = os
  .route({
    method: 'GET',
    path: '/v1/payments',
    tags: ['Payments'],
    summary:
      'Returns a list of company\'s Payments. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultPaymentQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Payments = os
  .route({
    method: 'POST',
    path: '/v1/payments',
    tags: ['Payments'],
    summary: 'Creates a new Payment.',
  })
  .input(PaymentDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PaymentsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/payments/batch',
    tags: ['Payments'],
    summary: 'Processes a batch of Payments.',
  })
  .input(z.array(BatchItemPaymentDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentsId = os
  .route({
    method: 'GET',
    path: '/v1/payments/{id}',
    tags: ['Payments'],
    summary: 'Returns information about a single Payments.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(PaymentDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PaymentsId = os
  .route({
    method: 'PUT',
    path: '/v1/payments/{id}',
    tags: ['Payments'],
    summary: 'Updates an existing Payment.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      acEntries: z.array(AcEntryDtoSchema).exactOptional(),
      bankAccountCode: z.string().exactOptional(),
      bankAccountId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      bookTranTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customFields: z.array(AcudfValueDtoSchema).exactOptional(),
      detailCollection: z.array(z.string()).exactOptional(),
      discount: z.number().exactOptional(),
      entryDate: z.iso.datetime({ offset: true }).exactOptional(),
      note: z.string().exactOptional(),
      plaidTransactionId: z.string().exactOptional(),
      procDate: z.iso.datetime({ offset: true }).exactOptional(),
      reference: z.string().exactOptional(),
      supplierId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      timestamp: z.string().exactOptional(),
      total: z.number().exactOptional(),
      transferBankCode: z.string().exactOptional(),
      transferBankId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      unallocated: z.number().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PaymentsId = os
  .route({
    method: 'DELETE',
    path: '/v1/payments/{id}',
    tags: ['Payments'],
    summary: 'Removes an existing Payment.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductTypes = os
  .route({
    method: 'GET',
    path: '/v1/productTypes',
    tags: ['ProductTypes'],
    summary:
      'Returns a list of global Product Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultOwnerTypeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Products = os
  .route({
    method: 'GET',
    path: '/v1/products',
    tags: ['Products'],
    summary:
      'Returns a list of company\'s Products. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "stockCode" fields.',
  })
  .output(PageResultProductDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Products = os
  .route({
    method: 'POST',
    path: '/v1/products',
    tags: ['Products'],
    summary: 'Creates a new Product.',
  })
  .input(ProductDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/products/batch',
    tags: ['Products'],
    summary: 'Processes a batch of Products.',
  })
  .input(z.array(BatchItemProductDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsId = os
  .route({
    method: 'GET',
    path: '/v1/products/{id}',
    tags: ['Products'],
    summary: 'Returns information about a single Product.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(ProductDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsId = os
  .route({
    method: 'PUT',
    path: '/v1/products/{id}',
    tags: ['Products'],
    summary: 'Updates an existing Product.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      details: z.array(z.string()).exactOptional(),
      grossUnitPrice: z.boolean().exactOptional(),
      hasDefaultVatRate: z.boolean().exactOptional(),
      productTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      stockCode: z.string().exactOptional(),
      timestamp: z.string().exactOptional(),
      unitPrice: z.number().exactOptional(),
      vatAnalysisTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      vatRateId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsId = os
  .route({
    method: 'DELETE',
    path: '/v1/products/{id}',
    tags: ['Products'],
    summary: 'Removes an existing Product.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Purchases = os
  .route({
    method: 'GET',
    path: '/v1/purchases',
    tags: ['Purchases'],
    summary:
      'Returns a list of company\'s Purchases. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultPurchaseQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Purchases = os
  .route({
    method: 'POST',
    path: '/v1/purchases',
    tags: ['Purchases'],
    summary: 'Creates a new Purchase.',
  })
  .input(PurchaseDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PurchasesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/purchases/batch',
    tags: ['Purchases'],
    summary: 'Processes a batch of Purchases.',
  })
  .input(z.array(BatchItemPurchaseDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PurchasesId = os
  .route({
    method: 'GET',
    path: '/v1/purchases/{id}',
    tags: ['Purchases'],
    summary: 'Returns information about a single Purchases.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(PurchaseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PurchasesId = os
  .route({
    method: 'PUT',
    path: '/v1/purchases/{id}',
    tags: ['Purchases'],
    summary: 'Updates an existing Purchase.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      acEntries: z.array(AcEntryDtoSchema).exactOptional(),
      bookTranTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customFields: z.array(AcudfValueDtoSchema).exactOptional(),
      detailCollection: z.array(z.string()).exactOptional(),
      entryDate: z.iso.datetime({ offset: true }).exactOptional(),
      isDiscrepancyAccepted: z.boolean().exactOptional(),
      netGoods: z.number().exactOptional(),
      netServices: z.number().exactOptional(),
      note: z.string().exactOptional(),
      postponedAccounting: z.boolean().exactOptional(),
      procDate: z.iso.datetime({ offset: true }).exactOptional(),
      reference: z.string().exactOptional(),
      supplierId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      timestamp: z.string().exactOptional(),
      total: z.number().exactOptional(),
      totalNet: z.number().exactOptional(),
      totalVAT: z.number().exactOptional(),
      unallocated: z.number().exactOptional(),
      unpaid: z.number().exactOptional(),
      vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
      vatTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PurchasesId = os
  .route({
    method: 'DELETE',
    path: '/v1/purchases/{id}',
    tags: ['Purchases'],
    summary: 'Removes an existing Purchase.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Quotes = os
  .route({
    method: 'GET',
    path: '/v1/quotes',
    tags: ['Quote'],
    summary:
      'Returns a list of company\'s Quotes.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id".',
  })
  .output(PageResultQuoteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Quotes = os
  .route({ method: 'POST', path: '/v1/quotes', tags: ['Quote'], summary: 'Creates a new Quote.' })
  .input(QuoteDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1QuotesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/quotes/batch',
    tags: ['Quote'],
    summary: 'Processes a batch of Quote.',
  })
  .input(z.array(BatchItemQuoteDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1QuotesCloseId = os
  .route({
    method: 'PUT',
    path: '/v1/quotes/close/{id}',
    tags: ['Quote'],
    summary: 'Close a Quote.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1QuotesCreateQuoteWithGeneratingReference = os
  .route({
    method: 'POST',
    path: '/v1/quotes/createQuoteWithGeneratingReference',
    tags: ['Quote'],
    summary: 'Creates a new Quote with auto generating reference.',
  })
  .input(QuoteDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1QuotesGenerateSaleInvoice = os
  .route({
    method: 'POST',
    path: '/v1/quotes/generateSaleInvoice',
    tags: ['Quote'],
    summary:
      'Generate a sale invoice from a Quote.\r\nWhen sale invoice is empty, new sale invoice will be generated from Quote.',
  })
  .input(QuoteGeneratingInvoiceDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1QuotesReopenId = os
  .route({
    method: 'PUT',
    path: '/v1/quotes/reopen/{id}',
    tags: ['Quote'],
    summary: 'Reopen a Quote.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuotesId = os
  .route({
    method: 'GET',
    path: '/v1/quotes/{id}',
    tags: ['Quote'],
    summary: 'Returns information about a single Quote.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(QuoteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1QuotesId = os
  .route({
    method: 'PUT',
    path: '/v1/quotes/{id}',
    tags: ['Quote'],
    summary: 'Updates an existing Quote.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      closedDate: z.iso.datetime({ offset: true }).exactOptional(),
      comments: z.string().exactOptional(),
      companyId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customFields: z.array(AcudfValueDtoSchema).exactOptional(),
      customerOwnerId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customerOwnerName: z.string().exactOptional(),
      ddNumber: z.string().exactOptional(),
      deliveryList: z.string().exactOptional(),
      deliveryTo: z.array(z.string()).exactOptional(),
      entryDate: z.iso.datetime({ offset: true }).exactOptional(),
      layoutType: z.int32().exactOptional(),
      note: z.string().exactOptional(),
      poNumber: z.string().exactOptional(),
      procDate: z.iso.datetime({ offset: true }).exactOptional(),
      productTrans: z.array(QuoteProductTransDtoSchema).exactOptional(),
      reference: z.string().exactOptional(),
      saleInvoiceId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      saleRepCode: z.string().exactOptional(),
      saleRepId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      timeStamp: z.string().exactOptional(),
      total: z.number().exactOptional(),
      totalNet: z.number().exactOptional(),
      totalVat: z.number().exactOptional(),
      vatTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1QuotesId = os
  .route({
    method: 'DELETE',
    path: '/v1/quotes/{id}',
    tags: ['Quote'],
    summary: 'Removes an existing Quote.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Sales = os
  .route({
    method: 'GET',
    path: '/v1/sales',
    tags: ['Sales'],
    summary:
      'Returns a list of company\'s Sales Entries, Sales Invoices and Sales Credit Notes. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultSalesQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesCreditNotes = os
  .route({
    method: 'GET',
    path: '/v1/salesCreditNotes',
    tags: ['SalesCreditNotes'],
    summary:
      'Returns a list of company\'s Sales Credit Notes. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultSalesCreditNoteQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SalesCreditNotes = os
  .route({
    method: 'POST',
    path: '/v1/salesCreditNotes',
    tags: ['SalesCreditNotes'],
    summary: 'Creates a new Sales Credit Note.',
  })
  .input(SalesInvoiceCreditNoteDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesCreditNotesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/salesCreditNotes/batch',
    tags: ['SalesCreditNotes'],
    summary: 'Processes a batch of Sales Credit Notes.',
  })
  .input(z.array(BatchItemSalesInvoiceCreditNoteDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesCreditNotesId = os
  .route({
    method: 'GET',
    path: '/v1/salesCreditNotes/{id}',
    tags: ['SalesCreditNotes'],
    summary: 'Returns information about a single Sales Credit Note.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(SalesInvoiceCreditNoteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesCreditNotesId = os
  .route({
    method: 'PUT',
    path: '/v1/salesCreditNotes/{id}',
    tags: ['SalesCreditNotes'],
    summary: 'Updates an existing Sales Credit Note.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      bookTranTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customFields: z.array(AcudfValueDtoSchema).exactOptional(),
      customerId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      deliveryTo: z.array(z.string()).exactOptional(),
      details: z.string().exactOptional(),
      entryDate: z.iso.datetime({ offset: true }).exactOptional(),
      loType: z.string().exactOptional(),
      netGoods: z.number().exactOptional(),
      netServices: z.number().exactOptional(),
      note: z.string().exactOptional(),
      ourReference: z.string().exactOptional(),
      procDate: z.iso.datetime({ offset: true }).exactOptional(),
      productTrans: z.array(ProductTranDtoSchema).exactOptional(),
      quoteId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      reference: z.string().exactOptional(),
      saleRepCode: z.string().exactOptional(),
      saleRepId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      timestamp: z.string().exactOptional(),
      total: z.number().exactOptional(),
      totalNet: z.number().exactOptional(),
      totalVAT: z.number().exactOptional(),
      unpaid: z.number().exactOptional(),
      vatTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      yourReference: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesCreditNotesId = os
  .route({
    method: 'DELETE',
    path: '/v1/salesCreditNotes/{id}',
    tags: ['SalesCreditNotes'],
    summary: 'Removes an existing Sales Credit Note.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesEntries = os
  .route({
    method: 'GET',
    path: '/v1/salesEntries',
    tags: ['SalesEntries'],
    summary:
      'Returns a list of company\'s Sales Entries. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultSalesEntryQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SalesEntries = os
  .route({
    method: 'POST',
    path: '/v1/salesEntries',
    tags: ['SalesEntries'],
    summary: 'Creates a new Sales Entry.',
  })
  .input(SalesEntryDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesEntriesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/salesEntries/batch',
    tags: ['SalesEntries'],
    summary: 'Processes a batch of Sales Entries.',
  })
  .input(z.array(BatchItemSalesEntryDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesEntriesId = os
  .route({
    method: 'GET',
    path: '/v1/salesEntries/{id}',
    tags: ['SalesEntries'],
    summary: 'Returns information about a single Sales Entry.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(SalesEntryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesEntriesId = os
  .route({
    method: 'PUT',
    path: '/v1/salesEntries/{id}',
    tags: ['SalesEntries'],
    summary: 'Updates an existing Sales Entry.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      acEntries: z.array(AcEntryDtoSchema).exactOptional(),
      bookTranTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customFields: z.array(AcudfValueDtoSchema).exactOptional(),
      customerId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      detailCollection: z.array(z.string()).exactOptional(),
      details: z.string().exactOptional(),
      entryDate: z.iso.datetime({ offset: true }).exactOptional(),
      netGoods: z.number().exactOptional(),
      netServices: z.number().exactOptional(),
      note: z.string().exactOptional(),
      procDate: z.iso.datetime({ offset: true }).exactOptional(),
      reference: z.string().exactOptional(),
      timestamp: z.string().exactOptional(),
      total: z.number().exactOptional(),
      totalNet: z.number().exactOptional(),
      totalVAT: z.number().exactOptional(),
      unpaid: z.number().exactOptional(),
      vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
      vatTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesEntriesId = os
  .route({
    method: 'DELETE',
    path: '/v1/salesEntries/{id}',
    tags: ['SalesEntries'],
    summary: 'Removes an existing Sales Entry.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesInvoices = os
  .route({
    method: 'GET',
    path: '/v1/salesInvoices',
    tags: ['SalesInvoices'],
    summary:
      'Returns a list of company\'s Sales Invoices. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultSalesInvoiceQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SalesInvoices = os
  .route({
    method: 'POST',
    path: '/v1/salesInvoices',
    tags: ['SalesInvoices'],
    summary: 'Creates a new Sales Invoice.',
  })
  .input(SalesInvoiceCreditNoteDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesInvoicesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/salesInvoices/batch',
    tags: ['SalesInvoices'],
    summary: 'Processes a batch of Sales Invoices.',
  })
  .input(z.array(BatchItemSalesInvoiceCreditNoteDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReference = os
  .route({
    method: 'POST',
    path: '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
    tags: ['SalesInvoices'],
    summary: 'Creates a new Sale Invoice with auto generating reference.',
  })
  .input(SalesInvoiceCreditNoteDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesInvoicesId = os
  .route({
    method: 'GET',
    path: '/v1/salesInvoices/{id}',
    tags: ['SalesInvoices'],
    summary: 'Returns information about a single Sales Invoice.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(SalesInvoiceCreditNoteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesInvoicesId = os
  .route({
    method: 'PUT',
    path: '/v1/salesInvoices/{id}',
    tags: ['SalesInvoices'],
    summary: 'Updates an existing Sales Invoice.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      acCode: z.string().exactOptional(),
      bookTranTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      customFields: z.array(AcudfValueDtoSchema).exactOptional(),
      customerId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      deliveryTo: z.array(z.string()).exactOptional(),
      details: z.string().exactOptional(),
      entryDate: z.iso.datetime({ offset: true }).exactOptional(),
      loType: z.string().exactOptional(),
      netGoods: z.number().exactOptional(),
      netServices: z.number().exactOptional(),
      note: z.string().exactOptional(),
      ourReference: z.string().exactOptional(),
      procDate: z.iso.datetime({ offset: true }).exactOptional(),
      productTrans: z.array(ProductTranDtoSchema).exactOptional(),
      quoteId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      reference: z.string().exactOptional(),
      saleRepCode: z.string().exactOptional(),
      saleRepId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      timestamp: z.string().exactOptional(),
      total: z.number().exactOptional(),
      totalNet: z.number().exactOptional(),
      totalVAT: z.number().exactOptional(),
      unpaid: z.number().exactOptional(),
      vatTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      yourReference: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesInvoicesId = os
  .route({
    method: 'DELETE',
    path: '/v1/salesInvoices/{id}',
    tags: ['SalesInvoices'],
    summary: 'Removes an existing Sales Invoice.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesReps = os
  .route({
    method: 'GET',
    path: '/v1/salesReps',
    tags: ['SalesRep'],
    summary:
      'Returns a list of company\'s SaleRep.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id".',
  })
  .output(PageResultSaleRepsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SalesReps = os
  .route({
    method: 'POST',
    path: '/v1/salesReps',
    tags: ['SalesRep'],
    summary: 'Creates a new SaleRep.',
  })
  .input(SaleRepsDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesRepsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/salesReps/batch',
    tags: ['SalesRep'],
    summary: 'Processes a batch of Sale Rep.',
  })
  .input(z.array(BatchItemSaleRepsDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesRepsId = os
  .route({
    method: 'GET',
    path: '/v1/salesReps/{id}',
    tags: ['SalesRep'],
    summary: 'Returns information about a single SaleRep.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(SaleRepsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesRepsId = os
  .route({
    method: 'PUT',
    path: '/v1/salesReps/{id}',
    tags: ['SalesRep'],
    summary: 'Updates an existing Sale Rep.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      code: z.string().exactOptional(),
      companyId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      email: z.string().exactOptional(),
      name: z.string().exactOptional(),
      phone: z.string().exactOptional(),
      timeStamp: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesRepsId = os
  .route({
    method: 'DELETE',
    path: '/v1/salesReps/{id}',
    tags: ['SalesRep'],
    summary: 'Removes an existing Sale Rep.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Suppliers = os
  .route({
    method: 'GET',
    path: '/v1/suppliers',
    tags: ['Suppliers'],
    summary:
      'Returns a list of company\'s Suppliers. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
  })
  .output(PageResultSupplierQueryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Suppliers = os
  .route({
    method: 'POST',
    path: '/v1/suppliers',
    tags: ['Suppliers'],
    summary: 'Creates a new Supplier.',
  })
  .input(SupplierDtoSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SuppliersBatch = os
  .route({
    method: 'PUT',
    path: '/v1/suppliers/batch',
    tags: ['Suppliers'],
    summary: 'Processes a batch of Suppliers.',
  })
  .input(z.array(BatchItemSupplierDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SuppliersId = os
  .route({
    method: 'GET',
    path: '/v1/suppliers/{id}',
    tags: ['Suppliers'],
    summary:
      "Returns information about a single Supplier. You may specify that Supplier's ledger balance should be calculated.",
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      needBalance: z.stringbool().exactOptional(),
    }),
  )
  .output(SupplierDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SuppliersId = os
  .route({
    method: 'PUT',
    path: '/v1/suppliers/{id}',
    tags: ['Suppliers'],
    summary: 'Updates an existing Supplier.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      accountName: z.string().exactOptional(),
      accountNumber: z.string().exactOptional(),
      additionalEmails: z.array(z.string()).exactOptional(),
      address: z.array(z.string()).exactOptional(),
      authCode: z.string().exactOptional(),
      bank: EFTBankDtoSchema.exactOptional(),
      businessIdentifierCode: z.string().exactOptional(),
      code: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      eFTReference: z.string().exactOptional(),
      email: z.string().exactOptional(),
      fax: z.string().exactOptional(),
      internationalBankAccountNumber: z.string().exactOptional(),
      ledgerBalance: z.number().exactOptional(),
      mobile: z.string().exactOptional(),
      name: z.string().exactOptional(),
      openingBalance: OwnerOpeningBalanceInPeriodsDtoSchema.exactOptional(),
      openingBalances: z.array(OwnerOpeningBalanceDtoSchema).exactOptional(),
      ourCode: z.string().exactOptional(),
      ownerTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      phone: z.string().exactOptional(),
      postponedAccounting: z.boolean().exactOptional(),
      timestamp: z.string().exactOptional(),
      vatAnalysisTypeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      vatReg: z.string().exactOptional(),
      vatType: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SuppliersId = os
  .route({
    method: 'DELETE',
    path: '/v1/suppliers/{id}',
    tags: ['Suppliers'],
    summary: 'Removes an existing Supplier.',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SuppliersItemIdAccountTrans = os
  .route({
    method: 'GET',
    path: '/v1/suppliers/{itemId}/accountTrans',
    tags: ['Suppliers'],
    summary: "Returns a list of Supplier's account transactions.",
  })
  .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(AccountTranDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SuppliersItemIdOpeningBalance = os
  .route({
    method: 'GET',
    path: '/v1/suppliers/{itemId}/openingBalance',
    tags: ['Suppliers'],
    summary:
      "Returns a Supplier's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
  })
  .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
  .output(OwnerOpeningBalanceInPeriodsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SuppliersItemIdOpeningBalanceList = os
  .route({
    method: 'GET',
    path: '/v1/suppliers/{itemId}/openingBalanceList',
    tags: ['Suppliers'],
    summary: "Returns a list of Supplier's opening balance transactions.",
  })
  .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(OwnerOpeningBalanceDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UserDefinedFields = os
  .route({
    method: 'GET',
    path: '/v1/userDefinedFields',
    tags: ['UserDefinedFields'],
    summary:
      'Returns a list of company\'s User Defined Fields. Supports OData querying protocol.\r\nFiltering is allowed by "categoryTypeId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
  })
  .output(PageResultUserDefinedFieldDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VatAnalysisTypes = os
  .route({
    method: 'GET',
    path: '/v1/vatAnalysisTypes',
    tags: ['VatAnalysisTypes'],
    summary:
      'Returns a list of global Vat Analysis Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultVatAnalysisTypeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VatCategories = os
  .route({
    method: 'GET',
    path: '/v1/vatCategories',
    tags: ['VatCategories'],
    summary:
      'Returns a list of global Vat Categories. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultVatCategoryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VatCategoriesVatRates = os
  .route({
    method: 'POST',
    path: '/v1/vatCategories/vatRates',
    tags: ['VatCategories'],
    summary: 'Process Vat Rates',
  })
  .input(z.array(VatRatesByVatCategoryDtoSchema))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VatRates = os
  .route({
    method: 'GET',
    path: '/v1/vatRates',
    tags: ['VatRates'],
    summary:
      'Returns a list of company\'s Vat Rates. Supports OData querying protocol.\r\nFiltering is allowed by "vatCategoryId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
  })
  .output(PageResultVatRateDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VatTypes = os
  .route({
    method: 'GET',
    path: '/v1/vatTypes',
    tags: ['VatTypes'],
    summary:
      'Returns a list of global Vat Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
  })
  .output(PageResultVatTypeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
