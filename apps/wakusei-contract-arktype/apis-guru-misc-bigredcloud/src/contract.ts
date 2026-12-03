import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getV1Accounts: oc
    .route({
      method: 'GET',
      path: '/v1/accounts',
      tags: ['Accounts'],
      summary:
        'Returns a list of company\'s Accounts. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
    })
    .output(PageResultAccountDtoSchema),
  getV1AnalysisCategories: oc
    .route({
      method: 'GET',
      path: '/v1/analysisCategories',
      tags: ['AnalysisCategories'],
      summary:
        'Returns a list of company\'s Analysis Categories. Supports OData querying protocol.\r\nFiltering is allowed by "categoryTypeId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
    })
    .output(PageResultAnalysisCategoryDtoSchema),
  getV1BankAccounts: oc
    .route({
      method: 'GET',
      path: '/v1/bankAccounts',
      tags: ['BankAccounts'],
      summary:
        'Returns a list of company\'s Bank Account. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "acCode" fields.',
    })
    .output(PageResultBankAccountQueryDtoSchema),
  postV1BankAccounts: oc
    .route({
      method: 'POST',
      path: '/v1/bankAccounts',
      tags: ['BankAccounts'],
      summary: 'Creates a new Bank Account.',
    })
    .input(BankAccountDtoSchema)
    .output(type({})),
  putV1BankAccountsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/bankAccounts/batch',
      tags: ['BankAccounts'],
      summary: 'Processes a batch of Bank Accounts.',
    })
    .input(type(BatchItemBankAccountDtoSchema).array())
    .output(type({})),
  getV1BankAccountsId: oc
    .route({
      method: 'GET',
      path: '/v1/bankAccounts/{id}',
      tags: ['BankAccounts'],
      summary: 'Returns information about a single Bank Account.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BankAccountDtoSchema),
  putV1BankAccountsId: oc
    .route({
      method: 'PUT',
      path: '/v1/bankAccounts/{id}',
      tags: ['BankAccounts'],
      summary: 'Updates an existing Bank Account.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'accountName?': type('string'),
        'accountNumber?': type('string'),
        'address?': type('string[]'),
        'bankFeedSource?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'businessIdentifierCodes?': type('string'),
        'categoryId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creditorScheme?': type('string'),
        'details?': type('string'),
        'internationalBankAccountNumber?': type('string'),
        'isDefaultBank?': type('boolean'),
        'lastChq?': type('string'),
        'nominalAcCode?': type('string'),
        'oBalance?': type('number'),
        'sortCode?': type('string'),
        'timestamp?': type('string'),
      }),
    )
    .output(type({})),
  deleteV1BankAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/bankAccounts/{id}',
      tags: ['BankAccounts'],
      summary: 'Removes an existing Bank Account.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1BookTranTypes: oc
    .route({
      method: 'GET',
      path: '/v1/bookTranTypes',
      tags: ['BookTranTypes'],
      summary:
        'Returns a list of global Book Transactions\' Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultBookTranTypeDtoSchema),
  getV1CashPayments: oc
    .route({
      method: 'GET',
      path: '/v1/cashPayments',
      tags: ['CashPayments'],
      summary:
        'Returns a list of company\'s Cash Payments. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultCashPaymentQueryDtoSchema),
  postV1CashPayments: oc
    .route({
      method: 'POST',
      path: '/v1/cashPayments',
      tags: ['CashPayments'],
      summary: 'Creates a new Cash Payment.',
    })
    .input(CashPaymentDtoSchema)
    .output(type({})),
  putV1CashPaymentsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/cashPayments/batch',
      tags: ['CashPayments'],
      summary: 'Processes a batch of Cash Payments.',
    })
    .input(type(BatchItemCashPaymentDtoSchema).array())
    .output(type({})),
  getV1CashPaymentsId: oc
    .route({
      method: 'GET',
      path: '/v1/cashPayments/{id}',
      tags: ['CashPayments'],
      summary: 'Returns information about a single Cash Payment.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CashPaymentDtoSchema),
  putV1CashPaymentsId: oc
    .route({
      method: 'PUT',
      path: '/v1/cashPayments/{id}',
      tags: ['CashPayments'],
      summary: 'Updates an existing Cash Payment.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'acEntries?': type(AcEntryDtoSchema).array(),
        'bankAccountCode?': type('string'),
        'bankAccountId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'bookTranTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customFields?': type(AcudfValueDtoSchema).array(),
        'detailCollection?': type('string[]'),
        'discount?': type('number'),
        'entryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ledger?': type('number'),
        'lodgement?': type('number'),
        'note?': type('string'),
        'plaidTransactionId?': type('string'),
        'procDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'supplierId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timestamp?': type('string'),
        'total?': type('number'),
      }),
    )
    .output(type({})),
  deleteV1CashPaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/cashPayments/{id}',
      tags: ['CashPayments'],
      summary: 'Removes an existing Cash Payment.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1CashReceipts: oc
    .route({
      method: 'GET',
      path: '/v1/cashReceipts',
      tags: ['CashReceipts'],
      summary:
        'Returns a list of company\'s Cash Receipts. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultCashReceiptQueryDtoSchema),
  postV1CashReceipts: oc
    .route({
      method: 'POST',
      path: '/v1/cashReceipts',
      tags: ['CashReceipts'],
      summary: 'Creates a new Cash Receipt.',
    })
    .input(CashReceiptDtoSchema)
    .output(type({})),
  putV1CashReceiptsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/cashReceipts/batch',
      tags: ['CashReceipts'],
      summary: 'Processes a batch of Cash Receipts.',
    })
    .input(type(BatchItemCashReceiptDtoSchema).array())
    .output(type({})),
  getV1CashReceiptsId: oc
    .route({
      method: 'GET',
      path: '/v1/cashReceipts/{id}',
      tags: ['CashReceipts'],
      summary: 'Returns information about a single Cash Receipt.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CashReceiptDtoSchema),
  putV1CashReceiptsId: oc
    .route({
      method: 'PUT',
      path: '/v1/cashReceipts/{id}',
      tags: ['CashReceipts'],
      summary: 'Updates an existing Cash Receipt.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'acEntries?': type(AcEntryDtoSchema).array(),
        'bookTranTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customFields?': type(AcudfValueDtoSchema).array(),
        'customerId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'detailCollection?': type('string[]'),
        'discount?': type('number'),
        'entryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ledger?': type('number'),
        'note?': type('string'),
        'plaidTransactionId?': type('string'),
        'procDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'timestamp?': type('string'),
        'total?': type('number'),
        'unallocated?': type('number'),
        'vatEntries?': type(VatEntryDtoSchema).array(),
        'vatTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  deleteV1CashReceiptsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/cashReceipts/{id}',
      tags: ['CashReceipts'],
      summary: 'Removes an existing Cash Receipt.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1CategoryTypes: oc
    .route({
      method: 'GET',
      path: '/v1/categoryTypes',
      tags: ['CategoryTypes'],
      summary:
        'Returns a list of company\'s Category Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultCategoryTypeDtoSchema),
  getV1CompanySettings: oc
    .route({
      method: 'GET',
      path: '/v1/companySettings',
      tags: ['CompanySettings'],
      summary:
        'Returns a list of company settings. Supports OData querying protocol.\r\nFiltering is forbidden.',
    })
    .output(PageResultCompanySettingDtoSchema),
  getV1CompanySetupConfig: oc
    .route({
      method: 'GET',
      path: '/v1/companySetupConfig',
      tags: ['CompanySetupConfig'],
      summary: 'Returns the company configuration settings.',
    })
    .output(CompanySetupConfigViewModelSchema),
  getV1CompanySetupConfigGetCompanyOptions: oc
    .route({
      method: 'GET',
      path: '/v1/companySetupConfig/getCompanyOptions',
      tags: ['CompanySetupConfig'],
      summary: 'Returns the company option setting.',
    })
    .output(CompanyOptionDtoSchema),
  getV1CompanySetupConfigGetFinancialYear: oc
    .route({
      method: 'GET',
      path: '/v1/companySetupConfig/getFinancialYear',
      tags: ['CompanySetupConfig'],
      summary: 'Returns the financial year.',
    })
    .output(FinancialYearDtoSchema),
  getV1Customers: oc
    .route({
      method: 'GET',
      path: '/v1/customers',
      tags: ['Customers'],
      summary:
        'Returns a list of company\'s Customers. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
    })
    .output(PageResultCustomerQueryDtoSchema),
  postV1Customers: oc
    .route({
      method: 'POST',
      path: '/v1/customers',
      tags: ['Customers'],
      summary: 'Creates a new Customer.',
    })
    .input(CustomerDtoSchema)
    .output(type({})),
  putV1CustomersBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/customers/batch',
      tags: ['Customers'],
      summary: 'Processes a batch of Customers.',
    })
    .input(type(BatchItemCustomerDtoSchema).array())
    .output(type({})),
  getV1CustomersId: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{id}',
      tags: ['Customers'],
      summary:
        "Returns information about a single Customer. You may specify that Customer's ledger balance should be calculated.",
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'needBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CustomerDtoSchema),
  putV1CustomersId: oc
    .route({
      method: 'PUT',
      path: '/v1/customers/{id}',
      tags: ['Customers'],
      summary: 'Updates an existing Customer.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'accountName?': type('string'),
        'accountNumber?': type('string'),
        'additionalEmails?': type('string[]'),
        'address?': type('string[]'),
        'authCode?': type('string'),
        'bank?': EFTBankDtoSchema,
        'businessIdentifierCode?': type('string'),
        'code?': type('string'),
        'contact?': type('string'),
        'delivery?': type('string[]'),
        'eFTReference?': type('string'),
        'email?': type('string'),
        'fax?': type('string'),
        'internationalBankAccountNumber?': type('string'),
        'ledgerBalance?': type('number'),
        'mobile?': type('string'),
        'name?': type('string'),
        'openingBalance?': OwnerOpeningBalanceInPeriodsDtoSchema,
        'openingBalances?': type(OwnerOpeningBalanceDtoSchema).array(),
        'ourCode?': type('string'),
        'ownerTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'phone?': type('string'),
        'timestamp?': type('string'),
        'vatAnalysisTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'vatReg?': type('string'),
        'vatType?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  deleteV1CustomersId: oc
    .route({
      method: 'DELETE',
      path: '/v1/customers/{id}',
      tags: ['Customers'],
      summary: 'Removes an existing Customer.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1CustomersItemIdAccountTrans: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{itemId}/accountTrans',
      tags: ['Customers'],
      summary: "Returns a list of Customer's account transactions.",
    })
    .input(
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(AccountTranDtoSchema).array()),
  getV1CustomersItemIdOpeningBalance: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{itemId}/openingBalance',
      tags: ['Customers'],
      summary:
        "Returns a Customer's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
    })
    .input(
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OwnerOpeningBalanceInPeriodsDtoSchema),
  getV1CustomersItemIdOpeningBalanceList: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{itemId}/openingBalanceList',
      tags: ['Customers'],
      summary: "Returns a list of Customer's opening balance transactions.",
    })
    .input(
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(OwnerOpeningBalanceDtoSchema).array()),
  getV1CustomersItemIdQuotes: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{itemId}/quotes',
      tags: ['Customers'],
      summary: "Returns a list of Customer's quotes.",
    })
    .input(
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(QuoteDtoSchema).array()),
  postV1EmailSendEmailStatement: oc
    .route({
      method: 'POST',
      path: '/v1/email/sendEmailStatement',
      tags: ['Email'],
      summary:
        'Sends a Statement email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
    })
    .input(EmailStatementDtoSchema)
    .output(type({})),
  postV1EmailSendQuote: oc
    .route({
      method: 'POST',
      path: '/v1/email/sendQuote',
      tags: ['Email'],
      summary:
        'Sends a Quote email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
    })
    .input(EmailQuoteDtoSchema)
    .output(type({})),
  postV1EmailSendSalesInvoice: oc
    .route({
      method: 'POST',
      path: '/v1/email/sendSalesInvoice',
      tags: ['Email'],
      summary:
        'Sends a Sales Invoice email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Sales Invoice Customer\'s address.',
    })
    .input(SalesInvoiceEmailInfoDtoSchema)
    .output(type({})),
  getV1OwnerTypeGroups: oc
    .route({
      method: 'GET',
      path: '/v1/ownerTypeGroups',
      tags: ['OwnerTypeGroups'],
      summary:
        'Returns a list of global Owner Type Groups. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultOwnerTypeGroupDtoSchema),
  getV1OwnerTypes: oc
    .route({
      method: 'GET',
      path: '/v1/ownerTypes',
      tags: ['OwnerTypes'],
      summary:
        'Returns a list of global Owner Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultOwnerTypeDtoSchema),
  getV1Payments: oc
    .route({
      method: 'GET',
      path: '/v1/payments',
      tags: ['Payments'],
      summary:
        'Returns a list of company\'s Payments. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultPaymentQueryDtoSchema),
  postV1Payments: oc
    .route({
      method: 'POST',
      path: '/v1/payments',
      tags: ['Payments'],
      summary: 'Creates a new Payment.',
    })
    .input(PaymentDtoSchema)
    .output(type({})),
  putV1PaymentsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/payments/batch',
      tags: ['Payments'],
      summary: 'Processes a batch of Payments.',
    })
    .input(type(BatchItemPaymentDtoSchema).array())
    .output(type({})),
  getV1PaymentsId: oc
    .route({
      method: 'GET',
      path: '/v1/payments/{id}',
      tags: ['Payments'],
      summary: 'Returns information about a single Payments.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PaymentDtoSchema),
  putV1PaymentsId: oc
    .route({
      method: 'PUT',
      path: '/v1/payments/{id}',
      tags: ['Payments'],
      summary: 'Updates an existing Payment.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'acEntries?': type(AcEntryDtoSchema).array(),
        'bankAccountCode?': type('string'),
        'bankAccountId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'bookTranTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customFields?': type(AcudfValueDtoSchema).array(),
        'detailCollection?': type('string[]'),
        'discount?': type('number'),
        'entryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'note?': type('string'),
        'plaidTransactionId?': type('string'),
        'procDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reference?': type('string'),
        'supplierId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timestamp?': type('string'),
        'total?': type('number'),
        'transferBankCode?': type('string'),
        'transferBankId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'unallocated?': type('number'),
      }),
    )
    .output(type({})),
  deleteV1PaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/payments/{id}',
      tags: ['Payments'],
      summary: 'Removes an existing Payment.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1ProductTypes: oc
    .route({
      method: 'GET',
      path: '/v1/productTypes',
      tags: ['ProductTypes'],
      summary:
        'Returns a list of global Product Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultOwnerTypeDtoSchema),
  getV1Products: oc
    .route({
      method: 'GET',
      path: '/v1/products',
      tags: ['Products'],
      summary:
        'Returns a list of company\'s Products. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "stockCode" fields.',
    })
    .output(PageResultProductDtoSchema),
  postV1Products: oc
    .route({
      method: 'POST',
      path: '/v1/products',
      tags: ['Products'],
      summary: 'Creates a new Product.',
    })
    .input(ProductDtoSchema)
    .output(type({})),
  putV1ProductsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/products/batch',
      tags: ['Products'],
      summary: 'Processes a batch of Products.',
    })
    .input(type(BatchItemProductDtoSchema).array())
    .output(type({})),
  getV1ProductsId: oc
    .route({
      method: 'GET',
      path: '/v1/products/{id}',
      tags: ['Products'],
      summary: 'Returns information about a single Product.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProductDtoSchema),
  putV1ProductsId: oc
    .route({
      method: 'PUT',
      path: '/v1/products/{id}',
      tags: ['Products'],
      summary: 'Updates an existing Product.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'details?': type('string[]'),
        'grossUnitPrice?': type('boolean'),
        'hasDefaultVatRate?': type('boolean'),
        'productTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'stockCode?': type('string'),
        'timestamp?': type('string'),
        'unitPrice?': type('number'),
        'vatAnalysisTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'vatRateId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  deleteV1ProductsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/products/{id}',
      tags: ['Products'],
      summary: 'Removes an existing Product.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1Purchases: oc
    .route({
      method: 'GET',
      path: '/v1/purchases',
      tags: ['Purchases'],
      summary:
        'Returns a list of company\'s Purchases. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultPurchaseQueryDtoSchema),
  postV1Purchases: oc
    .route({
      method: 'POST',
      path: '/v1/purchases',
      tags: ['Purchases'],
      summary: 'Creates a new Purchase.',
    })
    .input(PurchaseDtoSchema)
    .output(type({})),
  putV1PurchasesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/purchases/batch',
      tags: ['Purchases'],
      summary: 'Processes a batch of Purchases.',
    })
    .input(type(BatchItemPurchaseDtoSchema).array())
    .output(type({})),
  getV1PurchasesId: oc
    .route({
      method: 'GET',
      path: '/v1/purchases/{id}',
      tags: ['Purchases'],
      summary: 'Returns information about a single Purchases.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PurchaseDtoSchema),
  putV1PurchasesId: oc
    .route({
      method: 'PUT',
      path: '/v1/purchases/{id}',
      tags: ['Purchases'],
      summary: 'Updates an existing Purchase.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'acEntries?': type(AcEntryDtoSchema).array(),
        'bookTranTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customFields?': type(AcudfValueDtoSchema).array(),
        'detailCollection?': type('string[]'),
        'entryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'isDiscrepancyAccepted?': type('boolean'),
        'netGoods?': type('number'),
        'netServices?': type('number'),
        'note?': type('string'),
        'postponedAccounting?': type('boolean'),
        'procDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reference?': type('string'),
        'supplierId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timestamp?': type('string'),
        'total?': type('number'),
        'totalNet?': type('number'),
        'totalVAT?': type('number'),
        'unallocated?': type('number'),
        'unpaid?': type('number'),
        'vatEntries?': type(VatEntryDtoSchema).array(),
        'vatTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  deleteV1PurchasesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/purchases/{id}',
      tags: ['Purchases'],
      summary: 'Removes an existing Purchase.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1Quotes: oc
    .route({
      method: 'GET',
      path: '/v1/quotes',
      tags: ['Quote'],
      summary:
        'Returns a list of company\'s Quotes.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id".',
    })
    .output(PageResultQuoteDtoSchema),
  postV1Quotes: oc
    .route({ method: 'POST', path: '/v1/quotes', tags: ['Quote'], summary: 'Creates a new Quote.' })
    .input(QuoteDtoSchema)
    .output(type({})),
  putV1QuotesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/quotes/batch',
      tags: ['Quote'],
      summary: 'Processes a batch of Quote.',
    })
    .input(type(BatchItemQuoteDtoSchema).array())
    .output(type({})),
  putV1QuotesCloseId: oc
    .route({
      method: 'PUT',
      path: '/v1/quotes/close/{id}',
      tags: ['Quote'],
      summary: 'Close a Quote.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  postV1QuotesCreateQuoteWithGeneratingReference: oc
    .route({
      method: 'POST',
      path: '/v1/quotes/createQuoteWithGeneratingReference',
      tags: ['Quote'],
      summary: 'Creates a new Quote with auto generating reference.',
    })
    .input(QuoteDtoSchema)
    .output(type({})),
  postV1QuotesGenerateSaleInvoice: oc
    .route({
      method: 'POST',
      path: '/v1/quotes/generateSaleInvoice',
      tags: ['Quote'],
      summary:
        'Generate a sale invoice from a Quote.\r\nWhen sale invoice is empty, new sale invoice will be generated from Quote.',
    })
    .input(QuoteGeneratingInvoiceDtoSchema)
    .output(type({})),
  putV1QuotesReopenId: oc
    .route({
      method: 'PUT',
      path: '/v1/quotes/reopen/{id}',
      tags: ['Quote'],
      summary: 'Reopen a Quote.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  getV1QuotesId: oc
    .route({
      method: 'GET',
      path: '/v1/quotes/{id}',
      tags: ['Quote'],
      summary: 'Returns information about a single Quote.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(QuoteDtoSchema),
  putV1QuotesId: oc
    .route({
      method: 'PUT',
      path: '/v1/quotes/{id}',
      tags: ['Quote'],
      summary: 'Updates an existing Quote.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'closedDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'comments?': type('string'),
        'companyId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customFields?': type(AcudfValueDtoSchema).array(),
        'customerOwnerId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customerOwnerName?': type('string'),
        'ddNumber?': type('string'),
        'deliveryList?': type('string'),
        'deliveryTo?': type('string[]'),
        'entryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'layoutType?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'note?': type('string'),
        'poNumber?': type('string'),
        'procDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'productTrans?': type(QuoteProductTransDtoSchema).array(),
        'reference?': type('string'),
        'saleInvoiceId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'saleRepCode?': type('string'),
        'saleRepId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeStamp?': type('string'),
        'total?': type('number'),
        'totalNet?': type('number'),
        'totalVat?': type('number'),
        'vatTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  deleteV1QuotesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/quotes/{id}',
      tags: ['Quote'],
      summary: 'Removes an existing Quote.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1Sales: oc
    .route({
      method: 'GET',
      path: '/v1/sales',
      tags: ['Sales'],
      summary:
        'Returns a list of company\'s Sales Entries, Sales Invoices and Sales Credit Notes. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultSalesQueryDtoSchema),
  getV1SalesCreditNotes: oc
    .route({
      method: 'GET',
      path: '/v1/salesCreditNotes',
      tags: ['SalesCreditNotes'],
      summary:
        'Returns a list of company\'s Sales Credit Notes. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultSalesCreditNoteQueryDtoSchema),
  postV1SalesCreditNotes: oc
    .route({
      method: 'POST',
      path: '/v1/salesCreditNotes',
      tags: ['SalesCreditNotes'],
      summary: 'Creates a new Sales Credit Note.',
    })
    .input(SalesInvoiceCreditNoteDtoSchema)
    .output(type({})),
  putV1SalesCreditNotesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/salesCreditNotes/batch',
      tags: ['SalesCreditNotes'],
      summary: 'Processes a batch of Sales Credit Notes.',
    })
    .input(type(BatchItemSalesInvoiceCreditNoteDtoSchema).array())
    .output(type({})),
  getV1SalesCreditNotesId: oc
    .route({
      method: 'GET',
      path: '/v1/salesCreditNotes/{id}',
      tags: ['SalesCreditNotes'],
      summary: 'Returns information about a single Sales Credit Note.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SalesInvoiceCreditNoteDtoSchema),
  putV1SalesCreditNotesId: oc
    .route({
      method: 'PUT',
      path: '/v1/salesCreditNotes/{id}',
      tags: ['SalesCreditNotes'],
      summary: 'Updates an existing Sales Credit Note.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'bookTranTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customFields?': type(AcudfValueDtoSchema).array(),
        'customerId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'deliveryTo?': type('string[]'),
        'details?': type('string'),
        'entryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'loType?': type('string'),
        'netGoods?': type('number'),
        'netServices?': type('number'),
        'note?': type('string'),
        'ourReference?': type('string'),
        'procDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'productTrans?': type(ProductTranDtoSchema).array(),
        'quoteId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reference?': type('string'),
        'saleRepCode?': type('string'),
        'saleRepId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timestamp?': type('string'),
        'total?': type('number'),
        'totalNet?': type('number'),
        'totalVAT?': type('number'),
        'unpaid?': type('number'),
        'vatTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'yourReference?': type('string'),
      }),
    )
    .output(type({})),
  deleteV1SalesCreditNotesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/salesCreditNotes/{id}',
      tags: ['SalesCreditNotes'],
      summary: 'Removes an existing Sales Credit Note.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1SalesEntries: oc
    .route({
      method: 'GET',
      path: '/v1/salesEntries',
      tags: ['SalesEntries'],
      summary:
        'Returns a list of company\'s Sales Entries. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultSalesEntryQueryDtoSchema),
  postV1SalesEntries: oc
    .route({
      method: 'POST',
      path: '/v1/salesEntries',
      tags: ['SalesEntries'],
      summary: 'Creates a new Sales Entry.',
    })
    .input(SalesEntryDtoSchema)
    .output(type({})),
  putV1SalesEntriesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/salesEntries/batch',
      tags: ['SalesEntries'],
      summary: 'Processes a batch of Sales Entries.',
    })
    .input(type(BatchItemSalesEntryDtoSchema).array())
    .output(type({})),
  getV1SalesEntriesId: oc
    .route({
      method: 'GET',
      path: '/v1/salesEntries/{id}',
      tags: ['SalesEntries'],
      summary: 'Returns information about a single Sales Entry.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SalesEntryDtoSchema),
  putV1SalesEntriesId: oc
    .route({
      method: 'PUT',
      path: '/v1/salesEntries/{id}',
      tags: ['SalesEntries'],
      summary: 'Updates an existing Sales Entry.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'acEntries?': type(AcEntryDtoSchema).array(),
        'bookTranTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customFields?': type(AcudfValueDtoSchema).array(),
        'customerId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'detailCollection?': type('string[]'),
        'details?': type('string'),
        'entryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'netGoods?': type('number'),
        'netServices?': type('number'),
        'note?': type('string'),
        'procDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reference?': type('string'),
        'timestamp?': type('string'),
        'total?': type('number'),
        'totalNet?': type('number'),
        'totalVAT?': type('number'),
        'unpaid?': type('number'),
        'vatEntries?': type(VatEntryDtoSchema).array(),
        'vatTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  deleteV1SalesEntriesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/salesEntries/{id}',
      tags: ['SalesEntries'],
      summary: 'Removes an existing Sales Entry.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1SalesInvoices: oc
    .route({
      method: 'GET',
      path: '/v1/salesInvoices',
      tags: ['SalesInvoices'],
      summary:
        'Returns a list of company\'s Sales Invoices. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultSalesInvoiceQueryDtoSchema),
  postV1SalesInvoices: oc
    .route({
      method: 'POST',
      path: '/v1/salesInvoices',
      tags: ['SalesInvoices'],
      summary: 'Creates a new Sales Invoice.',
    })
    .input(SalesInvoiceCreditNoteDtoSchema)
    .output(type({})),
  putV1SalesInvoicesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/salesInvoices/batch',
      tags: ['SalesInvoices'],
      summary: 'Processes a batch of Sales Invoices.',
    })
    .input(type(BatchItemSalesInvoiceCreditNoteDtoSchema).array())
    .output(type({})),
  postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReference: oc
    .route({
      method: 'POST',
      path: '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
      tags: ['SalesInvoices'],
      summary: 'Creates a new Sale Invoice with auto generating reference.',
    })
    .input(SalesInvoiceCreditNoteDtoSchema)
    .output(type({})),
  getV1SalesInvoicesId: oc
    .route({
      method: 'GET',
      path: '/v1/salesInvoices/{id}',
      tags: ['SalesInvoices'],
      summary: 'Returns information about a single Sales Invoice.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SalesInvoiceCreditNoteDtoSchema),
  putV1SalesInvoicesId: oc
    .route({
      method: 'PUT',
      path: '/v1/salesInvoices/{id}',
      tags: ['SalesInvoices'],
      summary: 'Updates an existing Sales Invoice.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'acCode?': type('string'),
        'bookTranTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'customFields?': type(AcudfValueDtoSchema).array(),
        'customerId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'deliveryTo?': type('string[]'),
        'details?': type('string'),
        'entryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'loType?': type('string'),
        'netGoods?': type('number'),
        'netServices?': type('number'),
        'note?': type('string'),
        'ourReference?': type('string'),
        'procDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'productTrans?': type(ProductTranDtoSchema).array(),
        'quoteId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reference?': type('string'),
        'saleRepCode?': type('string'),
        'saleRepId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timestamp?': type('string'),
        'total?': type('number'),
        'totalNet?': type('number'),
        'totalVAT?': type('number'),
        'unpaid?': type('number'),
        'vatTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'yourReference?': type('string'),
      }),
    )
    .output(type({})),
  deleteV1SalesInvoicesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/salesInvoices/{id}',
      tags: ['SalesInvoices'],
      summary: 'Removes an existing Sales Invoice.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1SalesReps: oc
    .route({
      method: 'GET',
      path: '/v1/salesReps',
      tags: ['SalesRep'],
      summary:
        'Returns a list of company\'s SaleRep.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id".',
    })
    .output(PageResultSaleRepsDtoSchema),
  postV1SalesReps: oc
    .route({
      method: 'POST',
      path: '/v1/salesReps',
      tags: ['SalesRep'],
      summary: 'Creates a new SaleRep.',
    })
    .input(SaleRepsDtoSchema)
    .output(type({})),
  putV1SalesRepsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/salesReps/batch',
      tags: ['SalesRep'],
      summary: 'Processes a batch of Sale Rep.',
    })
    .input(type(BatchItemSaleRepsDtoSchema).array())
    .output(type({})),
  getV1SalesRepsId: oc
    .route({
      method: 'GET',
      path: '/v1/salesReps/{id}',
      tags: ['SalesRep'],
      summary: 'Returns information about a single SaleRep.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SaleRepsDtoSchema),
  putV1SalesRepsId: oc
    .route({
      method: 'PUT',
      path: '/v1/salesReps/{id}',
      tags: ['SalesRep'],
      summary: 'Updates an existing Sale Rep.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'code?': type('string'),
        'companyId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'email?': type('string'),
        'name?': type('string'),
        'phone?': type('string'),
        'timeStamp?': type('string'),
      }),
    )
    .output(type({})),
  deleteV1SalesRepsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/salesReps/{id}',
      tags: ['SalesRep'],
      summary: 'Removes an existing Sale Rep.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1Suppliers: oc
    .route({
      method: 'GET',
      path: '/v1/suppliers',
      tags: ['Suppliers'],
      summary:
        'Returns a list of company\'s Suppliers. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
    })
    .output(PageResultSupplierQueryDtoSchema),
  postV1Suppliers: oc
    .route({
      method: 'POST',
      path: '/v1/suppliers',
      tags: ['Suppliers'],
      summary: 'Creates a new Supplier.',
    })
    .input(SupplierDtoSchema)
    .output(type({})),
  putV1SuppliersBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/suppliers/batch',
      tags: ['Suppliers'],
      summary: 'Processes a batch of Suppliers.',
    })
    .input(type(BatchItemSupplierDtoSchema).array())
    .output(type({})),
  getV1SuppliersId: oc
    .route({
      method: 'GET',
      path: '/v1/suppliers/{id}',
      tags: ['Suppliers'],
      summary:
        "Returns information about a single Supplier. You may specify that Supplier's ledger balance should be calculated.",
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'needBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SupplierDtoSchema),
  putV1SuppliersId: oc
    .route({
      method: 'PUT',
      path: '/v1/suppliers/{id}',
      tags: ['Suppliers'],
      summary: 'Updates an existing Supplier.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'accountName?': type('string'),
        'accountNumber?': type('string'),
        'additionalEmails?': type('string[]'),
        'address?': type('string[]'),
        'authCode?': type('string'),
        'bank?': EFTBankDtoSchema,
        'businessIdentifierCode?': type('string'),
        'code?': type('string'),
        'contact?': type('string'),
        'eFTReference?': type('string'),
        'email?': type('string'),
        'fax?': type('string'),
        'internationalBankAccountNumber?': type('string'),
        'ledgerBalance?': type('number'),
        'mobile?': type('string'),
        'name?': type('string'),
        'openingBalance?': OwnerOpeningBalanceInPeriodsDtoSchema,
        'openingBalances?': type(OwnerOpeningBalanceDtoSchema).array(),
        'ourCode?': type('string'),
        'ownerTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'phone?': type('string'),
        'postponedAccounting?': type('boolean'),
        'timestamp?': type('string'),
        'vatAnalysisTypeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'vatReg?': type('string'),
        'vatType?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
  deleteV1SuppliersId: oc
    .route({
      method: 'DELETE',
      path: '/v1/suppliers/{id}',
      tags: ['Suppliers'],
      summary: 'Removes an existing Supplier.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string'),
      }),
    )
    .output(type({})),
  getV1SuppliersItemIdAccountTrans: oc
    .route({
      method: 'GET',
      path: '/v1/suppliers/{itemId}/accountTrans',
      tags: ['Suppliers'],
      summary: "Returns a list of Supplier's account transactions.",
    })
    .input(
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(AccountTranDtoSchema).array()),
  getV1SuppliersItemIdOpeningBalance: oc
    .route({
      method: 'GET',
      path: '/v1/suppliers/{itemId}/openingBalance',
      tags: ['Suppliers'],
      summary:
        "Returns a Supplier's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
    })
    .input(
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OwnerOpeningBalanceInPeriodsDtoSchema),
  getV1SuppliersItemIdOpeningBalanceList: oc
    .route({
      method: 'GET',
      path: '/v1/suppliers/{itemId}/openingBalanceList',
      tags: ['Suppliers'],
      summary: "Returns a list of Supplier's opening balance transactions.",
    })
    .input(
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(OwnerOpeningBalanceDtoSchema).array()),
  getV1UserDefinedFields: oc
    .route({
      method: 'GET',
      path: '/v1/userDefinedFields',
      tags: ['UserDefinedFields'],
      summary:
        'Returns a list of company\'s User Defined Fields. Supports OData querying protocol.\r\nFiltering is allowed by "categoryTypeId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
    })
    .output(PageResultUserDefinedFieldDtoSchema),
  getV1VatAnalysisTypes: oc
    .route({
      method: 'GET',
      path: '/v1/vatAnalysisTypes',
      tags: ['VatAnalysisTypes'],
      summary:
        'Returns a list of global Vat Analysis Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultVatAnalysisTypeDtoSchema),
  getV1VatCategories: oc
    .route({
      method: 'GET',
      path: '/v1/vatCategories',
      tags: ['VatCategories'],
      summary:
        'Returns a list of global Vat Categories. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultVatCategoryDtoSchema),
  postV1VatCategoriesVatRates: oc
    .route({
      method: 'POST',
      path: '/v1/vatCategories/vatRates',
      tags: ['VatCategories'],
      summary: 'Process Vat Rates',
    })
    .input(type(VatRatesByVatCategoryDtoSchema).array())
    .output(type({})),
  getV1VatRates: oc
    .route({
      method: 'GET',
      path: '/v1/vatRates',
      tags: ['VatRates'],
      summary:
        'Returns a list of company\'s Vat Rates. Supports OData querying protocol.\r\nFiltering is allowed by "vatCategoryId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
    })
    .output(PageResultVatRateDtoSchema),
  getV1VatTypes: oc
    .route({
      method: 'GET',
      path: '/v1/vatTypes',
      tags: ['VatTypes'],
      summary:
        'Returns a list of global Vat Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
    })
    .output(PageResultVatTypeDtoSchema),
}
