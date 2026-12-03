import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Accounts: t.procedure.output(PageResultAccountDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AnalysisCategories: t.procedure.output(PageResultAnalysisCategoryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BankAccounts: t.procedure.output(PageResultBankAccountQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BankAccounts: t.procedure
    .input(BankAccountDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BankAccountsBatch: t.procedure
    .input(z.array(BatchItemBankAccountDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BankAccountsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(BankAccountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BankAccountsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BankAccountsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BookTranTypes: t.procedure.output(PageResultBookTranTypeDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CashPayments: t.procedure.output(PageResultCashPaymentQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CashPayments: t.procedure
    .input(CashPaymentDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CashPaymentsBatch: t.procedure
    .input(z.array(BatchItemCashPaymentDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CashPaymentsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CashPaymentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CashPaymentsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CashPaymentsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CashReceipts: t.procedure.output(PageResultCashReceiptQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CashReceipts: t.procedure
    .input(CashReceiptDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CashReceiptsBatch: t.procedure
    .input(z.array(BatchItemCashReceiptDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CashReceiptsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CashReceiptDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CashReceiptsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CashReceiptsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoryTypes: t.procedure.output(PageResultCategoryTypeDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CompanySettings: t.procedure.output(PageResultCompanySettingDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CompanySetupConfig: t.procedure.output(CompanySetupConfigViewModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CompanySetupConfigGetCompanyOptions: t.procedure.output(CompanyOptionDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CompanySetupConfigGetFinancialYear: t.procedure.output(FinancialYearDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Customers: t.procedure.output(PageResultCustomerQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Customers: t.procedure
    .input(CustomerDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersBatch: t.procedure
    .input(z.array(BatchItemCustomerDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        needBalance: z.boolean().exactOptional(),
      }),
    )
    .output(CustomerDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersItemIdAccountTrans: t.procedure
    .input(
      z.object({
        itemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(AccountTranDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersItemIdOpeningBalance: t.procedure
    .input(
      z.object({
        itemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OwnerOpeningBalanceInPeriodsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersItemIdOpeningBalanceList: t.procedure
    .input(
      z.object({
        itemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(OwnerOpeningBalanceDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersItemIdQuotes: t.procedure
    .input(
      z.object({
        itemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(QuoteDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailSendEmailStatement: t.procedure
    .input(EmailStatementDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailSendQuote: t.procedure
    .input(EmailQuoteDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailSendSalesInvoice: t.procedure
    .input(SalesInvoiceEmailInfoDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OwnerTypeGroups: t.procedure.output(PageResultOwnerTypeGroupDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OwnerTypes: t.procedure.output(PageResultOwnerTypeDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Payments: t.procedure.output(PageResultPaymentQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Payments: t.procedure
    .input(PaymentDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsBatch: t.procedure
    .input(z.array(BatchItemPaymentDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PaymentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductTypes: t.procedure.output(PageResultOwnerTypeDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Products: t.procedure.output(PageResultProductDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Products: t.procedure
    .input(ProductDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsBatch: t.procedure
    .input(z.array(BatchItemProductDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProductDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Purchases: t.procedure.output(PageResultPurchaseQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Purchases: t.procedure
    .input(PurchaseDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PurchasesBatch: t.procedure
    .input(z.array(BatchItemPurchaseDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PurchasesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PurchaseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PurchasesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PurchasesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Quotes: t.procedure.output(PageResultQuoteDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Quotes: t.procedure
    .input(QuoteDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1QuotesBatch: t.procedure
    .input(z.array(BatchItemQuoteDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1QuotesCloseId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesCreateQuoteWithGeneratingReference: t.procedure
    .input(QuoteDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesGenerateSaleInvoice: t.procedure
    .input(QuoteGeneratingInvoiceDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1QuotesReopenId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuotesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(QuoteDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1QuotesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1QuotesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Sales: t.procedure.output(PageResultSalesQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SalesCreditNotes: t.procedure.output(PageResultSalesCreditNoteQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SalesCreditNotes: t.procedure
    .input(SalesInvoiceCreditNoteDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesCreditNotesBatch: t.procedure
    .input(z.array(BatchItemSalesInvoiceCreditNoteDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesCreditNotesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SalesInvoiceCreditNoteDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesCreditNotesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SalesCreditNotesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesEntries: t.procedure.output(PageResultSalesEntryQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SalesEntries: t.procedure
    .input(SalesEntryDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesEntriesBatch: t.procedure
    .input(z.array(BatchItemSalesEntryDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesEntriesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SalesEntryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesEntriesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SalesEntriesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesInvoices: t.procedure.output(PageResultSalesInvoiceQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SalesInvoices: t.procedure
    .input(SalesInvoiceCreditNoteDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesInvoicesBatch: t.procedure
    .input(z.array(BatchItemSalesInvoiceCreditNoteDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReference: t.procedure
    .input(SalesInvoiceCreditNoteDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesInvoicesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SalesInvoiceCreditNoteDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesInvoicesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SalesInvoicesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesReps: t.procedure.output(PageResultSaleRepsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SalesReps: t.procedure
    .input(SaleRepsDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesRepsBatch: t.procedure
    .input(z.array(BatchItemSaleRepsDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRepsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SaleRepsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesRepsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SalesRepsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Suppliers: t.procedure.output(PageResultSupplierQueryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Suppliers: t.procedure
    .input(SupplierDtoSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SuppliersBatch: t.procedure
    .input(z.array(BatchItemSupplierDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SuppliersId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        needBalance: z.boolean().exactOptional(),
      }),
    )
    .output(SupplierDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SuppliersId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SuppliersId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        timestamp: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SuppliersItemIdAccountTrans: t.procedure
    .input(
      z.object({
        itemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(AccountTranDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SuppliersItemIdOpeningBalance: t.procedure
    .input(
      z.object({
        itemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OwnerOpeningBalanceInPeriodsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SuppliersItemIdOpeningBalanceList: t.procedure
    .input(
      z.object({
        itemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(OwnerOpeningBalanceDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserDefinedFields: t.procedure.output(PageResultUserDefinedFieldDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VatAnalysisTypes: t.procedure.output(PageResultVatAnalysisTypeDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VatCategories: t.procedure.output(PageResultVatCategoryDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1VatCategoriesVatRates: t.procedure
    .input(z.array(VatRatesByVatCategoryDtoSchema))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VatRates: t.procedure.output(PageResultVatRateDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VatTypes: t.procedure.output(PageResultVatTypeDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
