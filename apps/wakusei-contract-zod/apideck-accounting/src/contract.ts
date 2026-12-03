import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getAccountingBalanceSheet: oc
    .route({
      method: 'GET',
      path: '/accounting/balance-sheet',
      tags: ['Balance Sheet'],
      summary: 'Get BalanceSheet',
      description: 'Get BalanceSheet',
      successDescription: 'BalanceSheet',
    })
    .input(
      z.object({
        pass_through: PassThroughQuerySchema.exactOptional(),
        filter: BalanceSheetFilterSchema.exactOptional(),
        raw: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(GetBalanceSheetResponseSchema),
  getAccountingBills: oc
    .route({
      method: 'GET',
      path: '/accounting/bills',
      tags: ['Bills'],
      summary: 'List Bills',
      description: 'List Bills',
      successDescription: 'Bills',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: BillsSortSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetBillsResponseSchema),
  postAccountingBills: oc
    .route({
      method: 'POST',
      path: '/accounting/bills',
      tags: ['Bills'],
      summary: 'Create Bill',
      description: 'Create Bill',
      successStatus: 201,
      successDescription: 'Bill created',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateBillResponseSchema),
  getAccountingBillsId: oc
    .route({
      method: 'GET',
      path: '/accounting/bills/{id}',
      tags: ['Bills'],
      summary: 'Get Bill',
      description: 'Get Bill',
      successDescription: 'Bill',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetBillResponseSchema),
  deleteAccountingBillsId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/bills/{id}',
      tags: ['Bills'],
      summary: 'Delete Bill',
      description: 'Delete Bill',
      successDescription: 'Bill deleted',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteBillResponseSchema),
  patchAccountingBillsId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/bills/{id}',
      tags: ['Bills'],
      summary: 'Update Bill',
      description: 'Update Bill',
      successDescription: 'Bill Updated',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateBillResponseSchema),
  getAccountingCompanyInfo: oc
    .route({
      method: 'GET',
      path: '/accounting/company-info',
      tags: ['Company Info'],
      summary: 'Get company info',
      description: 'Get company info',
      successDescription: 'CompanyInfo',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCompanyInfoResponseSchema),
  getAccountingCreditNotes: oc
    .route({
      method: 'GET',
      path: '/accounting/credit-notes',
      tags: ['Credit Notes'],
      summary: 'List Credit Notes',
      description: 'List Credit Notes',
      successDescription: 'Credit Notes',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCreditNotesResponseSchema),
  postAccountingCreditNotes: oc
    .route({
      method: 'POST',
      path: '/accounting/credit-notes',
      tags: ['Credit Notes'],
      summary: 'Create Credit Note',
      description: 'Create Credit Note',
      successStatus: 201,
      successDescription: 'Credit Note created',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateCreditNoteResponseSchema),
  getAccountingCreditNotesId: oc
    .route({
      method: 'GET',
      path: '/accounting/credit-notes/{id}',
      tags: ['Credit Notes'],
      summary: 'Get Credit Note',
      description: 'Get Credit Note',
      successDescription: 'Credit Note',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCreditNoteResponseSchema),
  deleteAccountingCreditNotesId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/credit-notes/{id}',
      tags: ['Credit Notes'],
      summary: 'Delete Credit Note',
      description: 'Delete Credit Note',
      successDescription: 'Credit Note deleted',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteCreditNoteResponseSchema),
  patchAccountingCreditNotesId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/credit-notes/{id}',
      tags: ['Credit Notes'],
      summary: 'Update Credit Note',
      description: 'Update Credit Note',
      successDescription: 'Credit Note updated',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateCreditNoteResponseSchema),
  getAccountingCustomers: oc
    .route({
      method: 'GET',
      path: '/accounting/customers',
      tags: ['Customers'],
      summary: 'List Customers',
      description: 'List Customers',
      successDescription: 'Customers',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: CustomersFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCustomersResponseSchema),
  postAccountingCustomers: oc
    .route({
      method: 'POST',
      path: '/accounting/customers',
      tags: ['Customers'],
      summary: 'Create Customer',
      description: 'Create Customer',
      successStatus: 201,
      successDescription: 'Customers',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateCustomerResponseSchema),
  getAccountingCustomersId: oc
    .route({
      method: 'GET',
      path: '/accounting/customers/{id}',
      tags: ['Customers'],
      summary: 'Get Customer',
      description: 'Get Customer',
      successDescription: 'Customer',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCustomerResponseSchema),
  deleteAccountingCustomersId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/customers/{id}',
      tags: ['Customers'],
      summary: 'Delete Customer',
      description: 'Delete Customer',
      successDescription: 'Customers',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteCustomerResponseSchema),
  patchAccountingCustomersId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/customers/{id}',
      tags: ['Customers'],
      summary: 'Update Customer',
      description: 'Update Customer',
      successDescription: 'Customers',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateCustomerResponseSchema),
  getAccountingInvoiceItems: oc
    .route({
      method: 'GET',
      path: '/accounting/invoice-items',
      tags: ['Invoice Items'],
      summary: 'List Invoice Items',
      description: 'List Invoice Items',
      successDescription: 'InvoiceItems',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: InvoiceItemsFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetInvoiceItemsResponseSchema),
  postAccountingInvoiceItems: oc
    .route({
      method: 'POST',
      path: '/accounting/invoice-items',
      tags: ['Invoice Items'],
      summary: 'Create Invoice Item',
      description: 'Create Invoice Item',
      successStatus: 201,
      successDescription: 'InvoiceItems',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateInvoiceItemResponseSchema),
  getAccountingInvoiceItemsId: oc
    .route({
      method: 'GET',
      path: '/accounting/invoice-items/{id}',
      tags: ['Invoice Items'],
      summary: 'Get Invoice Item',
      description: 'Get Invoice Item',
      successDescription: 'InvoiceItems',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetInvoiceItemResponseSchema),
  deleteAccountingInvoiceItemsId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/invoice-items/{id}',
      tags: ['Invoice Items'],
      summary: 'Delete Invoice Item',
      description: 'Delete Invoice Item',
      successDescription: 'InvoiceItems',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteTaxRateResponseSchema),
  patchAccountingInvoiceItemsId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/invoice-items/{id}',
      tags: ['Invoice Items'],
      summary: 'Update Invoice Item',
      description: 'Update Invoice Item',
      successDescription: 'InvoiceItems',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateInvoiceItemsResponseSchema),
  getAccountingInvoices: oc
    .route({
      method: 'GET',
      path: '/accounting/invoices',
      tags: ['Invoices'],
      summary: 'List Invoices',
      description: 'List Invoices',
      successDescription: 'Invoices',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: InvoicesSortSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetInvoicesResponseSchema),
  postAccountingInvoices: oc
    .route({
      method: 'POST',
      path: '/accounting/invoices',
      tags: ['Invoices'],
      summary: 'Create Invoice',
      description: 'Create Invoice',
      successStatus: 201,
      successDescription: 'Invoice created',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateInvoiceResponseSchema),
  getAccountingInvoicesId: oc
    .route({
      method: 'GET',
      path: '/accounting/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Get Invoice',
      description: 'Get Invoice',
      successDescription: 'Invoice',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetInvoiceResponseSchema),
  deleteAccountingInvoicesId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Delete Invoice',
      description: 'Delete Invoice',
      successDescription: 'Invoice deleted',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteInvoiceResponseSchema),
  patchAccountingInvoicesId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Update Invoice',
      description: 'Update Invoice',
      successDescription: 'Invoice updated',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateInvoiceResponseSchema),
  getAccountingJournalEntries: oc
    .route({
      method: 'GET',
      path: '/accounting/journal-entries',
      tags: ['Journal Entries'],
      summary: 'List Journal Entries',
      description: 'List Journal Entries',
      successDescription: 'JournalEntry',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetJournalEntriesResponseSchema),
  postAccountingJournalEntries: oc
    .route({
      method: 'POST',
      path: '/accounting/journal-entries',
      tags: ['Journal Entries'],
      summary: 'Create Journal Entry',
      description: 'Create Journal Entry',
      successStatus: 201,
      successDescription: 'JournalEntries',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateJournalEntryResponseSchema),
  getAccountingJournalEntriesId: oc
    .route({
      method: 'GET',
      path: '/accounting/journal-entries/{id}',
      tags: ['Journal Entries'],
      summary: 'Get Journal Entry',
      description: 'Get Journal Entry',
      successDescription: 'JournalEntries',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetJournalEntryResponseSchema),
  deleteAccountingJournalEntriesId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/journal-entries/{id}',
      tags: ['Journal Entries'],
      summary: 'Delete Journal Entry',
      description: 'Delete Journal Entry',
      successDescription: 'JournalEntries',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteJournalEntryResponseSchema),
  patchAccountingJournalEntriesId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/journal-entries/{id}',
      tags: ['Journal Entries'],
      summary: 'Update Journal Entry',
      description: 'Update Journal Entry',
      successDescription: 'JournalEntries',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateJournalEntryResponseSchema),
  getAccountingLedgerAccounts: oc
    .route({
      method: 'GET',
      path: '/accounting/ledger-accounts',
      tags: ['Ledger Accounts'],
      summary: 'List Ledger Accounts',
      description: 'List Ledger Accounts',
      successDescription: 'LedgerAccounts',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLedgerAccountsResponseSchema),
  postAccountingLedgerAccounts: oc
    .route({
      method: 'POST',
      path: '/accounting/ledger-accounts',
      tags: ['Ledger Accounts'],
      summary: 'Create Ledger Account',
      description: 'Create Ledger Account',
      successStatus: 201,
      successDescription: 'LedgerAccount created',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateLedgerAccountResponseSchema),
  getAccountingLedgerAccountsId: oc
    .route({
      method: 'GET',
      path: '/accounting/ledger-accounts/{id}',
      tags: ['Ledger Accounts'],
      summary: 'Get Ledger Account',
      description: 'Get Ledger Account',
      successDescription: 'LedgerAccount',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLedgerAccountResponseSchema),
  deleteAccountingLedgerAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/ledger-accounts/{id}',
      tags: ['Ledger Accounts'],
      summary: 'Delete Ledger Account',
      description: 'Delete Ledger Account',
      successDescription: 'LedgerAccount deleted',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteLedgerAccountResponseSchema),
  patchAccountingLedgerAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/ledger-accounts/{id}',
      tags: ['Ledger Accounts'],
      summary: 'Update Ledger Account',
      description: 'Update Ledger Account',
      successDescription: 'LedgerAccount updated',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateLedgerAccountResponseSchema),
  getAccountingPayments: oc
    .route({
      method: 'GET',
      path: '/accounting/payments',
      tags: ['Payments'],
      summary: 'List Payments',
      description: 'List Payments',
      successDescription: 'Payments',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetPaymentsResponseSchema),
  postAccountingPayments: oc
    .route({
      method: 'POST',
      path: '/accounting/payments',
      tags: ['Payments'],
      summary: 'Create Payment',
      description: 'Create Payment',
      successStatus: 201,
      successDescription: 'Payment created',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreatePaymentResponseSchema),
  getAccountingPaymentsId: oc
    .route({
      method: 'GET',
      path: '/accounting/payments/{id}',
      tags: ['Payments'],
      summary: 'Get Payment',
      description: 'Get Payment',
      successDescription: 'Payment',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetPaymentResponseSchema),
  deleteAccountingPaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/payments/{id}',
      tags: ['Payments'],
      summary: 'Delete Payment',
      description: 'Delete Payment',
      successDescription: 'Payment deleted',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeletePaymentResponseSchema),
  patchAccountingPaymentsId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/payments/{id}',
      tags: ['Payments'],
      summary: 'Update Payment',
      description: 'Update Payment',
      successDescription: 'Payment Updated',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdatePaymentResponseSchema),
  getAccountingProfitAndLoss: oc
    .route({
      method: 'GET',
      path: '/accounting/profit-and-loss',
      tags: ['Profit and Loss'],
      summary: 'Get Profit and Loss',
      description: 'Get Profit and Loss',
      successDescription: 'Profit & Loss Report',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        filter: ProfitAndLossFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetProfitAndLossResponseSchema),
  getAccountingSuppliers: oc
    .route({
      method: 'GET',
      path: '/accounting/suppliers',
      tags: ['Suppliers'],
      summary: 'List Suppliers',
      description: 'List Suppliers',
      successDescription: 'Suppliers',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: SuppliersFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetSuppliersResponseSchema),
  postAccountingSuppliers: oc
    .route({
      method: 'POST',
      path: '/accounting/suppliers',
      tags: ['Suppliers'],
      summary: 'Create Supplier',
      description: 'Create Supplier',
      successStatus: 201,
      successDescription: 'Supplier created',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateSupplierResponseSchema),
  getAccountingSuppliersId: oc
    .route({
      method: 'GET',
      path: '/accounting/suppliers/{id}',
      tags: ['Suppliers'],
      summary: 'Get Supplier',
      description: 'Get Supplier',
      successDescription: 'Supplier',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetSupplierResponseSchema),
  deleteAccountingSuppliersId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/suppliers/{id}',
      tags: ['Suppliers'],
      summary: 'Delete Supplier',
      description: 'Delete Supplier',
      successDescription: 'Supplier deleted',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteSupplierResponseSchema),
  patchAccountingSuppliersId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/suppliers/{id}',
      tags: ['Suppliers'],
      summary: 'Update Supplier',
      description: 'Update Supplier',
      successDescription: 'Supplier updated',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateSupplierResponseSchema),
  getAccountingTaxRates: oc
    .route({
      method: 'GET',
      path: '/accounting/tax-rates',
      tags: ['Tax Rates'],
      summary: 'List Tax Rates',
      description:
        'List Tax Rates. Note: Not all connectors return the actual rate/percentage value. In this case, only the tax code or reference is returned. Connectors Affected: Quickbooks\n',
      successDescription: 'TaxRates',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: TaxRatesFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTaxRatesResponseSchema),
  postAccountingTaxRates: oc
    .route({
      method: 'POST',
      path: '/accounting/tax-rates',
      tags: ['Tax Rates'],
      summary: 'Create Tax Rate',
      description: 'Create Tax Rate',
      successStatus: 201,
      successDescription: 'TaxRate created',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(CreateTaxRateResponseSchema),
  getAccountingTaxRatesId: oc
    .route({
      method: 'GET',
      path: '/accounting/tax-rates/{id}',
      tags: ['Tax Rates'],
      summary: 'Get Tax Rate',
      description:
        'Get Tax Rate. Note: Not all connectors return the actual rate/percentage value. In this case, only the tax code or reference is returned. Support will soon be added to return the actual rate/percentage by doing additional calls in the background to provide the full view of a given tax rate. Connectors Affected: Quickbooks\n',
      successDescription: 'TaxRate',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTaxRateResponseSchema),
  deleteAccountingTaxRatesId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/tax-rates/{id}',
      tags: ['Tax Rates'],
      summary: 'Delete Tax Rate',
      description: 'Delete Tax Rate',
      successDescription: 'TaxRates deleted',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteTaxRateResponseSchema),
  patchAccountingTaxRatesId: oc
    .route({
      method: 'PATCH',
      path: '/accounting/tax-rates/{id}',
      tags: ['Tax Rates'],
      summary: 'Update Tax Rate',
      description: 'Update Tax Rate',
      successDescription: 'TaxRate updated',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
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
    .output(UpdateTaxRateResponseSchema),
}
