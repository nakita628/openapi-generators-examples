import { oc } from '@orpc/contract'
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
    .output(z.object({})),
  putV1BankAccountsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/bankAccounts/batch',
      tags: ['BankAccounts'],
      summary: 'Processes a batch of Bank Accounts.',
    })
    .input(z.array(BatchItemBankAccountDtoSchema))
    .output(z.object({})),
  getV1BankAccountsId: oc
    .route({
      method: 'GET',
      path: '/v1/bankAccounts/{id}',
      tags: ['BankAccounts'],
      summary: 'Returns information about a single Bank Account.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(BankAccountDtoSchema),
  putV1BankAccountsId: oc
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
    .output(z.object({})),
  deleteV1BankAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/bankAccounts/{id}',
      tags: ['BankAccounts'],
      summary: 'Removes an existing Bank Account.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1CashPaymentsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/cashPayments/batch',
      tags: ['CashPayments'],
      summary: 'Processes a batch of Cash Payments.',
    })
    .input(z.array(BatchItemCashPaymentDtoSchema))
    .output(z.object({})),
  getV1CashPaymentsId: oc
    .route({
      method: 'GET',
      path: '/v1/cashPayments/{id}',
      tags: ['CashPayments'],
      summary: 'Returns information about a single Cash Payment.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(CashPaymentDtoSchema),
  putV1CashPaymentsId: oc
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
    .output(z.object({})),
  deleteV1CashPaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/cashPayments/{id}',
      tags: ['CashPayments'],
      summary: 'Removes an existing Cash Payment.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1CashReceiptsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/cashReceipts/batch',
      tags: ['CashReceipts'],
      summary: 'Processes a batch of Cash Receipts.',
    })
    .input(z.array(BatchItemCashReceiptDtoSchema))
    .output(z.object({})),
  getV1CashReceiptsId: oc
    .route({
      method: 'GET',
      path: '/v1/cashReceipts/{id}',
      tags: ['CashReceipts'],
      summary: 'Returns information about a single Cash Receipt.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(CashReceiptDtoSchema),
  putV1CashReceiptsId: oc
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
    .output(z.object({})),
  deleteV1CashReceiptsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/cashReceipts/{id}',
      tags: ['CashReceipts'],
      summary: 'Removes an existing Cash Receipt.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1CustomersBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/customers/batch',
      tags: ['Customers'],
      summary: 'Processes a batch of Customers.',
    })
    .input(z.array(BatchItemCustomerDtoSchema))
    .output(z.object({})),
  getV1CustomersId: oc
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
    .output(CustomerDtoSchema),
  putV1CustomersId: oc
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
    .output(z.object({})),
  deleteV1CustomersId: oc
    .route({
      method: 'DELETE',
      path: '/v1/customers/{id}',
      tags: ['Customers'],
      summary: 'Removes an existing Customer.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
  getV1CustomersItemIdAccountTrans: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{itemId}/accountTrans',
      tags: ['Customers'],
      summary: "Returns a list of Customer's account transactions.",
    })
    .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.array(AccountTranDtoSchema)),
  getV1CustomersItemIdOpeningBalance: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{itemId}/openingBalance',
      tags: ['Customers'],
      summary:
        "Returns a Customer's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
    })
    .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
    .output(OwnerOpeningBalanceInPeriodsDtoSchema),
  getV1CustomersItemIdOpeningBalanceList: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{itemId}/openingBalanceList',
      tags: ['Customers'],
      summary: "Returns a list of Customer's opening balance transactions.",
    })
    .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.array(OwnerOpeningBalanceDtoSchema)),
  getV1CustomersItemIdQuotes: oc
    .route({
      method: 'GET',
      path: '/v1/customers/{itemId}/quotes',
      tags: ['Customers'],
      summary: "Returns a list of Customer's quotes.",
    })
    .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.array(QuoteDtoSchema)),
  postV1EmailSendEmailStatement: oc
    .route({
      method: 'POST',
      path: '/v1/email/sendEmailStatement',
      tags: ['Email'],
      summary:
        'Sends a Statement email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
    })
    .input(EmailStatementDtoSchema)
    .output(z.object({})),
  postV1EmailSendQuote: oc
    .route({
      method: 'POST',
      path: '/v1/email/sendQuote',
      tags: ['Email'],
      summary:
        'Sends a Quote email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
    })
    .input(EmailQuoteDtoSchema)
    .output(z.object({})),
  postV1EmailSendSalesInvoice: oc
    .route({
      method: 'POST',
      path: '/v1/email/sendSalesInvoice',
      tags: ['Email'],
      summary:
        'Sends a Sales Invoice email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Sales Invoice Customer\'s address.',
    })
    .input(SalesInvoiceEmailInfoDtoSchema)
    .output(z.object({})),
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
    .output(z.object({})),
  putV1PaymentsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/payments/batch',
      tags: ['Payments'],
      summary: 'Processes a batch of Payments.',
    })
    .input(z.array(BatchItemPaymentDtoSchema))
    .output(z.object({})),
  getV1PaymentsId: oc
    .route({
      method: 'GET',
      path: '/v1/payments/{id}',
      tags: ['Payments'],
      summary: 'Returns information about a single Payments.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(PaymentDtoSchema),
  putV1PaymentsId: oc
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
    .output(z.object({})),
  deleteV1PaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/payments/{id}',
      tags: ['Payments'],
      summary: 'Removes an existing Payment.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1ProductsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/products/batch',
      tags: ['Products'],
      summary: 'Processes a batch of Products.',
    })
    .input(z.array(BatchItemProductDtoSchema))
    .output(z.object({})),
  getV1ProductsId: oc
    .route({
      method: 'GET',
      path: '/v1/products/{id}',
      tags: ['Products'],
      summary: 'Returns information about a single Product.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ProductDtoSchema),
  putV1ProductsId: oc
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
    .output(z.object({})),
  deleteV1ProductsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/products/{id}',
      tags: ['Products'],
      summary: 'Removes an existing Product.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1PurchasesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/purchases/batch',
      tags: ['Purchases'],
      summary: 'Processes a batch of Purchases.',
    })
    .input(z.array(BatchItemPurchaseDtoSchema))
    .output(z.object({})),
  getV1PurchasesId: oc
    .route({
      method: 'GET',
      path: '/v1/purchases/{id}',
      tags: ['Purchases'],
      summary: 'Returns information about a single Purchases.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(PurchaseDtoSchema),
  putV1PurchasesId: oc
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
    .output(z.object({})),
  deleteV1PurchasesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/purchases/{id}',
      tags: ['Purchases'],
      summary: 'Removes an existing Purchase.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1QuotesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/quotes/batch',
      tags: ['Quote'],
      summary: 'Processes a batch of Quote.',
    })
    .input(z.array(BatchItemQuoteDtoSchema))
    .output(z.object({})),
  putV1QuotesCloseId: oc
    .route({
      method: 'PUT',
      path: '/v1/quotes/close/{id}',
      tags: ['Quote'],
      summary: 'Close a Quote.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.object({})),
  postV1QuotesCreateQuoteWithGeneratingReference: oc
    .route({
      method: 'POST',
      path: '/v1/quotes/createQuoteWithGeneratingReference',
      tags: ['Quote'],
      summary: 'Creates a new Quote with auto generating reference.',
    })
    .input(QuoteDtoSchema)
    .output(z.object({})),
  postV1QuotesGenerateSaleInvoice: oc
    .route({
      method: 'POST',
      path: '/v1/quotes/generateSaleInvoice',
      tags: ['Quote'],
      summary:
        'Generate a sale invoice from a Quote.\r\nWhen sale invoice is empty, new sale invoice will be generated from Quote.',
    })
    .input(QuoteGeneratingInvoiceDtoSchema)
    .output(z.object({})),
  putV1QuotesReopenId: oc
    .route({
      method: 'PUT',
      path: '/v1/quotes/reopen/{id}',
      tags: ['Quote'],
      summary: 'Reopen a Quote.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.object({})),
  getV1QuotesId: oc
    .route({
      method: 'GET',
      path: '/v1/quotes/{id}',
      tags: ['Quote'],
      summary: 'Returns information about a single Quote.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(QuoteDtoSchema),
  putV1QuotesId: oc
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
    .output(z.object({})),
  deleteV1QuotesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/quotes/{id}',
      tags: ['Quote'],
      summary: 'Removes an existing Quote.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1SalesCreditNotesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/salesCreditNotes/batch',
      tags: ['SalesCreditNotes'],
      summary: 'Processes a batch of Sales Credit Notes.',
    })
    .input(z.array(BatchItemSalesInvoiceCreditNoteDtoSchema))
    .output(z.object({})),
  getV1SalesCreditNotesId: oc
    .route({
      method: 'GET',
      path: '/v1/salesCreditNotes/{id}',
      tags: ['SalesCreditNotes'],
      summary: 'Returns information about a single Sales Credit Note.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(SalesInvoiceCreditNoteDtoSchema),
  putV1SalesCreditNotesId: oc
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
    .output(z.object({})),
  deleteV1SalesCreditNotesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/salesCreditNotes/{id}',
      tags: ['SalesCreditNotes'],
      summary: 'Removes an existing Sales Credit Note.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1SalesEntriesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/salesEntries/batch',
      tags: ['SalesEntries'],
      summary: 'Processes a batch of Sales Entries.',
    })
    .input(z.array(BatchItemSalesEntryDtoSchema))
    .output(z.object({})),
  getV1SalesEntriesId: oc
    .route({
      method: 'GET',
      path: '/v1/salesEntries/{id}',
      tags: ['SalesEntries'],
      summary: 'Returns information about a single Sales Entry.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(SalesEntryDtoSchema),
  putV1SalesEntriesId: oc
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
    .output(z.object({})),
  deleteV1SalesEntriesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/salesEntries/{id}',
      tags: ['SalesEntries'],
      summary: 'Removes an existing Sales Entry.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1SalesInvoicesBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/salesInvoices/batch',
      tags: ['SalesInvoices'],
      summary: 'Processes a batch of Sales Invoices.',
    })
    .input(z.array(BatchItemSalesInvoiceCreditNoteDtoSchema))
    .output(z.object({})),
  postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReference: oc
    .route({
      method: 'POST',
      path: '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
      tags: ['SalesInvoices'],
      summary: 'Creates a new Sale Invoice with auto generating reference.',
    })
    .input(SalesInvoiceCreditNoteDtoSchema)
    .output(z.object({})),
  getV1SalesInvoicesId: oc
    .route({
      method: 'GET',
      path: '/v1/salesInvoices/{id}',
      tags: ['SalesInvoices'],
      summary: 'Returns information about a single Sales Invoice.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(SalesInvoiceCreditNoteDtoSchema),
  putV1SalesInvoicesId: oc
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
    .output(z.object({})),
  deleteV1SalesInvoicesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/salesInvoices/{id}',
      tags: ['SalesInvoices'],
      summary: 'Removes an existing Sales Invoice.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1SalesRepsBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/salesReps/batch',
      tags: ['SalesRep'],
      summary: 'Processes a batch of Sale Rep.',
    })
    .input(z.array(BatchItemSaleRepsDtoSchema))
    .output(z.object({})),
  getV1SalesRepsId: oc
    .route({
      method: 'GET',
      path: '/v1/salesReps/{id}',
      tags: ['SalesRep'],
      summary: 'Returns information about a single SaleRep.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(SaleRepsDtoSchema),
  putV1SalesRepsId: oc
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
    .output(z.object({})),
  deleteV1SalesRepsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/salesReps/{id}',
      tags: ['SalesRep'],
      summary: 'Removes an existing Sale Rep.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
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
    .output(z.object({})),
  putV1SuppliersBatch: oc
    .route({
      method: 'PUT',
      path: '/v1/suppliers/batch',
      tags: ['Suppliers'],
      summary: 'Processes a batch of Suppliers.',
    })
    .input(z.array(BatchItemSupplierDtoSchema))
    .output(z.object({})),
  getV1SuppliersId: oc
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
    .output(SupplierDtoSchema),
  putV1SuppliersId: oc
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
    .output(z.object({})),
  deleteV1SuppliersId: oc
    .route({
      method: 'DELETE',
      path: '/v1/suppliers/{id}',
      tags: ['Suppliers'],
      summary: 'Removes an existing Supplier.',
    })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), timestamp: z.string() }))
    .output(z.object({})),
  getV1SuppliersItemIdAccountTrans: oc
    .route({
      method: 'GET',
      path: '/v1/suppliers/{itemId}/accountTrans',
      tags: ['Suppliers'],
      summary: "Returns a list of Supplier's account transactions.",
    })
    .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.array(AccountTranDtoSchema)),
  getV1SuppliersItemIdOpeningBalance: oc
    .route({
      method: 'GET',
      path: '/v1/suppliers/{itemId}/openingBalance',
      tags: ['Suppliers'],
      summary:
        "Returns a Supplier's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
    })
    .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
    .output(OwnerOpeningBalanceInPeriodsDtoSchema),
  getV1SuppliersItemIdOpeningBalanceList: oc
    .route({
      method: 'GET',
      path: '/v1/suppliers/{itemId}/openingBalanceList',
      tags: ['Suppliers'],
      summary: "Returns a list of Supplier's opening balance transactions.",
    })
    .input(z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.array(OwnerOpeningBalanceDtoSchema)),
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
    .input(z.array(VatRatesByVatCategoryDtoSchema))
    .output(z.object({})),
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
