import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActiveSchema,
  AddressSchema,
  BalanceSheetFilterSchema,
  BankAccountSchema,
  BillLineItemSchema,
  BillsSortSchema,
  CompanyNameSchema,
  CreateBillResponseSchema,
  CreateCreditNoteResponseSchema,
  CreateCustomerResponseSchema,
  CreateInvoiceItemResponseSchema,
  CreateInvoiceResponseSchema,
  CreateJournalEntryResponseSchema,
  CreateLedgerAccountResponseSchema,
  CreatePaymentResponseSchema,
  CreateSupplierResponseSchema,
  CreateTaxRateResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  CurrencyRateSchema,
  CurrencySchema,
  CustomersFilterSchema,
  DeleteBillResponseSchema,
  DeleteCreditNoteResponseSchema,
  DeleteCustomerResponseSchema,
  DeleteInvoiceResponseSchema,
  DeleteJournalEntryResponseSchema,
  DeleteLedgerAccountResponseSchema,
  DeletePaymentResponseSchema,
  DeleteSupplierResponseSchema,
  DeleteTaxRateResponseSchema,
  DownstreamIdSchema,
  EmailSchema,
  FirstNameSchema,
  GetBalanceSheetResponseSchema,
  GetBillResponseSchema,
  GetBillsResponseSchema,
  GetCompanyInfoResponseSchema,
  GetCreditNoteResponseSchema,
  GetCreditNotesResponseSchema,
  GetCustomerResponseSchema,
  GetCustomersResponseSchema,
  GetInvoiceItemResponseSchema,
  GetInvoiceItemsResponseSchema,
  GetInvoiceResponseSchema,
  GetInvoicesResponseSchema,
  GetJournalEntriesResponseSchema,
  GetJournalEntryResponseSchema,
  GetLedgerAccountResponseSchema,
  GetLedgerAccountsResponseSchema,
  GetPaymentResponseSchema,
  GetPaymentsResponseSchema,
  GetProfitAndLossResponseSchema,
  GetSupplierResponseSchema,
  GetSuppliersResponseSchema,
  GetTaxRateResponseSchema,
  GetTaxRatesResponseSchema,
  IdSchema,
  InvoiceItemsFilterSchema,
  InvoiceLineItemSchema,
  InvoicesSortSchema,
  JournalEntryLineItemSchema,
  LastNameSchema,
  LinkedCustomerSchema,
  LinkedLedgerAccountSchema,
  LinkedParentCustomerSchema,
  LinkedSupplierSchema,
  LinkedTaxRateSchema,
  MiddleNameSchema,
  PassThroughQuerySchema,
  PhoneNumberSchema,
  ProfitAndLossFilterSchema,
  QuantitySchema,
  RowVersionSchema,
  SuffixSchema,
  SuppliersFilterSchema,
  TaxInclusiveSchema,
  TaxNumberSchema,
  TaxRatesFilterSchema,
  TitleSchema,
  UnitOfMeasureSchema,
  UnitPriceSchema,
  UpdateBillResponseSchema,
  UpdateCreditNoteResponseSchema,
  UpdateCustomerResponseSchema,
  UpdateInvoiceItemsResponseSchema,
  UpdateInvoiceResponseSchema,
  UpdateJournalEntryResponseSchema,
  UpdateLedgerAccountResponseSchema,
  UpdatePaymentResponseSchema,
  UpdateSupplierResponseSchema,
  UpdateTaxRateResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
  WebsiteSchema,
} from '../components'

const t = initTRPC.create()

export const accountingRouter = t.router({
  getAccountingBalanceSheet: t.procedure
    .input(
      z.object({
        pass_through: PassThroughQuerySchema.exactOptional(),
        filter: BalanceSheetFilterSchema.exactOptional(),
        raw: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetBalanceSheetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingBills: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        sort: BillsSortSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetBillsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingBills: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        balance: z
          .number()
          .nullable()
          .meta({ description: 'Balance of bill due.', examples: [27500] })
          .exactOptional(),
        bill_date: z.iso
          .date()
          .meta({ description: 'Date bill was issued - YYYY-MM-DD.', examples: ['2020-09-30'] })
          .exactOptional(),
        bill_number: z
          .string()
          .nullable()
          .meta({ examples: ['10001'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        deposit: z
          .number()
          .nullable()
          .meta({ description: 'Amount of deposit made to this bill.', examples: [0] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        due_date: z.iso
          .date()
          .meta({
            description:
              'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
            examples: ['2020-10-30'],
          })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        ledger_account: LinkedLedgerAccountSchema.exactOptional(),
        line_items: z.array(BillLineItemSchema).exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({ examples: ['Some notes about this bill.'] })
          .exactOptional(),
        paid_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
            examples: ['2020-10-30'],
          })
          .exactOptional(),
        po_number: z
          .string()
          .nullable()
          .meta({
            description:
              'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
            examples: ['90000117'],
          })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({ description: 'Optional bill reference.', examples: ['123456'] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum([
            'draft',
            'submitted',
            'authorised',
            'partially_paid',
            'paid',
            'void',
            'credit',
            'deleted',
          ])
          .nullable()
          .meta({ description: 'Invoice status', examples: ['draft'] })
          .exactOptional(),
        sub_total: z
          .number()
          .nullable()
          .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
          .exactOptional(),
        supplier: LinkedSupplierSchema.exactOptional(),
        tax_code: z
          .string()
          .nullable()
          .meta({
            description:
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            examples: ['1234'],
          })
          .exactOptional(),
        tax_inclusive: TaxInclusiveSchema.exactOptional(),
        terms: z
          .string()
          .nullable()
          .meta({ description: 'Terms of payment.', examples: ['Net 30 days'] })
          .exactOptional(),
        total: z
          .number()
          .nullable()
          .meta({ description: 'Total amount of bill, including tax.', examples: [27500] })
          .exactOptional(),
        total_tax: z
          .number()
          .nullable()
          .meta({ description: 'Total tax amount applied to this bill.', examples: [2500] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateBillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingBillsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetBillResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingBillsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteBillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingBillsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        balance: z
          .number()
          .nullable()
          .meta({ description: 'Balance of bill due.', examples: [27500] })
          .exactOptional(),
        bill_date: z.iso
          .date()
          .meta({ description: 'Date bill was issued - YYYY-MM-DD.', examples: ['2020-09-30'] })
          .exactOptional(),
        bill_number: z
          .string()
          .nullable()
          .meta({ examples: ['10001'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        deposit: z
          .number()
          .nullable()
          .meta({ description: 'Amount of deposit made to this bill.', examples: [0] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        due_date: z.iso
          .date()
          .meta({
            description:
              'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
            examples: ['2020-10-30'],
          })
          .exactOptional(),
        ledger_account: LinkedLedgerAccountSchema.exactOptional(),
        line_items: z.array(BillLineItemSchema).exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({ examples: ['Some notes about this bill.'] })
          .exactOptional(),
        paid_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
            examples: ['2020-10-30'],
          })
          .exactOptional(),
        po_number: z
          .string()
          .nullable()
          .meta({
            description:
              'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
            examples: ['90000117'],
          })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({ description: 'Optional bill reference.', examples: ['123456'] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum([
            'draft',
            'submitted',
            'authorised',
            'partially_paid',
            'paid',
            'void',
            'credit',
            'deleted',
          ])
          .nullable()
          .meta({ description: 'Invoice status', examples: ['draft'] })
          .exactOptional(),
        sub_total: z
          .number()
          .nullable()
          .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
          .exactOptional(),
        supplier: LinkedSupplierSchema.exactOptional(),
        tax_code: z
          .string()
          .nullable()
          .meta({
            description:
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            examples: ['1234'],
          })
          .exactOptional(),
        tax_inclusive: TaxInclusiveSchema.exactOptional(),
        terms: z
          .string()
          .nullable()
          .meta({ description: 'Terms of payment.', examples: ['Net 30 days'] })
          .exactOptional(),
        total: z
          .number()
          .nullable()
          .meta({ description: 'Total amount of bill, including tax.', examples: [27500] })
          .exactOptional(),
        total_tax: z
          .number()
          .nullable()
          .meta({ description: 'Total tax amount applied to this bill.', examples: [2500] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateBillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCompanyInfo: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCompanyInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCreditNotes: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCreditNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCreditNotes: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        account: LinkedLedgerAccountSchema.exactOptional(),
        allocations: z
          .array(
            z.object({
              amount: z
                .number()
                .nullable()
                .meta({
                  description:
                    'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                  examples: [49.99],
                })
                .exactOptional(),
              code: z
                .string()
                .meta({ examples: ['N091'], readOnly: true })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Unique identifier of entity this payment should be attributed to.',
                  examples: ['123456'],
                })
                .exactOptional(),
              type: z
                .enum(['invoice', 'order', 'expense', 'credit_memo', 'over_payment', 'pre_payment'])
                .meta({ description: 'Type of entity this payment should be attributed to.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        balance: z
          .number()
          .nullable()
          .meta({
            description: 'The balance reflecting any payments made against the transaction.',
            examples: [27500],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        customer: LinkedCustomerSchema.exactOptional(),
        date_issued: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD',
            examples: ['2021-05-01T12:00:00.000Z'],
          })
          .exactOptional(),
        date_paid: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD',
            examples: ['2021-05-01T12:00:00.000Z'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier representing the entity',
            examples: ['123456'],
            readOnly: true,
          }),
        line_items: z.array(InvoiceLineItemSchema).exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description: 'Optional note to be associated with the credit note.',
            examples: ['Some notes about this credit note'],
          })
          .exactOptional(),
        number: z
          .string()
          .nullable()
          .meta({ description: 'Credit note number.', examples: ['OIT00546'] })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({
            description: 'Optional reference message ie: Debit remittance detail.',
            examples: ['123456'],
          })
          .exactOptional(),
        remaining_credit: z
          .number()
          .nullable()
          .meta({
            description:
              'Indicates the total credit amount still available to apply towards the payment.',
            examples: [27500],
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['draft', 'authorised', 'paid', 'voided', 'deleted'])
          .meta({ description: 'Status of credit notes', examples: ['authorised'] })
          .exactOptional(),
        sub_total: z
          .number()
          .nullable()
          .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
          .exactOptional(),
        tax_code: z
          .string()
          .nullable()
          .meta({
            description:
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            examples: ['1234'],
          })
          .exactOptional(),
        tax_inclusive: TaxInclusiveSchema.exactOptional(),
        terms: z
          .string()
          .nullable()
          .meta({
            description: 'Optional terms to be associated with the credit note.',
            examples: ['Some terms about this credit note'],
          })
          .exactOptional(),
        total_amount: z.number().meta({ description: 'Amount of transaction', examples: [49.99] }),
        total_tax: z
          .number()
          .nullable()
          .meta({ description: 'Total tax amount applied to this invoice.', examples: [2500] })
          .exactOptional(),
        type: z
          .enum(['accounts_receivable_credit', 'accounts_payable_credit'])
          .meta({ description: 'Type of payment', examples: ['accounts_receivable_credit'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateCreditNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCreditNotesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCreditNoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCreditNotesId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteCreditNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCreditNotesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        account: LinkedLedgerAccountSchema.exactOptional(),
        allocations: z
          .array(
            z.object({
              amount: z
                .number()
                .nullable()
                .meta({
                  description:
                    'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                  examples: [49.99],
                })
                .exactOptional(),
              code: z
                .string()
                .meta({ examples: ['N091'], readOnly: true })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Unique identifier of entity this payment should be attributed to.',
                  examples: ['123456'],
                })
                .exactOptional(),
              type: z
                .enum(['invoice', 'order', 'expense', 'credit_memo', 'over_payment', 'pre_payment'])
                .meta({ description: 'Type of entity this payment should be attributed to.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        balance: z
          .number()
          .nullable()
          .meta({
            description: 'The balance reflecting any payments made against the transaction.',
            examples: [27500],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        customer: LinkedCustomerSchema.exactOptional(),
        date_issued: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD',
            examples: ['2021-05-01T12:00:00.000Z'],
          })
          .exactOptional(),
        date_paid: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD',
            examples: ['2021-05-01T12:00:00.000Z'],
          })
          .exactOptional(),
        line_items: z.array(InvoiceLineItemSchema).exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description: 'Optional note to be associated with the credit note.',
            examples: ['Some notes about this credit note'],
          })
          .exactOptional(),
        number: z
          .string()
          .nullable()
          .meta({ description: 'Credit note number.', examples: ['OIT00546'] })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({
            description: 'Optional reference message ie: Debit remittance detail.',
            examples: ['123456'],
          })
          .exactOptional(),
        remaining_credit: z
          .number()
          .nullable()
          .meta({
            description:
              'Indicates the total credit amount still available to apply towards the payment.',
            examples: [27500],
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['draft', 'authorised', 'paid', 'voided', 'deleted'])
          .meta({ description: 'Status of credit notes', examples: ['authorised'] })
          .exactOptional(),
        sub_total: z
          .number()
          .nullable()
          .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
          .exactOptional(),
        tax_code: z
          .string()
          .nullable()
          .meta({
            description:
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            examples: ['1234'],
          })
          .exactOptional(),
        tax_inclusive: TaxInclusiveSchema.exactOptional(),
        terms: z
          .string()
          .nullable()
          .meta({
            description: 'Optional terms to be associated with the credit note.',
            examples: ['Some terms about this credit note'],
          })
          .exactOptional(),
        total_amount: z.number().meta({ description: 'Amount of transaction', examples: [49.99] }),
        total_tax: z
          .number()
          .nullable()
          .meta({ description: 'Total tax amount applied to this invoice.', examples: [2500] })
          .exactOptional(),
        type: z
          .enum(['accounts_receivable_credit', 'accounts_payable_credit'])
          .meta({ description: 'Type of payment', examples: ['accounts_receivable_credit'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateCreditNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCustomers: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: CustomersFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCustomersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCustomers: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        account: LinkedLedgerAccountSchema.exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        bank_accounts: z.array(BankAccountSchema).exactOptional(),
        company_name: CompanyNameSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        display_id: z
          .string()
          .nullable()
          .meta({ description: 'Display ID', examples: ['EMP00101'] })
          .exactOptional(),
        display_name: z
          .string()
          .nullable()
          .meta({ description: 'Display name', examples: ['Windsurf Shop'] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        id: IdSchema,
        individual: z
          .boolean()
          .nullable()
          .meta({ description: 'Is this an individual or business customer', examples: [true] })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        middle_name: MiddleNameSchema.exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({
            description: 'Some notes about this customer',
            examples: ['Some notes about this customer'],
          })
          .exactOptional(),
        parent: LinkedParentCustomerSchema.exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        project: z
          .boolean()
          .nullable()
          .meta({ description: 'If true, indicates this is a Project.', examples: [false] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'])
          .nullable()
          .meta({ description: 'Customer status', examples: ['active'] })
          .exactOptional(),
        suffix: SuffixSchema.exactOptional(),
        tax_number: TaxNumberSchema.exactOptional(),
        tax_rate: LinkedTaxRateSchema.exactOptional(),
        title: TitleSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
      }),
    )
    .output(CreateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCustomersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCustomersId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCustomersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        account: LinkedLedgerAccountSchema.exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        bank_accounts: z.array(BankAccountSchema).exactOptional(),
        company_name: CompanyNameSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        display_id: z
          .string()
          .nullable()
          .meta({ description: 'Display ID', examples: ['EMP00101'] })
          .exactOptional(),
        display_name: z
          .string()
          .nullable()
          .meta({ description: 'Display name', examples: ['Windsurf Shop'] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        individual: z
          .boolean()
          .nullable()
          .meta({ description: 'Is this an individual or business customer', examples: [true] })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        middle_name: MiddleNameSchema.exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({
            description: 'Some notes about this customer',
            examples: ['Some notes about this customer'],
          })
          .exactOptional(),
        parent: LinkedParentCustomerSchema.exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        project: z
          .boolean()
          .nullable()
          .meta({ description: 'If true, indicates this is a Project.', examples: [false] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'])
          .nullable()
          .meta({ description: 'Customer status', examples: ['active'] })
          .exactOptional(),
        suffix: SuffixSchema.exactOptional(),
        tax_number: TaxNumberSchema.exactOptional(),
        tax_rate: LinkedTaxRateSchema.exactOptional(),
        title: TitleSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
      }),
    )
    .output(UpdateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoiceItems: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: InvoiceItemsFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetInvoiceItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingInvoiceItems: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        active: ActiveSchema.exactOptional(),
        asset_account: LinkedLedgerAccountSchema.exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ description: 'User defined item code', examples: ['120-C'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'A short description of the item',
            examples: [
              'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
            ],
          })
          .exactOptional(),
        expense_account: LinkedLedgerAccountSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID of the item.', examples: ['123456'], readOnly: true })
          .exactOptional(),
        income_account: LinkedLedgerAccountSchema.exactOptional(),
        inventory_date: z.iso
          .date()
          .nullable()
          .meta({
            description: 'The date of opening balance if inventory item is tracked - YYYY-MM-DD.',
            examples: ['2020-10-30'],
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'Item name', examples: ['Model Y'] })
          .exactOptional(),
        purchase_details: z
          .object({
            tax_inclusive: TaxInclusiveSchema.exactOptional(),
            tax_rate: LinkedTaxRateSchema.exactOptional(),
            unit_of_measure: UnitOfMeasureSchema.exactOptional(),
            unit_price: UnitPriceSchema.exactOptional(),
          })
          .exactOptional(),
        purchased: z
          .boolean()
          .nullable()
          .meta({ description: 'Item is available for purchase transactions', examples: [true] })
          .exactOptional(),
        quantity: QuantitySchema.exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        sales_details: z
          .object({
            tax_inclusive: TaxInclusiveSchema.exactOptional(),
            tax_rate: LinkedTaxRateSchema.exactOptional(),
            unit_of_measure: UnitOfMeasureSchema.exactOptional(),
            unit_price: UnitPriceSchema.exactOptional(),
          })
          .exactOptional(),
        sold: z
          .boolean()
          .nullable()
          .meta({ description: 'Item will be available on sales transactions', examples: [true] })
          .exactOptional(),
        taxable: z
          .boolean()
          .nullable()
          .meta({
            description: 'If true, transactions for this item are taxable',
            examples: [true],
          })
          .exactOptional(),
        tracked: z
          .boolean()
          .nullable()
          .meta({ description: 'Item is inventoried', examples: [true] })
          .exactOptional(),
        type: z
          .enum(['inventory', 'service', 'other'])
          .nullable()
          .meta({ description: 'Item type', examples: ['inventory'] })
          .exactOptional(),
        unit_price: UnitPriceSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateInvoiceItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoiceItemsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetInvoiceItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingInvoiceItemsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteTaxRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingInvoiceItemsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        active: ActiveSchema.exactOptional(),
        asset_account: LinkedLedgerAccountSchema.exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ description: 'User defined item code', examples: ['120-C'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'A short description of the item',
            examples: [
              'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
            ],
          })
          .exactOptional(),
        expense_account: LinkedLedgerAccountSchema.exactOptional(),
        income_account: LinkedLedgerAccountSchema.exactOptional(),
        inventory_date: z.iso
          .date()
          .nullable()
          .meta({
            description: 'The date of opening balance if inventory item is tracked - YYYY-MM-DD.',
            examples: ['2020-10-30'],
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'Item name', examples: ['Model Y'] })
          .exactOptional(),
        purchase_details: z
          .object({
            tax_inclusive: TaxInclusiveSchema.exactOptional(),
            tax_rate: LinkedTaxRateSchema.exactOptional(),
            unit_of_measure: UnitOfMeasureSchema.exactOptional(),
            unit_price: UnitPriceSchema.exactOptional(),
          })
          .exactOptional(),
        purchased: z
          .boolean()
          .nullable()
          .meta({ description: 'Item is available for purchase transactions', examples: [true] })
          .exactOptional(),
        quantity: QuantitySchema.exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        sales_details: z
          .object({
            tax_inclusive: TaxInclusiveSchema.exactOptional(),
            tax_rate: LinkedTaxRateSchema.exactOptional(),
            unit_of_measure: UnitOfMeasureSchema.exactOptional(),
            unit_price: UnitPriceSchema.exactOptional(),
          })
          .exactOptional(),
        sold: z
          .boolean()
          .nullable()
          .meta({ description: 'Item will be available on sales transactions', examples: [true] })
          .exactOptional(),
        taxable: z
          .boolean()
          .nullable()
          .meta({
            description: 'If true, transactions for this item are taxable',
            examples: [true],
          })
          .exactOptional(),
        tracked: z
          .boolean()
          .nullable()
          .meta({ description: 'Item is inventoried', examples: [true] })
          .exactOptional(),
        type: z
          .enum(['inventory', 'service', 'other'])
          .nullable()
          .meta({ description: 'Item type', examples: ['inventory'] })
          .exactOptional(),
        unit_price: UnitPriceSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateInvoiceItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoices: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        sort: InvoicesSortSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingInvoices: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        balance: z
          .number()
          .nullable()
          .meta({ description: 'Balance of invoice due.', examples: [27500] })
          .exactOptional(),
        billing_address: AddressSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        customer: LinkedCustomerSchema.exactOptional(),
        customer_memo: z
          .string()
          .nullable()
          .meta({
            description: 'Customer memo',
            examples: ['Thank you for your business and have a great day!'],
          })
          .exactOptional(),
        deposit: z
          .number()
          .nullable()
          .meta({ description: 'Amount of deposit made to this invoice.', examples: [0] })
          .exactOptional(),
        discount_amount: z
          .number()
          .nullable()
          .meta({ description: 'Discount amount applied to this invoice.', examples: [25] })
          .exactOptional(),
        discount_percentage: z
          .number()
          .nullable()
          .meta({ description: 'Discount percentage applied to this invoice.', examples: [5.5] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        due_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
            examples: ['2020-09-30'],
          })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        invoice_date: z.iso
          .date()
          .nullable()
          .meta({ description: 'Date invoice was issued - YYYY-MM-DD.', examples: ['2020-09-30'] })
          .exactOptional(),
        invoice_sent: z
          .boolean()
          .meta({ description: 'Invoice sent to contact/customer.', examples: [true] })
          .exactOptional(),
        line_items: z.array(InvoiceLineItemSchema).exactOptional(),
        number: z
          .string()
          .nullable()
          .meta({ description: 'Invoice number.', examples: ['OIT00546'] })
          .exactOptional(),
        po_number: z
          .string()
          .nullable()
          .meta({
            description:
              'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
            examples: ['90000117'],
          })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({ description: 'Optional invoice reference.', examples: ['123456'] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        shipping_address: AddressSchema.exactOptional(),
        source_document_url: z
          .string()
          .nullable()
          .meta({
            description:
              "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
            examples: ['https://www.invoicesolution.com/invoice/123456'],
          })
          .exactOptional(),
        status: z
          .enum([
            'draft',
            'submitted',
            'authorised',
            'partially_paid',
            'paid',
            'void',
            'credit',
            'deleted',
          ])
          .nullable()
          .meta({ description: 'Invoice status', examples: ['draft'] })
          .exactOptional(),
        sub_total: z
          .number()
          .nullable()
          .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
          .exactOptional(),
        tax_code: z
          .string()
          .nullable()
          .meta({
            description:
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            examples: ['1234'],
          })
          .exactOptional(),
        tax_inclusive: TaxInclusiveSchema.exactOptional(),
        template_id: z
          .string()
          .nullable()
          .meta({ description: 'Optional invoice template', examples: ['123456'] })
          .exactOptional(),
        terms: z
          .string()
          .nullable()
          .meta({ description: 'Terms of payment.', examples: ['Net 30 days'] })
          .exactOptional(),
        total: z
          .number()
          .nullable()
          .meta({ description: 'Total amount of invoice, including tax.', examples: [27500] })
          .exactOptional(),
        total_tax: z
          .number()
          .nullable()
          .meta({ description: 'Total tax amount applied to this invoice.', examples: [2500] })
          .exactOptional(),
        type: z
          .enum(['standard', 'credit', 'service', 'product', 'supplier', 'other'])
          .nullable()
          .meta({ description: 'Invoice type', examples: ['service'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetInvoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingInvoicesId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingInvoicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        balance: z
          .number()
          .nullable()
          .meta({ description: 'Balance of invoice due.', examples: [27500] })
          .exactOptional(),
        billing_address: AddressSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        customer: LinkedCustomerSchema.exactOptional(),
        customer_memo: z
          .string()
          .nullable()
          .meta({
            description: 'Customer memo',
            examples: ['Thank you for your business and have a great day!'],
          })
          .exactOptional(),
        deposit: z
          .number()
          .nullable()
          .meta({ description: 'Amount of deposit made to this invoice.', examples: [0] })
          .exactOptional(),
        discount_amount: z
          .number()
          .nullable()
          .meta({ description: 'Discount amount applied to this invoice.', examples: [25] })
          .exactOptional(),
        discount_percentage: z
          .number()
          .nullable()
          .meta({ description: 'Discount percentage applied to this invoice.', examples: [5.5] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        due_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
            examples: ['2020-09-30'],
          })
          .exactOptional(),
        invoice_date: z.iso
          .date()
          .nullable()
          .meta({ description: 'Date invoice was issued - YYYY-MM-DD.', examples: ['2020-09-30'] })
          .exactOptional(),
        invoice_sent: z
          .boolean()
          .meta({ description: 'Invoice sent to contact/customer.', examples: [true] })
          .exactOptional(),
        line_items: z.array(InvoiceLineItemSchema).exactOptional(),
        number: z
          .string()
          .nullable()
          .meta({ description: 'Invoice number.', examples: ['OIT00546'] })
          .exactOptional(),
        po_number: z
          .string()
          .nullable()
          .meta({
            description:
              'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
            examples: ['90000117'],
          })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({ description: 'Optional invoice reference.', examples: ['123456'] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        shipping_address: AddressSchema.exactOptional(),
        source_document_url: z
          .string()
          .nullable()
          .meta({
            description:
              "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
            examples: ['https://www.invoicesolution.com/invoice/123456'],
          })
          .exactOptional(),
        status: z
          .enum([
            'draft',
            'submitted',
            'authorised',
            'partially_paid',
            'paid',
            'void',
            'credit',
            'deleted',
          ])
          .nullable()
          .meta({ description: 'Invoice status', examples: ['draft'] })
          .exactOptional(),
        sub_total: z
          .number()
          .nullable()
          .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
          .exactOptional(),
        tax_code: z
          .string()
          .nullable()
          .meta({
            description:
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            examples: ['1234'],
          })
          .exactOptional(),
        tax_inclusive: TaxInclusiveSchema.exactOptional(),
        template_id: z
          .string()
          .nullable()
          .meta({ description: 'Optional invoice template', examples: ['123456'] })
          .exactOptional(),
        terms: z
          .string()
          .nullable()
          .meta({ description: 'Terms of payment.', examples: ['Net 30 days'] })
          .exactOptional(),
        total: z
          .number()
          .nullable()
          .meta({ description: 'Total amount of invoice, including tax.', examples: [27500] })
          .exactOptional(),
        total_tax: z
          .number()
          .nullable()
          .meta({ description: 'Total tax amount applied to this invoice.', examples: [2500] })
          .exactOptional(),
        type: z
          .enum(['standard', 'credit', 'service', 'product', 'supplier', 'other'])
          .nullable()
          .meta({ description: 'Invoice type', examples: ['service'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingJournalEntries: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetJournalEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingJournalEntries: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        id: IdSchema.exactOptional(),
        journal_symbol: z
          .string()
          .nullable()
          .meta({
            description: 'Journal symbol of the entry. For example IND for indirect costs',
            examples: ['IND'],
          })
          .exactOptional(),
        line_items: z
          .array(JournalEntryLineItemSchema)
          .min(2)
          .meta({ description: 'Requires a minimum of 2 line items that sum to 0' })
          .exactOptional(),
        memo: z
          .string()
          .nullable()
          .meta({
            description: 'Reference for the journal entry.',
            examples: ['Thank you for your business and have a great day!'],
          })
          .exactOptional(),
        posted_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
            examples: ['2020-09-30T07:43:32.000Z'],
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({
            description: 'Journal entry title',
            examples: ['Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry'],
          })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateJournalEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingJournalEntriesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetJournalEntryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingJournalEntriesId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteJournalEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingJournalEntriesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        journal_symbol: z
          .string()
          .nullable()
          .meta({
            description: 'Journal symbol of the entry. For example IND for indirect costs',
            examples: ['IND'],
          })
          .exactOptional(),
        line_items: z
          .array(JournalEntryLineItemSchema)
          .min(2)
          .meta({ description: 'Requires a minimum of 2 line items that sum to 0' })
          .exactOptional(),
        memo: z
          .string()
          .nullable()
          .meta({
            description: 'Reference for the journal entry.',
            examples: ['Thank you for your business and have a great day!'],
          })
          .exactOptional(),
        posted_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
            examples: ['2020-09-30T07:43:32.000Z'],
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({
            description: 'Journal entry title',
            examples: ['Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry'],
          })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateJournalEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingLedgerAccounts: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLedgerAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingLedgerAccounts: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the account is active or not.', examples: [true] })
          .exactOptional(),
        bank_account: BankAccountSchema.exactOptional(),
        categories: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['12345'], readOnly: true })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'The name of the category.',
                  examples: ['Finance Charges Expense'],
                  readOnly: true,
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The categories of the account.', readOnly: true })
          .exactOptional(),
        classification: z
          .enum([
            'asset',
            'equity',
            'expense',
            'liability',
            'revenue',
            'income',
            'other_income',
            'other_expense',
            'costs_of_sales',
          ])
          .nullable()
          .meta({ description: 'The classification of account.', examples: ['asset'] })
          .exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ description: 'The code assigned to the account.', examples: ['453'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        current_balance: z
          .number()
          .nullable()
          .meta({ description: 'The current balance of the account.', examples: [20000] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'The description of the account.',
            examples: ['Main checking account'],
          })
          .exactOptional(),
        display_id: z
          .string()
          .meta({
            description: 'The human readable display ID used when displaying the account',
            examples: ['1-12345'],
          })
          .exactOptional(),
        fully_qualified_name: z
          .string()
          .nullable()
          .meta({
            description: 'The fully qualified name of the account.',
            examples: ['Asset.Bank.Checking_Account'],
          })
          .exactOptional(),
        header: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the account is a header or not.', examples: [true] })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        last_reconciliation_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'Reconciliation Date means the last calendar day of each Reconciliation Period.',
            examples: ['2020-09-30'],
          })
          .exactOptional(),
        level: z
          .number()
          .nullable()
          .meta({ examples: [1] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the account.', examples: ['Bank account'] })
          .exactOptional(),
        nominal_code: z
          .string()
          .nullable()
          .meta({
            description: 'The nominal code of the ledger account.',
            examples: ['N091'],
            deprecated: true,
          })
          .exactOptional(),
        opening_balance: z
          .number()
          .nullable()
          .meta({ description: 'The opening balance of the account.', examples: [75000] })
          .exactOptional(),
        parent_account: z
          .object({
            display_id: z
              .string()
              .meta({
                description:
                  'The human readable display ID used when displaying the parent account',
                examples: ['1-1100'],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'The ID of the parent account.', examples: ['12345'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the parent account.', examples: ['Bank Accounts'] })
              .exactOptional(),
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive', 'archived'])
          .nullable()
          .meta({ description: 'The status of the account.', examples: ['active'] })
          .exactOptional(),
        sub_account: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the account is a sub account or not.', examples: [false] })
          .exactOptional(),
        sub_accounts: z
          .array(
            z.object({
              account_sub_name: z
                .string()
                .meta({
                  description: 'The name of the sub account.',
                  examples: ['Petty Cash'],
                  readOnly: true,
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'The ID of the sub account.',
                  examples: ['12345'],
                  readOnly: true,
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The sub accounts of the account.', readOnly: true })
          .exactOptional(),
        sub_type: z
          .string()
          .nullable()
          .meta({ description: 'The sub type of account.', examples: ['CHECKING_ACCOUNT'] })
          .exactOptional(),
        tax_rate: LinkedTaxRateSchema.exactOptional(),
        tax_type: z
          .string()
          .nullable()
          .meta({ description: 'The tax type of the account.', examples: ['NONE'] })
          .exactOptional(),
        type: z
          .enum([
            'accounts_receivable',
            'revenue',
            'sales',
            'other_income',
            'bank',
            'current_asset',
            'fixed_asset',
            'non_current_asset',
            'other_asset',
            'balancesheet',
            'equity',
            'expense',
            'other_expense',
            'costs_of_sales',
            'accounts_payable',
            'credit_card',
            'current_liability',
            'non_current_liability',
            'other_liability',
          ])
          .meta({ description: 'The type of account.', examples: ['bank'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateLedgerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingLedgerAccountsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLedgerAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingLedgerAccountsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteLedgerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingLedgerAccountsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the account is active or not.', examples: [true] })
          .exactOptional(),
        bank_account: BankAccountSchema.exactOptional(),
        categories: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['12345'], readOnly: true })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'The name of the category.',
                  examples: ['Finance Charges Expense'],
                  readOnly: true,
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The categories of the account.', readOnly: true })
          .exactOptional(),
        classification: z
          .enum([
            'asset',
            'equity',
            'expense',
            'liability',
            'revenue',
            'income',
            'other_income',
            'other_expense',
            'costs_of_sales',
          ])
          .nullable()
          .meta({ description: 'The classification of account.', examples: ['asset'] })
          .exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ description: 'The code assigned to the account.', examples: ['453'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        current_balance: z
          .number()
          .nullable()
          .meta({ description: 'The current balance of the account.', examples: [20000] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'The description of the account.',
            examples: ['Main checking account'],
          })
          .exactOptional(),
        display_id: z
          .string()
          .meta({
            description: 'The human readable display ID used when displaying the account',
            examples: ['1-12345'],
          })
          .exactOptional(),
        fully_qualified_name: z
          .string()
          .nullable()
          .meta({
            description: 'The fully qualified name of the account.',
            examples: ['Asset.Bank.Checking_Account'],
          })
          .exactOptional(),
        header: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the account is a header or not.', examples: [true] })
          .exactOptional(),
        last_reconciliation_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'Reconciliation Date means the last calendar day of each Reconciliation Period.',
            examples: ['2020-09-30'],
          })
          .exactOptional(),
        level: z
          .number()
          .nullable()
          .meta({ examples: [1] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the account.', examples: ['Bank account'] })
          .exactOptional(),
        nominal_code: z
          .string()
          .nullable()
          .meta({
            description: 'The nominal code of the ledger account.',
            examples: ['N091'],
            deprecated: true,
          })
          .exactOptional(),
        opening_balance: z
          .number()
          .nullable()
          .meta({ description: 'The opening balance of the account.', examples: [75000] })
          .exactOptional(),
        parent_account: z
          .object({
            display_id: z
              .string()
              .meta({
                description:
                  'The human readable display ID used when displaying the parent account',
                examples: ['1-1100'],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'The ID of the parent account.', examples: ['12345'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the parent account.', examples: ['Bank Accounts'] })
              .exactOptional(),
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive', 'archived'])
          .nullable()
          .meta({ description: 'The status of the account.', examples: ['active'] })
          .exactOptional(),
        sub_account: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the account is a sub account or not.', examples: [false] })
          .exactOptional(),
        sub_accounts: z
          .array(
            z.object({
              account_sub_name: z
                .string()
                .meta({
                  description: 'The name of the sub account.',
                  examples: ['Petty Cash'],
                  readOnly: true,
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'The ID of the sub account.',
                  examples: ['12345'],
                  readOnly: true,
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The sub accounts of the account.', readOnly: true })
          .exactOptional(),
        sub_type: z
          .string()
          .nullable()
          .meta({ description: 'The sub type of account.', examples: ['CHECKING_ACCOUNT'] })
          .exactOptional(),
        tax_rate: LinkedTaxRateSchema.exactOptional(),
        tax_type: z
          .string()
          .nullable()
          .meta({ description: 'The tax type of the account.', examples: ['NONE'] })
          .exactOptional(),
        type: z
          .enum([
            'accounts_receivable',
            'revenue',
            'sales',
            'other_income',
            'bank',
            'current_asset',
            'fixed_asset',
            'non_current_asset',
            'other_asset',
            'balancesheet',
            'equity',
            'expense',
            'other_expense',
            'costs_of_sales',
            'accounts_payable',
            'credit_card',
            'current_liability',
            'non_current_liability',
            'other_liability',
          ])
          .meta({ description: 'The type of account.', examples: ['bank'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateLedgerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingPayments: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetPaymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingPayments: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        account: LinkedLedgerAccountSchema.exactOptional(),
        accounts_receivable_account_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier for the account to allocate payment to.',
            examples: ['123456'],
            deprecated: true,
          })
          .exactOptional(),
        accounts_receivable_account_type: z
          .string()
          .nullable()
          .meta({
            description: 'Type of accounts receivable account.',
            examples: ['Account'],
            deprecated: true,
          })
          .exactOptional(),
        allocations: z
          .array(
            z.object({
              amount: z
                .number()
                .nullable()
                .meta({
                  description:
                    'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                  examples: [49.99],
                })
                .exactOptional(),
              code: z
                .string()
                .meta({ examples: ['N091'], readOnly: true })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Unique identifier of entity this payment should be attributed to.',
                  examples: ['123456'],
                })
                .exactOptional(),
              type: z
                .enum(['invoice', 'order', 'expense', 'credit_memo', 'over_payment', 'pre_payment'])
                .meta({ description: 'Type of entity this payment should be attributed to.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        customer: LinkedCustomerSchema.exactOptional(),
        display_id: z
          .string()
          .nullable()
          .meta({ description: 'Payment id to be displayed.', examples: ['123456'] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier representing the entity',
            examples: ['123456'],
            readOnly: true,
          }),
        note: z
          .string()
          .nullable()
          .meta({
            description: 'Optional note to be associated with the payment.',
            examples: ['Some notes about this payment'],
          })
          .exactOptional(),
        payment_method: z
          .string()
          .nullable()
          .meta({ description: 'Payment method name', examples: ['Credit Card'] })
          .exactOptional(),
        payment_method_id: z
          .string()
          .nullable()
          .meta({ description: 'Unique identifier for the payment method.', examples: ['123456'] })
          .exactOptional(),
        payment_method_reference: z
          .string()
          .nullable()
          .meta({
            description: 'Optional reference message returned by payment method on processing',
            examples: ['123456'],
          })
          .exactOptional(),
        reconciled: z
          .boolean()
          .meta({ description: 'Payment has been reconciled', examples: [true] })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({
            description: 'Optional payment reference message ie: Debit remittance detail.',
            examples: ['123456'],
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['authorised', 'paid', 'voided', 'deleted'])
          .meta({ description: 'Status of payment', examples: ['authorised'] })
          .exactOptional(),
        supplier: LinkedSupplierSchema.exactOptional(),
        total_amount: z.number().meta({ description: 'Amount of payment', examples: [49.99] }),
        transaction_date: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD',
            examples: ['2021-05-01T12:00:00.000Z'],
          }),
        type: z
          .enum([
            'accounts_receivable',
            'accounts_payable',
            'accounts_receivable_credit',
            'accounts_payable_credit',
            'accounts_receivable_overpayment',
            'accounts_payable_overpayment',
            'accounts_receivable_prepayment',
            'accounts_payable_prepayment',
          ])
          .meta({ description: 'Type of payment', examples: ['accounts_receivable'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreatePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingPaymentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetPaymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingPaymentsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeletePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingPaymentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        account: LinkedLedgerAccountSchema.exactOptional(),
        accounts_receivable_account_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier for the account to allocate payment to.',
            examples: ['123456'],
            deprecated: true,
          })
          .exactOptional(),
        accounts_receivable_account_type: z
          .string()
          .nullable()
          .meta({
            description: 'Type of accounts receivable account.',
            examples: ['Account'],
            deprecated: true,
          })
          .exactOptional(),
        allocations: z
          .array(
            z.object({
              amount: z
                .number()
                .nullable()
                .meta({
                  description:
                    'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                  examples: [49.99],
                })
                .exactOptional(),
              code: z
                .string()
                .meta({ examples: ['N091'], readOnly: true })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Unique identifier of entity this payment should be attributed to.',
                  examples: ['123456'],
                })
                .exactOptional(),
              type: z
                .enum(['invoice', 'order', 'expense', 'credit_memo', 'over_payment', 'pre_payment'])
                .meta({ description: 'Type of entity this payment should be attributed to.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        currency_rate: CurrencyRateSchema.exactOptional(),
        customer: LinkedCustomerSchema.exactOptional(),
        display_id: z
          .string()
          .nullable()
          .meta({ description: 'Payment id to be displayed.', examples: ['123456'] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description: 'Optional note to be associated with the payment.',
            examples: ['Some notes about this payment'],
          })
          .exactOptional(),
        payment_method: z
          .string()
          .nullable()
          .meta({ description: 'Payment method name', examples: ['Credit Card'] })
          .exactOptional(),
        payment_method_id: z
          .string()
          .nullable()
          .meta({ description: 'Unique identifier for the payment method.', examples: ['123456'] })
          .exactOptional(),
        payment_method_reference: z
          .string()
          .nullable()
          .meta({
            description: 'Optional reference message returned by payment method on processing',
            examples: ['123456'],
          })
          .exactOptional(),
        reconciled: z
          .boolean()
          .meta({ description: 'Payment has been reconciled', examples: [true] })
          .exactOptional(),
        reference: z
          .string()
          .nullable()
          .meta({
            description: 'Optional payment reference message ie: Debit remittance detail.',
            examples: ['123456'],
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['authorised', 'paid', 'voided', 'deleted'])
          .meta({ description: 'Status of payment', examples: ['authorised'] })
          .exactOptional(),
        supplier: LinkedSupplierSchema.exactOptional(),
        total_amount: z.number().meta({ description: 'Amount of payment', examples: [49.99] }),
        transaction_date: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD',
            examples: ['2021-05-01T12:00:00.000Z'],
          }),
        type: z
          .enum([
            'accounts_receivable',
            'accounts_payable',
            'accounts_receivable_credit',
            'accounts_payable_credit',
            'accounts_receivable_overpayment',
            'accounts_payable_overpayment',
            'accounts_receivable_prepayment',
            'accounts_payable_prepayment',
          ])
          .meta({ description: 'Type of payment', examples: ['accounts_receivable'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdatePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingProfitAndLoss: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        filter: ProfitAndLossFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetProfitAndLossResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingSuppliers: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: SuppliersFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetSuppliersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingSuppliers: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        account: LinkedLedgerAccountSchema.exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        bank_accounts: z.array(BankAccountSchema).exactOptional(),
        company_name: CompanyNameSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        display_id: z
          .string()
          .nullable()
          .meta({ description: 'Display ID', examples: ['EMP00101'] })
          .exactOptional(),
        display_name: z
          .string()
          .nullable()
          .meta({ description: 'Display name', examples: ['Windsurf Shop'] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        id: IdSchema,
        individual: z
          .boolean()
          .nullable()
          .meta({ description: 'Is this an individual or business supplier', examples: [true] })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        middle_name: MiddleNameSchema.exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({
            description: 'Some notes about this supplier',
            examples: ['Some notes about this supplier'],
          })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'])
          .nullable()
          .meta({ description: 'Supplier status', examples: ['active'] })
          .exactOptional(),
        suffix: SuffixSchema.exactOptional(),
        tax_number: TaxNumberSchema.exactOptional(),
        tax_rate: LinkedTaxRateSchema.exactOptional(),
        title: TitleSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
      }),
    )
    .output(CreateSupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingSuppliersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetSupplierResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingSuppliersId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteSupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingSuppliersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        account: LinkedLedgerAccountSchema.exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        bank_accounts: z.array(BankAccountSchema).exactOptional(),
        company_name: CompanyNameSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        display_id: z
          .string()
          .nullable()
          .meta({ description: 'Display ID', examples: ['EMP00101'] })
          .exactOptional(),
        display_name: z
          .string()
          .nullable()
          .meta({ description: 'Display name', examples: ['Windsurf Shop'] })
          .exactOptional(),
        downstream_id: DownstreamIdSchema.exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        individual: z
          .boolean()
          .nullable()
          .meta({ description: 'Is this an individual or business supplier', examples: [true] })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        middle_name: MiddleNameSchema.exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({
            description: 'Some notes about this supplier',
            examples: ['Some notes about this supplier'],
          })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'])
          .nullable()
          .meta({ description: 'Supplier status', examples: ['active'] })
          .exactOptional(),
        suffix: SuffixSchema.exactOptional(),
        tax_number: TaxNumberSchema.exactOptional(),
        tax_rate: LinkedTaxRateSchema.exactOptional(),
        title: TitleSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
      }),
    )
    .output(UpdateSupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingTaxRates: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: TaxRatesFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTaxRatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingTaxRates: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ description: 'Tax code assigned to identify this tax rate.', examples: ['ABN'] })
          .exactOptional(),
        components: z
          .array(
            z.object({
              compound: z
                .boolean()
                .nullable()
                .meta({ examples: [true] })
                .exactOptional(),
              id: z
                .string()
                .nullable()
                .meta({ examples: ['10'] })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .meta({ examples: ['GST'] })
                .exactOptional(),
              rate: z
                .number()
                .nullable()
                .meta({ examples: [10] })
                .exactOptional(),
            }),
          )
          .nullable()
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Description of tax rate',
            examples: ['Reduced rate GST Purchases'],
          })
          .exactOptional(),
        effective_tax_rate: z
          .number()
          .nullable()
          .meta({ description: 'Effective tax rate', examples: [10] })
          .exactOptional(),
        id: z
          .string()
          .nullable()
          .meta({ description: 'ID assigned to identify this tax rate.', examples: ['1234'] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({
            description: 'Name assigned to identify this tax rate.',
            examples: ['GST on Purchases'],
          })
          .exactOptional(),
        original_tax_rate_id: z
          .string()
          .nullable()
          .meta({
            description:
              'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
            examples: ['12345'],
          })
          .exactOptional(),
        report_tax_type: z
          .string()
          .nullable()
          .meta({
            description:
              'Report Tax type to aggregate tax collected or paid for reporting purposes',
            examples: ['NONE'],
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive', 'archived'])
          .nullable()
          .meta({ description: 'Tax rate status', examples: ['active'] })
          .exactOptional(),
        tax_payable_account_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier for the account for tax collected.',
            examples: ['123456'],
          })
          .exactOptional(),
        tax_remitted_account_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier for the account for tax remitted.',
            examples: ['123456'],
          })
          .exactOptional(),
        total_tax_rate: z
          .number()
          .nullable()
          .meta({
            description: 'Not compounded sum of the components of a tax rate',
            examples: [10],
          })
          .exactOptional(),
        type: z
          .string()
          .nullable()
          .meta({
            description: 'Tax type used to indicate the source of tax collected or paid',
            examples: ['NONE'],
          })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateTaxRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingTaxRatesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTaxRateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingTaxRatesId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteTaxRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingTaxRatesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ description: 'Tax code assigned to identify this tax rate.', examples: ['ABN'] })
          .exactOptional(),
        components: z
          .array(
            z.object({
              compound: z
                .boolean()
                .nullable()
                .meta({ examples: [true] })
                .exactOptional(),
              id: z
                .string()
                .nullable()
                .meta({ examples: ['10'] })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .meta({ examples: ['GST'] })
                .exactOptional(),
              rate: z
                .number()
                .nullable()
                .meta({ examples: [10] })
                .exactOptional(),
            }),
          )
          .nullable()
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Description of tax rate',
            examples: ['Reduced rate GST Purchases'],
          })
          .exactOptional(),
        effective_tax_rate: z
          .number()
          .nullable()
          .meta({ description: 'Effective tax rate', examples: [10] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({
            description: 'Name assigned to identify this tax rate.',
            examples: ['GST on Purchases'],
          })
          .exactOptional(),
        original_tax_rate_id: z
          .string()
          .nullable()
          .meta({
            description:
              'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
            examples: ['12345'],
          })
          .exactOptional(),
        report_tax_type: z
          .string()
          .nullable()
          .meta({
            description:
              'Report Tax type to aggregate tax collected or paid for reporting purposes',
            examples: ['NONE'],
          })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive', 'archived'])
          .nullable()
          .meta({ description: 'Tax rate status', examples: ['active'] })
          .exactOptional(),
        tax_payable_account_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier for the account for tax collected.',
            examples: ['123456'],
          })
          .exactOptional(),
        tax_remitted_account_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier for the account for tax remitted.',
            examples: ['123456'],
          })
          .exactOptional(),
        total_tax_rate: z
          .number()
          .nullable()
          .meta({
            description: 'Not compounded sum of the components of a tax rate',
            examples: [10],
          })
          .exactOptional(),
        type: z
          .string()
          .nullable()
          .meta({
            description: 'Tax type used to indicate the source of tax collected or paid',
            examples: ['NONE'],
          })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateTaxRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
