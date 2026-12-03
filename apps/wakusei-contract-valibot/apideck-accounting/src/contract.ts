import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        pass_through: v.optional(PassThroughQuerySchema),
        filter: v.optional(BalanceSheetFilterSchema),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(BillsSortSchema),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Balance of bill due.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        bill_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Date bill was issued - YYYY-MM-DD.'),
            v.metadata({ examples: ['2020-09-30'] }),
          ),
        ),
        bill_number: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['10001'] })),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        deposit: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Amount of deposit made to this bill.'),
            v.metadata({ examples: [0] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
            ),
            v.metadata({ examples: ['2020-10-30'] }),
          ),
        ),
        id: v.optional(IdSchema),
        ledger_account: v.optional(LinkedLedgerAccountSchema),
        line_items: v.optional(v.array(BillLineItemSchema)),
        notes: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Some notes about this bill.'] })),
        ),
        paid_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
            ),
            v.metadata({ examples: ['2020-10-30'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
            ),
            v.metadata({ examples: ['90000117'] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional bill reference.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'draft',
                'submitted',
                'authorised',
                'partially_paid',
                'paid',
                'void',
                'credit',
                'deleted',
              ]),
            ),
            v.description('Invoice status'),
            v.metadata({ examples: ['draft'] }),
          ),
        ),
        sub_total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Sub-total amount, normally before tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        supplier: v.optional(LinkedSupplierSchema),
        tax_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        tax_inclusive: v.optional(TaxInclusiveSchema),
        terms: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Terms of payment.'),
            v.metadata({ examples: ['Net 30 days'] }),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total amount of bill, including tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        total_tax: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total tax amount applied to this bill.'),
            v.metadata({ examples: [2500] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Balance of bill due.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        bill_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Date bill was issued - YYYY-MM-DD.'),
            v.metadata({ examples: ['2020-09-30'] }),
          ),
        ),
        bill_number: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['10001'] })),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        deposit: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Amount of deposit made to this bill.'),
            v.metadata({ examples: [0] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
            ),
            v.metadata({ examples: ['2020-10-30'] }),
          ),
        ),
        ledger_account: v.optional(LinkedLedgerAccountSchema),
        line_items: v.optional(v.array(BillLineItemSchema)),
        notes: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Some notes about this bill.'] })),
        ),
        paid_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
            ),
            v.metadata({ examples: ['2020-10-30'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
            ),
            v.metadata({ examples: ['90000117'] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional bill reference.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'draft',
                'submitted',
                'authorised',
                'partially_paid',
                'paid',
                'void',
                'credit',
                'deleted',
              ]),
            ),
            v.description('Invoice status'),
            v.metadata({ examples: ['draft'] }),
          ),
        ),
        sub_total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Sub-total amount, normally before tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        supplier: v.optional(LinkedSupplierSchema),
        tax_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        tax_inclusive: v.optional(TaxInclusiveSchema),
        terms: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Terms of payment.'),
            v.metadata({ examples: ['Net 30 days'] }),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total amount of bill, including tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        total_tax: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total tax amount applied to this bill.'),
            v.metadata({ examples: [2500] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account: v.optional(LinkedLedgerAccountSchema),
        allocations: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                  ),
                  v.metadata({ examples: [49.99] }),
                ),
                code: v.pipe(v.string(), v.metadata({ examples: ['N091'], readOnly: true })),
                id: v.pipe(
                  v.string(),
                  v.description(
                    'Unique identifier of entity this payment should be attributed to.',
                  ),
                  v.metadata({ examples: ['123456'] }),
                ),
                type: v.pipe(
                  v.picklist([
                    'invoice',
                    'order',
                    'expense',
                    'credit_memo',
                    'over_payment',
                    'pre_payment',
                  ]),
                  v.description('Type of entity this payment should be attributed to.'),
                ),
              }),
            ),
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The balance reflecting any payments made against the transaction.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        customer: v.optional(LinkedCustomerSchema),
        date_issued: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD'),
            v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
          ),
        ),
        date_paid: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD'),
            v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('Unique identifier representing the entity'),
          v.metadata({ examples: ['123456'], readOnly: true }),
        ),
        line_items: v.optional(v.array(InvoiceLineItemSchema)),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional note to be associated with the credit note.'),
            v.metadata({ examples: ['Some notes about this credit note'] }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Credit note number.'),
            v.metadata({ examples: ['OIT00546'] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional reference message ie: Debit remittance detail.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        remaining_credit: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Indicates the total credit amount still available to apply towards the payment.',
            ),
            v.metadata({ examples: [27500] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['draft', 'authorised', 'paid', 'voided', 'deleted']),
            v.description('Status of credit notes'),
            v.metadata({ examples: ['authorised'] }),
          ),
        ),
        sub_total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Sub-total amount, normally before tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        tax_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        tax_inclusive: v.optional(TaxInclusiveSchema),
        terms: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional terms to be associated with the credit note.'),
            v.metadata({ examples: ['Some terms about this credit note'] }),
          ),
        ),
        total_amount: v.pipe(
          v.number(),
          v.description('Amount of transaction'),
          v.metadata({ examples: [49.99] }),
        ),
        total_tax: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total tax amount applied to this invoice.'),
            v.metadata({ examples: [2500] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['accounts_receivable_credit', 'accounts_payable_credit']),
            v.description('Type of payment'),
            v.metadata({ examples: ['accounts_receivable_credit'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account: v.optional(LinkedLedgerAccountSchema),
        allocations: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                  ),
                  v.metadata({ examples: [49.99] }),
                ),
                code: v.pipe(v.string(), v.metadata({ examples: ['N091'], readOnly: true })),
                id: v.pipe(
                  v.string(),
                  v.description(
                    'Unique identifier of entity this payment should be attributed to.',
                  ),
                  v.metadata({ examples: ['123456'] }),
                ),
                type: v.pipe(
                  v.picklist([
                    'invoice',
                    'order',
                    'expense',
                    'credit_memo',
                    'over_payment',
                    'pre_payment',
                  ]),
                  v.description('Type of entity this payment should be attributed to.'),
                ),
              }),
            ),
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The balance reflecting any payments made against the transaction.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        customer: v.optional(LinkedCustomerSchema),
        date_issued: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD'),
            v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
          ),
        ),
        date_paid: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD'),
            v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
          ),
        ),
        line_items: v.optional(v.array(InvoiceLineItemSchema)),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional note to be associated with the credit note.'),
            v.metadata({ examples: ['Some notes about this credit note'] }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Credit note number.'),
            v.metadata({ examples: ['OIT00546'] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional reference message ie: Debit remittance detail.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        remaining_credit: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Indicates the total credit amount still available to apply towards the payment.',
            ),
            v.metadata({ examples: [27500] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['draft', 'authorised', 'paid', 'voided', 'deleted']),
            v.description('Status of credit notes'),
            v.metadata({ examples: ['authorised'] }),
          ),
        ),
        sub_total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Sub-total amount, normally before tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        tax_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        tax_inclusive: v.optional(TaxInclusiveSchema),
        terms: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional terms to be associated with the credit note.'),
            v.metadata({ examples: ['Some terms about this credit note'] }),
          ),
        ),
        total_amount: v.pipe(
          v.number(),
          v.description('Amount of transaction'),
          v.metadata({ examples: [49.99] }),
        ),
        total_tax: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total tax amount applied to this invoice.'),
            v.metadata({ examples: [2500] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['accounts_receivable_credit', 'accounts_payable_credit']),
            v.description('Type of payment'),
            v.metadata({ examples: ['accounts_receivable_credit'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(CustomersFilterSchema),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account: v.optional(LinkedLedgerAccountSchema),
        addresses: v.optional(v.array(AddressSchema)),
        bank_accounts: v.optional(v.array(BankAccountSchema)),
        company_name: v.optional(CompanyNameSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        display_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display ID'),
            v.metadata({ examples: ['EMP00101'] }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display name'),
            v.metadata({ examples: ['Windsurf Shop'] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        emails: v.optional(v.array(EmailSchema)),
        first_name: v.optional(FirstNameSchema),
        id: IdSchema,
        individual: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Is this an individual or business customer'),
            v.metadata({ examples: [true] }),
          ),
        ),
        last_name: v.optional(LastNameSchema),
        middle_name: v.optional(MiddleNameSchema),
        notes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Some notes about this customer'),
            v.metadata({ examples: ['Some notes about this customer'] }),
          ),
        ),
        parent: v.optional(LinkedParentCustomerSchema),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        project: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, indicates this is a Project.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(
              v.picklist(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown']),
            ),
            v.description('Customer status'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        suffix: v.optional(SuffixSchema),
        tax_number: v.optional(TaxNumberSchema),
        tax_rate: v.optional(LinkedTaxRateSchema),
        title: v.optional(TitleSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        websites: v.optional(v.array(WebsiteSchema)),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account: v.optional(LinkedLedgerAccountSchema),
        addresses: v.optional(v.array(AddressSchema)),
        bank_accounts: v.optional(v.array(BankAccountSchema)),
        company_name: v.optional(CompanyNameSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        display_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display ID'),
            v.metadata({ examples: ['EMP00101'] }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display name'),
            v.metadata({ examples: ['Windsurf Shop'] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        emails: v.optional(v.array(EmailSchema)),
        first_name: v.optional(FirstNameSchema),
        individual: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Is this an individual or business customer'),
            v.metadata({ examples: [true] }),
          ),
        ),
        last_name: v.optional(LastNameSchema),
        middle_name: v.optional(MiddleNameSchema),
        notes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Some notes about this customer'),
            v.metadata({ examples: ['Some notes about this customer'] }),
          ),
        ),
        parent: v.optional(LinkedParentCustomerSchema),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        project: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, indicates this is a Project.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(
              v.picklist(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown']),
            ),
            v.description('Customer status'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        suffix: v.optional(SuffixSchema),
        tax_number: v.optional(TaxNumberSchema),
        tax_rate: v.optional(LinkedTaxRateSchema),
        title: v.optional(TitleSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        websites: v.optional(v.array(WebsiteSchema)),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(InvoiceItemsFilterSchema),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(ActiveSchema),
        asset_account: v.optional(LinkedLedgerAccountSchema),
        code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('User defined item code'),
            v.metadata({ examples: ['120-C'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A short description of the item'),
            v.metadata({
              examples: [
                'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
              ],
            }),
          ),
        ),
        expense_account: v.optional(LinkedLedgerAccountSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the item.'),
            v.metadata({ examples: ['123456'], readOnly: true }),
          ),
        ),
        income_account: v.optional(LinkedLedgerAccountSchema),
        inventory_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The date of opening balance if inventory item is tracked - YYYY-MM-DD.'),
            v.metadata({ examples: ['2020-10-30'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Item name'),
            v.metadata({ examples: ['Model Y'] }),
          ),
        ),
        purchase_details: v.optional(
          v.partial(
            v.object({
              tax_inclusive: TaxInclusiveSchema,
              tax_rate: LinkedTaxRateSchema,
              unit_of_measure: UnitOfMeasureSchema,
              unit_price: UnitPriceSchema,
            }),
          ),
        ),
        purchased: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Item is available for purchase transactions'),
            v.metadata({ examples: [true] }),
          ),
        ),
        quantity: v.optional(QuantitySchema),
        row_version: v.optional(RowVersionSchema),
        sales_details: v.optional(
          v.partial(
            v.object({
              tax_inclusive: TaxInclusiveSchema,
              tax_rate: LinkedTaxRateSchema,
              unit_of_measure: UnitOfMeasureSchema,
              unit_price: UnitPriceSchema,
            }),
          ),
        ),
        sold: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Item will be available on sales transactions'),
            v.metadata({ examples: [true] }),
          ),
        ),
        taxable: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, transactions for this item are taxable'),
            v.metadata({ examples: [true] }),
          ),
        ),
        tracked: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Item is inventoried'),
            v.metadata({ examples: [true] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['inventory', 'service', 'other'])),
            v.description('Item type'),
            v.metadata({ examples: ['inventory'] }),
          ),
        ),
        unit_price: v.optional(UnitPriceSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(ActiveSchema),
        asset_account: v.optional(LinkedLedgerAccountSchema),
        code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('User defined item code'),
            v.metadata({ examples: ['120-C'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A short description of the item'),
            v.metadata({
              examples: [
                'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
              ],
            }),
          ),
        ),
        expense_account: v.optional(LinkedLedgerAccountSchema),
        income_account: v.optional(LinkedLedgerAccountSchema),
        inventory_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The date of opening balance if inventory item is tracked - YYYY-MM-DD.'),
            v.metadata({ examples: ['2020-10-30'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Item name'),
            v.metadata({ examples: ['Model Y'] }),
          ),
        ),
        purchase_details: v.optional(
          v.partial(
            v.object({
              tax_inclusive: TaxInclusiveSchema,
              tax_rate: LinkedTaxRateSchema,
              unit_of_measure: UnitOfMeasureSchema,
              unit_price: UnitPriceSchema,
            }),
          ),
        ),
        purchased: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Item is available for purchase transactions'),
            v.metadata({ examples: [true] }),
          ),
        ),
        quantity: v.optional(QuantitySchema),
        row_version: v.optional(RowVersionSchema),
        sales_details: v.optional(
          v.partial(
            v.object({
              tax_inclusive: TaxInclusiveSchema,
              tax_rate: LinkedTaxRateSchema,
              unit_of_measure: UnitOfMeasureSchema,
              unit_price: UnitPriceSchema,
            }),
          ),
        ),
        sold: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Item will be available on sales transactions'),
            v.metadata({ examples: [true] }),
          ),
        ),
        taxable: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, transactions for this item are taxable'),
            v.metadata({ examples: [true] }),
          ),
        ),
        tracked: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Item is inventoried'),
            v.metadata({ examples: [true] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['inventory', 'service', 'other'])),
            v.description('Item type'),
            v.metadata({ examples: ['inventory'] }),
          ),
        ),
        unit_price: v.optional(UnitPriceSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(InvoicesSortSchema),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Balance of invoice due.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        billing_address: v.optional(AddressSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        customer: v.optional(LinkedCustomerSchema),
        customer_memo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Customer memo'),
            v.metadata({ examples: ['Thank you for your business and have a great day!'] }),
          ),
        ),
        deposit: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Amount of deposit made to this invoice.'),
            v.metadata({ examples: [0] }),
          ),
        ),
        discount_amount: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Discount amount applied to this invoice.'),
            v.metadata({ examples: [25] }),
          ),
        ),
        discount_percentage: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Discount percentage applied to this invoice.'),
            v.metadata({ examples: [5.5] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        due_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
            ),
            v.metadata({ examples: ['2020-09-30'] }),
          ),
        ),
        id: v.optional(IdSchema),
        invoice_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Date invoice was issued - YYYY-MM-DD.'),
            v.metadata({ examples: ['2020-09-30'] }),
          ),
        ),
        invoice_sent: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Invoice sent to contact/customer.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        line_items: v.optional(v.array(InvoiceLineItemSchema)),
        number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Invoice number.'),
            v.metadata({ examples: ['OIT00546'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
            ),
            v.metadata({ examples: ['90000117'] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional invoice reference.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        shipping_address: v.optional(AddressSchema),
        source_document_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
            ),
            v.metadata({ examples: ['https://www.invoicesolution.com/invoice/123456'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'draft',
                'submitted',
                'authorised',
                'partially_paid',
                'paid',
                'void',
                'credit',
                'deleted',
              ]),
            ),
            v.description('Invoice status'),
            v.metadata({ examples: ['draft'] }),
          ),
        ),
        sub_total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Sub-total amount, normally before tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        tax_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        tax_inclusive: v.optional(TaxInclusiveSchema),
        template_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional invoice template'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        terms: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Terms of payment.'),
            v.metadata({ examples: ['Net 30 days'] }),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total amount of invoice, including tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        total_tax: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total tax amount applied to this invoice.'),
            v.metadata({ examples: [2500] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(
              v.picklist(['standard', 'credit', 'service', 'product', 'supplier', 'other']),
            ),
            v.description('Invoice type'),
            v.metadata({ examples: ['service'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Balance of invoice due.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        billing_address: v.optional(AddressSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        customer: v.optional(LinkedCustomerSchema),
        customer_memo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Customer memo'),
            v.metadata({ examples: ['Thank you for your business and have a great day!'] }),
          ),
        ),
        deposit: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Amount of deposit made to this invoice.'),
            v.metadata({ examples: [0] }),
          ),
        ),
        discount_amount: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Discount amount applied to this invoice.'),
            v.metadata({ examples: [25] }),
          ),
        ),
        discount_percentage: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Discount percentage applied to this invoice.'),
            v.metadata({ examples: [5.5] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        due_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
            ),
            v.metadata({ examples: ['2020-09-30'] }),
          ),
        ),
        invoice_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Date invoice was issued - YYYY-MM-DD.'),
            v.metadata({ examples: ['2020-09-30'] }),
          ),
        ),
        invoice_sent: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Invoice sent to contact/customer.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        line_items: v.optional(v.array(InvoiceLineItemSchema)),
        number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Invoice number.'),
            v.metadata({ examples: ['OIT00546'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
            ),
            v.metadata({ examples: ['90000117'] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional invoice reference.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        shipping_address: v.optional(AddressSchema),
        source_document_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
            ),
            v.metadata({ examples: ['https://www.invoicesolution.com/invoice/123456'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'draft',
                'submitted',
                'authorised',
                'partially_paid',
                'paid',
                'void',
                'credit',
                'deleted',
              ]),
            ),
            v.description('Invoice status'),
            v.metadata({ examples: ['draft'] }),
          ),
        ),
        sub_total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Sub-total amount, normally before tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        tax_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Applicable tax id/code override if tax is not supplied on a line item basis.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        tax_inclusive: v.optional(TaxInclusiveSchema),
        template_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional invoice template'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        terms: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Terms of payment.'),
            v.metadata({ examples: ['Net 30 days'] }),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total amount of invoice, including tax.'),
            v.metadata({ examples: [27500] }),
          ),
        ),
        total_tax: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Total tax amount applied to this invoice.'),
            v.metadata({ examples: [2500] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(
              v.picklist(['standard', 'credit', 'service', 'product', 'supplier', 'other']),
            ),
            v.description('Invoice type'),
            v.metadata({ examples: ['service'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        id: v.optional(IdSchema),
        journal_symbol: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Journal symbol of the entry. For example IND for indirect costs'),
            v.metadata({ examples: ['IND'] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.pipe(v.array(JournalEntryLineItemSchema), v.minLength(2)),
            v.description('Requires a minimum of 2 line items that sum to 0'),
          ),
        ),
        memo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Reference for the journal entry.'),
            v.metadata({ examples: ['Thank you for your business and have a great day!'] }),
          ),
        ),
        posted_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Journal entry title'),
            v.metadata({
              examples: ['Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry'],
            }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        journal_symbol: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Journal symbol of the entry. For example IND for indirect costs'),
            v.metadata({ examples: ['IND'] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.pipe(v.array(JournalEntryLineItemSchema), v.minLength(2)),
            v.description('Requires a minimum of 2 line items that sum to 0'),
          ),
        ),
        memo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Reference for the journal entry.'),
            v.metadata({ examples: ['Thank you for your business and have a great day!'] }),
          ),
        ),
        posted_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Journal entry title'),
            v.metadata({
              examples: ['Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry'],
            }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the account is active or not.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        bank_account: v.optional(BankAccountSchema),
        categories: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the category.'),
                    v.metadata({ examples: ['Finance Charges Expense'], readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description('The categories of the account.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        classification: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'asset',
                'equity',
                'expense',
                'liability',
                'revenue',
                'income',
                'other_income',
                'other_expense',
                'costs_of_sales',
              ]),
            ),
            v.description('The classification of account.'),
            v.metadata({ examples: ['asset'] }),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The code assigned to the account.'),
            v.metadata({ examples: ['453'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        current_balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The current balance of the account.'),
            v.metadata({ examples: [20000] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The description of the account.'),
            v.metadata({ examples: ['Main checking account'] }),
          ),
        ),
        display_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The human readable display ID used when displaying the account'),
            v.metadata({ examples: ['1-12345'] }),
          ),
        ),
        fully_qualified_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The fully qualified name of the account.'),
            v.metadata({ examples: ['Asset.Bank.Checking_Account'] }),
          ),
        ),
        header: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the account is a header or not.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        id: v.optional(IdSchema),
        last_reconciliation_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'Reconciliation Date means the last calendar day of each Reconciliation Period.',
            ),
            v.metadata({ examples: ['2020-09-30'] }),
          ),
        ),
        level: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the account.'),
            v.metadata({ examples: ['Bank account'] }),
          ),
        ),
        nominal_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The nominal code of the ledger account.'),
            v.metadata({ examples: ['N091'], deprecated: true }),
          ),
        ),
        opening_balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The opening balance of the account.'),
            v.metadata({ examples: [75000] }),
          ),
        ),
        parent_account: v.optional(
          v.partial(
            v.object({
              display_id: v.pipe(
                v.string(),
                v.description(
                  'The human readable display ID used when displaying the parent account',
                ),
                v.metadata({ examples: ['1-1100'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The ID of the parent account.'),
                v.metadata({ examples: ['12345'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the parent account.'),
                v.metadata({ examples: ['Bank Accounts'] }),
              ),
            }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive', 'archived'])),
            v.description('The status of the account.'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        sub_account: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the account is a sub account or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        sub_accounts: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  account_sub_name: v.pipe(
                    v.string(),
                    v.description('The name of the sub account.'),
                    v.metadata({ examples: ['Petty Cash'], readOnly: true }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the sub account.'),
                    v.metadata({ examples: ['12345'], readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description('The sub accounts of the account.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        sub_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The sub type of account.'),
            v.metadata({ examples: ['CHECKING_ACCOUNT'] }),
          ),
        ),
        tax_rate: v.optional(LinkedTaxRateSchema),
        tax_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The tax type of the account.'),
            v.metadata({ examples: ['NONE'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The type of account.'),
            v.metadata({ examples: ['bank'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the account is active or not.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        bank_account: v.optional(BankAccountSchema),
        categories: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the category.'),
                    v.metadata({ examples: ['Finance Charges Expense'], readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description('The categories of the account.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        classification: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'asset',
                'equity',
                'expense',
                'liability',
                'revenue',
                'income',
                'other_income',
                'other_expense',
                'costs_of_sales',
              ]),
            ),
            v.description('The classification of account.'),
            v.metadata({ examples: ['asset'] }),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The code assigned to the account.'),
            v.metadata({ examples: ['453'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        current_balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The current balance of the account.'),
            v.metadata({ examples: [20000] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The description of the account.'),
            v.metadata({ examples: ['Main checking account'] }),
          ),
        ),
        display_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The human readable display ID used when displaying the account'),
            v.metadata({ examples: ['1-12345'] }),
          ),
        ),
        fully_qualified_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The fully qualified name of the account.'),
            v.metadata({ examples: ['Asset.Bank.Checking_Account'] }),
          ),
        ),
        header: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the account is a header or not.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        last_reconciliation_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'Reconciliation Date means the last calendar day of each Reconciliation Period.',
            ),
            v.metadata({ examples: ['2020-09-30'] }),
          ),
        ),
        level: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the account.'),
            v.metadata({ examples: ['Bank account'] }),
          ),
        ),
        nominal_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The nominal code of the ledger account.'),
            v.metadata({ examples: ['N091'], deprecated: true }),
          ),
        ),
        opening_balance: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The opening balance of the account.'),
            v.metadata({ examples: [75000] }),
          ),
        ),
        parent_account: v.optional(
          v.partial(
            v.object({
              display_id: v.pipe(
                v.string(),
                v.description(
                  'The human readable display ID used when displaying the parent account',
                ),
                v.metadata({ examples: ['1-1100'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The ID of the parent account.'),
                v.metadata({ examples: ['12345'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the parent account.'),
                v.metadata({ examples: ['Bank Accounts'] }),
              ),
            }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive', 'archived'])),
            v.description('The status of the account.'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        sub_account: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the account is a sub account or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        sub_accounts: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  account_sub_name: v.pipe(
                    v.string(),
                    v.description('The name of the sub account.'),
                    v.metadata({ examples: ['Petty Cash'], readOnly: true }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the sub account.'),
                    v.metadata({ examples: ['12345'], readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description('The sub accounts of the account.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        sub_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The sub type of account.'),
            v.metadata({ examples: ['CHECKING_ACCOUNT'] }),
          ),
        ),
        tax_rate: v.optional(LinkedTaxRateSchema),
        tax_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The tax type of the account.'),
            v.metadata({ examples: ['NONE'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The type of account.'),
            v.metadata({ examples: ['bank'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account: v.optional(LinkedLedgerAccountSchema),
        accounts_receivable_account_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier for the account to allocate payment to.'),
            v.metadata({ examples: ['123456'], deprecated: true }),
          ),
        ),
        accounts_receivable_account_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Type of accounts receivable account.'),
            v.metadata({ examples: ['Account'], deprecated: true }),
          ),
        ),
        allocations: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                  ),
                  v.metadata({ examples: [49.99] }),
                ),
                code: v.pipe(v.string(), v.metadata({ examples: ['N091'], readOnly: true })),
                id: v.pipe(
                  v.string(),
                  v.description(
                    'Unique identifier of entity this payment should be attributed to.',
                  ),
                  v.metadata({ examples: ['123456'] }),
                ),
                type: v.pipe(
                  v.picklist([
                    'invoice',
                    'order',
                    'expense',
                    'credit_memo',
                    'over_payment',
                    'pre_payment',
                  ]),
                  v.description('Type of entity this payment should be attributed to.'),
                ),
              }),
            ),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        customer: v.optional(LinkedCustomerSchema),
        display_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Payment id to be displayed.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        id: v.pipe(
          v.string(),
          v.description('Unique identifier representing the entity'),
          v.metadata({ examples: ['123456'], readOnly: true }),
        ),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional note to be associated with the payment.'),
            v.metadata({ examples: ['Some notes about this payment'] }),
          ),
        ),
        payment_method: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Payment method name'),
            v.metadata({ examples: ['Credit Card'] }),
          ),
        ),
        payment_method_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier for the payment method.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        payment_method_reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional reference message returned by payment method on processing'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        reconciled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Payment has been reconciled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional payment reference message ie: Debit remittance detail.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['authorised', 'paid', 'voided', 'deleted']),
            v.description('Status of payment'),
            v.metadata({ examples: ['authorised'] }),
          ),
        ),
        supplier: v.optional(LinkedSupplierSchema),
        total_amount: v.pipe(
          v.number(),
          v.description('Amount of payment'),
          v.metadata({ examples: [49.99] }),
        ),
        transaction_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD'),
          v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'accounts_receivable',
              'accounts_payable',
              'accounts_receivable_credit',
              'accounts_payable_credit',
              'accounts_receivable_overpayment',
              'accounts_payable_overpayment',
              'accounts_receivable_prepayment',
              'accounts_payable_prepayment',
            ]),
            v.description('Type of payment'),
            v.metadata({ examples: ['accounts_receivable'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account: v.optional(LinkedLedgerAccountSchema),
        accounts_receivable_account_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier for the account to allocate payment to.'),
            v.metadata({ examples: ['123456'], deprecated: true }),
          ),
        ),
        accounts_receivable_account_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Type of accounts receivable account.'),
            v.metadata({ examples: ['Account'], deprecated: true }),
          ),
        ),
        allocations: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                  ),
                  v.metadata({ examples: [49.99] }),
                ),
                code: v.pipe(v.string(), v.metadata({ examples: ['N091'], readOnly: true })),
                id: v.pipe(
                  v.string(),
                  v.description(
                    'Unique identifier of entity this payment should be attributed to.',
                  ),
                  v.metadata({ examples: ['123456'] }),
                ),
                type: v.pipe(
                  v.picklist([
                    'invoice',
                    'order',
                    'expense',
                    'credit_memo',
                    'over_payment',
                    'pre_payment',
                  ]),
                  v.description('Type of entity this payment should be attributed to.'),
                ),
              }),
            ),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        currency_rate: v.optional(CurrencyRateSchema),
        customer: v.optional(LinkedCustomerSchema),
        display_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Payment id to be displayed.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional note to be associated with the payment.'),
            v.metadata({ examples: ['Some notes about this payment'] }),
          ),
        ),
        payment_method: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Payment method name'),
            v.metadata({ examples: ['Credit Card'] }),
          ),
        ),
        payment_method_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier for the payment method.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        payment_method_reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional reference message returned by payment method on processing'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        reconciled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Payment has been reconciled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional payment reference message ie: Debit remittance detail.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['authorised', 'paid', 'voided', 'deleted']),
            v.description('Status of payment'),
            v.metadata({ examples: ['authorised'] }),
          ),
        ),
        supplier: v.optional(LinkedSupplierSchema),
        total_amount: v.pipe(
          v.number(),
          v.description('Amount of payment'),
          v.metadata({ examples: [49.99] }),
        ),
        transaction_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD'),
          v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'accounts_receivable',
              'accounts_payable',
              'accounts_receivable_credit',
              'accounts_payable_credit',
              'accounts_receivable_overpayment',
              'accounts_payable_overpayment',
              'accounts_receivable_prepayment',
              'accounts_payable_prepayment',
            ]),
            v.description('Type of payment'),
            v.metadata({ examples: ['accounts_receivable'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filter: v.optional(ProfitAndLossFilterSchema),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(SuppliersFilterSchema),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account: v.optional(LinkedLedgerAccountSchema),
        addresses: v.optional(v.array(AddressSchema)),
        bank_accounts: v.optional(v.array(BankAccountSchema)),
        company_name: v.optional(CompanyNameSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        display_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display ID'),
            v.metadata({ examples: ['EMP00101'] }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display name'),
            v.metadata({ examples: ['Windsurf Shop'] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        emails: v.optional(v.array(EmailSchema)),
        first_name: v.optional(FirstNameSchema),
        id: IdSchema,
        individual: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Is this an individual or business supplier'),
            v.metadata({ examples: [true] }),
          ),
        ),
        last_name: v.optional(LastNameSchema),
        middle_name: v.optional(MiddleNameSchema),
        notes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Some notes about this supplier'),
            v.metadata({ examples: ['Some notes about this supplier'] }),
          ),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(
              v.picklist(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown']),
            ),
            v.description('Supplier status'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        suffix: v.optional(SuffixSchema),
        tax_number: v.optional(TaxNumberSchema),
        tax_rate: v.optional(LinkedTaxRateSchema),
        title: v.optional(TitleSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        websites: v.optional(v.array(WebsiteSchema)),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account: v.optional(LinkedLedgerAccountSchema),
        addresses: v.optional(v.array(AddressSchema)),
        bank_accounts: v.optional(v.array(BankAccountSchema)),
        company_name: v.optional(CompanyNameSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        display_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display ID'),
            v.metadata({ examples: ['EMP00101'] }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Display name'),
            v.metadata({ examples: ['Windsurf Shop'] }),
          ),
        ),
        downstream_id: v.optional(DownstreamIdSchema),
        emails: v.optional(v.array(EmailSchema)),
        first_name: v.optional(FirstNameSchema),
        individual: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Is this an individual or business supplier'),
            v.metadata({ examples: [true] }),
          ),
        ),
        last_name: v.optional(LastNameSchema),
        middle_name: v.optional(MiddleNameSchema),
        notes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Some notes about this supplier'),
            v.metadata({ examples: ['Some notes about this supplier'] }),
          ),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(
              v.picklist(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown']),
            ),
            v.description('Supplier status'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        suffix: v.optional(SuffixSchema),
        tax_number: v.optional(TaxNumberSchema),
        tax_rate: v.optional(LinkedTaxRateSchema),
        title: v.optional(TitleSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        websites: v.optional(v.array(WebsiteSchema)),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(TaxRatesFilterSchema),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Tax code assigned to identify this tax rate.'),
            v.metadata({ examples: ['ABN'] }),
          ),
        ),
        components: v.optional(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  compound: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
                  id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['10'] })),
                  name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.metadata({ examples: ['GST'] }),
                  ),
                  rate: v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
                }),
              ),
            ),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Description of tax rate'),
            v.metadata({ examples: ['Reduced rate GST Purchases'] }),
          ),
        ),
        effective_tax_rate: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Effective tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('ID assigned to identify this tax rate.'),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Name assigned to identify this tax rate.'),
            v.metadata({ examples: ['GST on Purchases'] }),
          ),
        ),
        original_tax_rate_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        report_tax_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Report Tax type to aggregate tax collected or paid for reporting purposes',
            ),
            v.metadata({ examples: ['NONE'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive', 'archived'])),
            v.description('Tax rate status'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        tax_payable_account_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier for the account for tax collected.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        tax_remitted_account_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier for the account for tax remitted.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        total_tax_rate: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Not compounded sum of the components of a tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Tax type used to indicate the source of tax collected or paid'),
            v.metadata({ examples: ['NONE'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Tax code assigned to identify this tax rate.'),
            v.metadata({ examples: ['ABN'] }),
          ),
        ),
        components: v.optional(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  compound: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
                  id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['10'] })),
                  name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.metadata({ examples: ['GST'] }),
                  ),
                  rate: v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
                }),
              ),
            ),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Description of tax rate'),
            v.metadata({ examples: ['Reduced rate GST Purchases'] }),
          ),
        ),
        effective_tax_rate: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Effective tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Name assigned to identify this tax rate.'),
            v.metadata({ examples: ['GST on Purchases'] }),
          ),
        ),
        original_tax_rate_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        report_tax_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Report Tax type to aggregate tax collected or paid for reporting purposes',
            ),
            v.metadata({ examples: ['NONE'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive', 'archived'])),
            v.description('Tax rate status'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        tax_payable_account_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier for the account for tax collected.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        tax_remitted_account_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier for the account for tax remitted.'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        total_tax_rate: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Not compounded sum of the components of a tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Tax type used to indicate the source of tax collected or paid'),
            v.metadata({ examples: ['NONE'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateTaxRateResponseSchema),
}
