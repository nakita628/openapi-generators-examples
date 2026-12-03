import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BankAccountsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/bankAccounts/batch',
    tags: ['BankAccounts'],
    summary: 'Processes a batch of Bank Accounts.',
  })
  .input(v.array(BatchItemBankAccountDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BankAccountsId = os
  .route({
    method: 'GET',
    path: '/v1/bankAccounts/{id}',
    tags: ['BankAccounts'],
    summary: 'Returns information about a single Bank Account.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      accountName: v.optional(v.string()),
      accountNumber: v.optional(v.string()),
      address: v.optional(v.array(v.string())),
      bankFeedSource: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      businessIdentifierCodes: v.optional(v.string()),
      categoryId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      creditorScheme: v.optional(v.string()),
      details: v.optional(v.string()),
      internationalBankAccountNumber: v.optional(v.string()),
      isDefaultBank: v.optional(v.boolean()),
      lastChq: v.optional(v.string()),
      nominalAcCode: v.optional(v.string()),
      oBalance: v.optional(v.number()),
      sortCode: v.optional(v.string()),
      timestamp: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BankAccountsId = os
  .route({
    method: 'DELETE',
    path: '/v1/bankAccounts/{id}',
    tags: ['BankAccounts'],
    summary: 'Removes an existing Bank Account.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CashPaymentsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/cashPayments/batch',
    tags: ['CashPayments'],
    summary: 'Processes a batch of Cash Payments.',
  })
  .input(v.array(BatchItemCashPaymentDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CashPaymentsId = os
  .route({
    method: 'GET',
    path: '/v1/cashPayments/{id}',
    tags: ['CashPayments'],
    summary: 'Returns information about a single Cash Payment.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      acEntries: v.optional(v.array(AcEntryDtoSchema)),
      bankAccountCode: v.optional(v.string()),
      bankAccountId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      bookTranTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customFields: v.optional(v.array(AcudfValueDtoSchema)),
      detailCollection: v.optional(v.array(v.string())),
      discount: v.optional(v.number()),
      entryDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ledger: v.optional(v.number()),
      lodgement: v.optional(v.number()),
      note: v.optional(v.string()),
      plaidTransactionId: v.optional(v.string()),
      procDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      supplierId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timestamp: v.optional(v.string()),
      total: v.optional(v.number()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CashPaymentsId = os
  .route({
    method: 'DELETE',
    path: '/v1/cashPayments/{id}',
    tags: ['CashPayments'],
    summary: 'Removes an existing Cash Payment.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CashReceiptsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/cashReceipts/batch',
    tags: ['CashReceipts'],
    summary: 'Processes a batch of Cash Receipts.',
  })
  .input(v.array(BatchItemCashReceiptDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CashReceiptsId = os
  .route({
    method: 'GET',
    path: '/v1/cashReceipts/{id}',
    tags: ['CashReceipts'],
    summary: 'Returns information about a single Cash Receipt.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      acEntries: v.optional(v.array(AcEntryDtoSchema)),
      bookTranTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customFields: v.optional(v.array(AcudfValueDtoSchema)),
      customerId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      detailCollection: v.optional(v.array(v.string())),
      discount: v.optional(v.number()),
      entryDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ledger: v.optional(v.number()),
      note: v.optional(v.string()),
      plaidTransactionId: v.optional(v.string()),
      procDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      timestamp: v.optional(v.string()),
      total: v.optional(v.number()),
      unallocated: v.optional(v.number()),
      vatEntries: v.optional(v.array(VatEntryDtoSchema)),
      vatTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CashReceiptsId = os
  .route({
    method: 'DELETE',
    path: '/v1/cashReceipts/{id}',
    tags: ['CashReceipts'],
    summary: 'Removes an existing Cash Receipt.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersBatch = os
  .route({
    method: 'PUT',
    path: '/v1/customers/batch',
    tags: ['Customers'],
    summary: 'Processes a batch of Customers.',
  })
  .input(v.array(BatchItemCustomerDtoSchema))
  .output(v.object({}))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      needBalance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      accountName: v.optional(v.string()),
      accountNumber: v.optional(v.string()),
      additionalEmails: v.optional(v.array(v.string())),
      address: v.optional(v.array(v.string())),
      authCode: v.optional(v.string()),
      bank: v.optional(EFTBankDtoSchema),
      businessIdentifierCode: v.optional(v.string()),
      code: v.optional(v.string()),
      contact: v.optional(v.string()),
      delivery: v.optional(v.array(v.string())),
      eFTReference: v.optional(v.string()),
      email: v.optional(v.string()),
      fax: v.optional(v.string()),
      internationalBankAccountNumber: v.optional(v.string()),
      ledgerBalance: v.optional(v.number()),
      mobile: v.optional(v.string()),
      name: v.optional(v.string()),
      openingBalance: v.optional(OwnerOpeningBalanceInPeriodsDtoSchema),
      openingBalances: v.optional(v.array(OwnerOpeningBalanceDtoSchema)),
      ourCode: v.optional(v.string()),
      ownerTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      phone: v.optional(v.string()),
      timestamp: v.optional(v.string()),
      vatAnalysisTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      vatReg: v.optional(v.string()),
      vatType: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersId = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{id}',
    tags: ['Customers'],
    summary: 'Removes an existing Customer.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersItemIdAccountTrans = os
  .route({
    method: 'GET',
    path: '/v1/customers/{itemId}/accountTrans',
    tags: ['Customers'],
    summary: "Returns a list of Customer's account transactions.",
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(AccountTranDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersItemIdOpeningBalance = os
  .route({
    method: 'GET',
    path: '/v1/customers/{itemId}/openingBalance',
    tags: ['Customers'],
    summary:
      "Returns a Customer's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OwnerOpeningBalanceInPeriodsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersItemIdOpeningBalanceList = os
  .route({
    method: 'GET',
    path: '/v1/customers/{itemId}/openingBalanceList',
    tags: ['Customers'],
    summary: "Returns a list of Customer's opening balance transactions.",
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(OwnerOpeningBalanceDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersItemIdQuotes = os
  .route({
    method: 'GET',
    path: '/v1/customers/{itemId}/quotes',
    tags: ['Customers'],
    summary: "Returns a list of Customer's quotes.",
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(QuoteDtoSchema))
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
  .output(v.object({}))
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
  .output(v.object({}))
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
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PaymentsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/payments/batch',
    tags: ['Payments'],
    summary: 'Processes a batch of Payments.',
  })
  .input(v.array(BatchItemPaymentDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentsId = os
  .route({
    method: 'GET',
    path: '/v1/payments/{id}',
    tags: ['Payments'],
    summary: 'Returns information about a single Payments.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      acEntries: v.optional(v.array(AcEntryDtoSchema)),
      bankAccountCode: v.optional(v.string()),
      bankAccountId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      bookTranTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customFields: v.optional(v.array(AcudfValueDtoSchema)),
      detailCollection: v.optional(v.array(v.string())),
      discount: v.optional(v.number()),
      entryDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      note: v.optional(v.string()),
      plaidTransactionId: v.optional(v.string()),
      procDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reference: v.optional(v.string()),
      supplierId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timestamp: v.optional(v.string()),
      total: v.optional(v.number()),
      transferBankCode: v.optional(v.string()),
      transferBankId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      unallocated: v.optional(v.number()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PaymentsId = os
  .route({
    method: 'DELETE',
    path: '/v1/payments/{id}',
    tags: ['Payments'],
    summary: 'Removes an existing Payment.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/products/batch',
    tags: ['Products'],
    summary: 'Processes a batch of Products.',
  })
  .input(v.array(BatchItemProductDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsId = os
  .route({
    method: 'GET',
    path: '/v1/products/{id}',
    tags: ['Products'],
    summary: 'Returns information about a single Product.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      details: v.optional(v.array(v.string())),
      grossUnitPrice: v.optional(v.boolean()),
      hasDefaultVatRate: v.optional(v.boolean()),
      productTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      stockCode: v.optional(v.string()),
      timestamp: v.optional(v.string()),
      unitPrice: v.optional(v.number()),
      vatAnalysisTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      vatRateId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsId = os
  .route({
    method: 'DELETE',
    path: '/v1/products/{id}',
    tags: ['Products'],
    summary: 'Removes an existing Product.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PurchasesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/purchases/batch',
    tags: ['Purchases'],
    summary: 'Processes a batch of Purchases.',
  })
  .input(v.array(BatchItemPurchaseDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PurchasesId = os
  .route({
    method: 'GET',
    path: '/v1/purchases/{id}',
    tags: ['Purchases'],
    summary: 'Returns information about a single Purchases.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      acEntries: v.optional(v.array(AcEntryDtoSchema)),
      bookTranTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customFields: v.optional(v.array(AcudfValueDtoSchema)),
      detailCollection: v.optional(v.array(v.string())),
      entryDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      isDiscrepancyAccepted: v.optional(v.boolean()),
      netGoods: v.optional(v.number()),
      netServices: v.optional(v.number()),
      note: v.optional(v.string()),
      postponedAccounting: v.optional(v.boolean()),
      procDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reference: v.optional(v.string()),
      supplierId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timestamp: v.optional(v.string()),
      total: v.optional(v.number()),
      totalNet: v.optional(v.number()),
      totalVAT: v.optional(v.number()),
      unallocated: v.optional(v.number()),
      unpaid: v.optional(v.number()),
      vatEntries: v.optional(v.array(VatEntryDtoSchema)),
      vatTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PurchasesId = os
  .route({
    method: 'DELETE',
    path: '/v1/purchases/{id}',
    tags: ['Purchases'],
    summary: 'Removes an existing Purchase.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1QuotesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/quotes/batch',
    tags: ['Quote'],
    summary: 'Processes a batch of Quote.',
  })
  .input(v.array(BatchItemQuoteDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1QuotesCloseId = os
  .route({
    method: 'PUT',
    path: '/v1/quotes/close/{id}',
    tags: ['Quote'],
    summary: 'Close a Quote.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1QuotesCreateQuoteWithGeneratingReference = os
  .route({
    method: 'POST',
    path: '/v1/quotes/createQuoteWithGeneratingReference',
    tags: ['Quote'],
    summary: 'Creates a new Quote with auto generating reference.',
  })
  .input(QuoteDtoSchema)
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1QuotesReopenId = os
  .route({
    method: 'PUT',
    path: '/v1/quotes/reopen/{id}',
    tags: ['Quote'],
    summary: 'Reopen a Quote.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuotesId = os
  .route({
    method: 'GET',
    path: '/v1/quotes/{id}',
    tags: ['Quote'],
    summary: 'Returns information about a single Quote.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      closedDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      comments: v.optional(v.string()),
      companyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customFields: v.optional(v.array(AcudfValueDtoSchema)),
      customerOwnerId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customerOwnerName: v.optional(v.string()),
      ddNumber: v.optional(v.string()),
      deliveryList: v.optional(v.string()),
      deliveryTo: v.optional(v.array(v.string())),
      entryDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      layoutType: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      note: v.optional(v.string()),
      poNumber: v.optional(v.string()),
      procDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      productTrans: v.optional(v.array(QuoteProductTransDtoSchema)),
      reference: v.optional(v.string()),
      saleInvoiceId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      saleRepCode: v.optional(v.string()),
      saleRepId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timeStamp: v.optional(v.string()),
      total: v.optional(v.number()),
      totalNet: v.optional(v.number()),
      totalVat: v.optional(v.number()),
      vatTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1QuotesId = os
  .route({
    method: 'DELETE',
    path: '/v1/quotes/{id}',
    tags: ['Quote'],
    summary: 'Removes an existing Quote.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesCreditNotesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/salesCreditNotes/batch',
    tags: ['SalesCreditNotes'],
    summary: 'Processes a batch of Sales Credit Notes.',
  })
  .input(v.array(BatchItemSalesInvoiceCreditNoteDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesCreditNotesId = os
  .route({
    method: 'GET',
    path: '/v1/salesCreditNotes/{id}',
    tags: ['SalesCreditNotes'],
    summary: 'Returns information about a single Sales Credit Note.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      bookTranTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customFields: v.optional(v.array(AcudfValueDtoSchema)),
      customerId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      deliveryTo: v.optional(v.array(v.string())),
      details: v.optional(v.string()),
      entryDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      loType: v.optional(v.string()),
      netGoods: v.optional(v.number()),
      netServices: v.optional(v.number()),
      note: v.optional(v.string()),
      ourReference: v.optional(v.string()),
      procDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      productTrans: v.optional(v.array(ProductTranDtoSchema)),
      quoteId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      reference: v.optional(v.string()),
      saleRepCode: v.optional(v.string()),
      saleRepId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timestamp: v.optional(v.string()),
      total: v.optional(v.number()),
      totalNet: v.optional(v.number()),
      totalVAT: v.optional(v.number()),
      unpaid: v.optional(v.number()),
      vatTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      yourReference: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesCreditNotesId = os
  .route({
    method: 'DELETE',
    path: '/v1/salesCreditNotes/{id}',
    tags: ['SalesCreditNotes'],
    summary: 'Removes an existing Sales Credit Note.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesEntriesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/salesEntries/batch',
    tags: ['SalesEntries'],
    summary: 'Processes a batch of Sales Entries.',
  })
  .input(v.array(BatchItemSalesEntryDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesEntriesId = os
  .route({
    method: 'GET',
    path: '/v1/salesEntries/{id}',
    tags: ['SalesEntries'],
    summary: 'Returns information about a single Sales Entry.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      acEntries: v.optional(v.array(AcEntryDtoSchema)),
      bookTranTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customFields: v.optional(v.array(AcudfValueDtoSchema)),
      customerId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      detailCollection: v.optional(v.array(v.string())),
      details: v.optional(v.string()),
      entryDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      netGoods: v.optional(v.number()),
      netServices: v.optional(v.number()),
      note: v.optional(v.string()),
      procDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reference: v.optional(v.string()),
      timestamp: v.optional(v.string()),
      total: v.optional(v.number()),
      totalNet: v.optional(v.number()),
      totalVAT: v.optional(v.number()),
      unpaid: v.optional(v.number()),
      vatEntries: v.optional(v.array(VatEntryDtoSchema)),
      vatTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesEntriesId = os
  .route({
    method: 'DELETE',
    path: '/v1/salesEntries/{id}',
    tags: ['SalesEntries'],
    summary: 'Removes an existing Sales Entry.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesInvoicesBatch = os
  .route({
    method: 'PUT',
    path: '/v1/salesInvoices/batch',
    tags: ['SalesInvoices'],
    summary: 'Processes a batch of Sales Invoices.',
  })
  .input(v.array(BatchItemSalesInvoiceCreditNoteDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReference = os
  .route({
    method: 'POST',
    path: '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
    tags: ['SalesInvoices'],
    summary: 'Creates a new Sale Invoice with auto generating reference.',
  })
  .input(SalesInvoiceCreditNoteDtoSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesInvoicesId = os
  .route({
    method: 'GET',
    path: '/v1/salesInvoices/{id}',
    tags: ['SalesInvoices'],
    summary: 'Returns information about a single Sales Invoice.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      acCode: v.optional(v.string()),
      bookTranTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      customFields: v.optional(v.array(AcudfValueDtoSchema)),
      customerId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      deliveryTo: v.optional(v.array(v.string())),
      details: v.optional(v.string()),
      entryDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      loType: v.optional(v.string()),
      netGoods: v.optional(v.number()),
      netServices: v.optional(v.number()),
      note: v.optional(v.string()),
      ourReference: v.optional(v.string()),
      procDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      productTrans: v.optional(v.array(ProductTranDtoSchema)),
      quoteId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      reference: v.optional(v.string()),
      saleRepCode: v.optional(v.string()),
      saleRepId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      timestamp: v.optional(v.string()),
      total: v.optional(v.number()),
      totalNet: v.optional(v.number()),
      totalVAT: v.optional(v.number()),
      unpaid: v.optional(v.number()),
      vatTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      yourReference: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesInvoicesId = os
  .route({
    method: 'DELETE',
    path: '/v1/salesInvoices/{id}',
    tags: ['SalesInvoices'],
    summary: 'Removes an existing Sales Invoice.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesRepsBatch = os
  .route({
    method: 'PUT',
    path: '/v1/salesReps/batch',
    tags: ['SalesRep'],
    summary: 'Processes a batch of Sale Rep.',
  })
  .input(v.array(BatchItemSaleRepsDtoSchema))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesRepsId = os
  .route({
    method: 'GET',
    path: '/v1/salesReps/{id}',
    tags: ['SalesRep'],
    summary: 'Returns information about a single SaleRep.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      code: v.optional(v.string()),
      companyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      email: v.optional(v.string()),
      name: v.optional(v.string()),
      phone: v.optional(v.string()),
      timeStamp: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesRepsId = os
  .route({
    method: 'DELETE',
    path: '/v1/salesReps/{id}',
    tags: ['SalesRep'],
    summary: 'Removes an existing Sale Rep.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SuppliersBatch = os
  .route({
    method: 'PUT',
    path: '/v1/suppliers/batch',
    tags: ['Suppliers'],
    summary: 'Processes a batch of Suppliers.',
  })
  .input(v.array(BatchItemSupplierDtoSchema))
  .output(v.object({}))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      needBalance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      accountName: v.optional(v.string()),
      accountNumber: v.optional(v.string()),
      additionalEmails: v.optional(v.array(v.string())),
      address: v.optional(v.array(v.string())),
      authCode: v.optional(v.string()),
      bank: v.optional(EFTBankDtoSchema),
      businessIdentifierCode: v.optional(v.string()),
      code: v.optional(v.string()),
      contact: v.optional(v.string()),
      eFTReference: v.optional(v.string()),
      email: v.optional(v.string()),
      fax: v.optional(v.string()),
      internationalBankAccountNumber: v.optional(v.string()),
      ledgerBalance: v.optional(v.number()),
      mobile: v.optional(v.string()),
      name: v.optional(v.string()),
      openingBalance: v.optional(OwnerOpeningBalanceInPeriodsDtoSchema),
      openingBalances: v.optional(v.array(OwnerOpeningBalanceDtoSchema)),
      ourCode: v.optional(v.string()),
      ownerTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      phone: v.optional(v.string()),
      postponedAccounting: v.optional(v.boolean()),
      timestamp: v.optional(v.string()),
      vatAnalysisTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      vatReg: v.optional(v.string()),
      vatType: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SuppliersId = os
  .route({
    method: 'DELETE',
    path: '/v1/suppliers/{id}',
    tags: ['Suppliers'],
    summary: 'Removes an existing Supplier.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SuppliersItemIdAccountTrans = os
  .route({
    method: 'GET',
    path: '/v1/suppliers/{itemId}/accountTrans',
    tags: ['Suppliers'],
    summary: "Returns a list of Supplier's account transactions.",
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(AccountTranDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SuppliersItemIdOpeningBalance = os
  .route({
    method: 'GET',
    path: '/v1/suppliers/{itemId}/openingBalance',
    tags: ['Suppliers'],
    summary:
      "Returns a Supplier's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OwnerOpeningBalanceInPeriodsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SuppliersItemIdOpeningBalanceList = os
  .route({
    method: 'GET',
    path: '/v1/suppliers/{itemId}/openingBalanceList',
    tags: ['Suppliers'],
    summary: "Returns a list of Supplier's opening balance transactions.",
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(OwnerOpeningBalanceDtoSchema))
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
  .input(v.array(VatRatesByVatCategoryDtoSchema))
  .output(v.object({}))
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
