import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getAccountingBalanceSheet = os
  .route({
    method: 'GET',
    path: '/accounting/balance-sheet',
    tags: ['Balance Sheet'],
    summary: 'Get BalanceSheet',
    description: 'Get BalanceSheet',
    successDescription: 'BalanceSheet',
  })
  .input(
    type({
      'pass_through?': PassThroughQuerySchema,
      'filter?': BalanceSheetFilterSchema,
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetBalanceSheetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingBills = os
  .route({
    method: 'GET',
    path: '/accounting/bills',
    tags: ['Bills'],
    summary: 'List Bills',
    description: 'List Bills',
    successDescription: 'Bills',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': BillsSortSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetBillsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingBills = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'balance?': type('number | null').describe('Balance of bill due.'),
      'bill_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Date bill was issued - YYYY-MM-DD.'),
      'bill_number?': type('string | null'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'deposit?': type('number | null').describe('Amount of deposit made to this bill.'),
      'downstream_id?': DownstreamIdSchema,
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
      ),
      'id?': IdSchema,
      'ledger_account?': LinkedLedgerAccountSchema,
      'line_items?': type(BillLineItemSchema).array(),
      'notes?': type('string | null'),
      'paid_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
        ),
      'po_number?': type('string | null').describe(
        'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
      ),
      'reference?': type('string | null').describe('Optional bill reference.'),
      'row_version?': RowVersionSchema,
      'status?': type(
        "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
      ).describe('Invoice status'),
      'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
      'supplier?': LinkedSupplierSchema,
      'tax_code?': type('string | null').describe(
        'Applicable tax id/code override if tax is not supplied on a line item basis.',
      ),
      'tax_inclusive?': TaxInclusiveSchema,
      'terms?': type('string | null').describe('Terms of payment.'),
      'total?': type('number | null').describe('Total amount of bill, including tax.'),
      'total_tax?': type('number | null').describe('Total tax amount applied to this bill.'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(CreateBillResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingBillsId = os
  .route({
    method: 'GET',
    path: '/accounting/bills/{id}',
    tags: ['Bills'],
    summary: 'Get Bill',
    description: 'Get Bill',
    successDescription: 'Bill',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetBillResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingBillsId = os
  .route({
    method: 'DELETE',
    path: '/accounting/bills/{id}',
    tags: ['Bills'],
    summary: 'Delete Bill',
    description: 'Delete Bill',
    successDescription: 'Bill deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteBillResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingBillsId = os
  .route({
    method: 'PATCH',
    path: '/accounting/bills/{id}',
    tags: ['Bills'],
    summary: 'Update Bill',
    description: 'Update Bill',
    successDescription: 'Bill Updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'balance?': type('number | null').describe('Balance of bill due.'),
      'bill_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Date bill was issued - YYYY-MM-DD.'),
      'bill_number?': type('string | null'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'deposit?': type('number | null').describe('Amount of deposit made to this bill.'),
      'downstream_id?': DownstreamIdSchema,
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
      ),
      'ledger_account?': LinkedLedgerAccountSchema,
      'line_items?': type(BillLineItemSchema).array(),
      'notes?': type('string | null'),
      'paid_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
        ),
      'po_number?': type('string | null').describe(
        'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
      ),
      'reference?': type('string | null').describe('Optional bill reference.'),
      'row_version?': RowVersionSchema,
      'status?': type(
        "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
      ).describe('Invoice status'),
      'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
      'supplier?': LinkedSupplierSchema,
      'tax_code?': type('string | null').describe(
        'Applicable tax id/code override if tax is not supplied on a line item basis.',
      ),
      'tax_inclusive?': TaxInclusiveSchema,
      'terms?': type('string | null').describe('Terms of payment.'),
      'total?': type('number | null').describe('Total amount of bill, including tax.'),
      'total_tax?': type('number | null').describe('Total tax amount applied to this bill.'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(UpdateBillResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCompanyInfo = os
  .route({
    method: 'GET',
    path: '/accounting/company-info',
    tags: ['Company Info'],
    summary: 'Get company info',
    description: 'Get company info',
    successDescription: 'CompanyInfo',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetCompanyInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCreditNotes = os
  .route({
    method: 'GET',
    path: '/accounting/credit-notes',
    tags: ['Credit Notes'],
    summary: 'List Credit Notes',
    description: 'List Credit Notes',
    successDescription: 'Credit Notes',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetCreditNotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCreditNotes = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account?': LinkedLedgerAccountSchema,
      'allocations?': type(
        type({
          'amount?': type('number | null').describe(
            'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
          ),
          'code?': 'string',
          'id?': type('string').describe(
            'Unique identifier of entity this payment should be attributed to.',
          ),
          'type?': type(
            "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
          ).describe('Type of entity this payment should be attributed to.'),
        }),
      ).array(),
      'balance?': type('number | null').describe(
        'The balance reflecting any payments made against the transaction.',
      ),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'customer?': LinkedCustomerSchema,
      'date_issued?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD'),
      'date_paid?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD'),
      id: type('string').describe('Unique identifier representing the entity'),
      'line_items?': type(InvoiceLineItemSchema).array(),
      'note?': type('string | null').describe(
        'Optional note to be associated with the credit note.',
      ),
      'number?': type('string | null').describe('Credit note number.'),
      'reference?': type('string | null').describe(
        'Optional reference message ie: Debit remittance detail.',
      ),
      'remaining_credit?': type('number | null').describe(
        'Indicates the total credit amount still available to apply towards the payment.',
      ),
      'row_version?': RowVersionSchema,
      'status?': type("'draft' | 'authorised' | 'paid' | 'voided' | 'deleted'").describe(
        'Status of credit notes',
      ),
      'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
      'tax_code?': type('string | null').describe(
        'Applicable tax id/code override if tax is not supplied on a line item basis.',
      ),
      'tax_inclusive?': TaxInclusiveSchema,
      'terms?': type('string | null').describe(
        'Optional terms to be associated with the credit note.',
      ),
      total_amount: type('number').describe('Amount of transaction'),
      'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
      'type?': type("'accounts_receivable_credit' | 'accounts_payable_credit'").describe(
        'Type of payment',
      ),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(CreateCreditNoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCreditNotesId = os
  .route({
    method: 'GET',
    path: '/accounting/credit-notes/{id}',
    tags: ['Credit Notes'],
    summary: 'Get Credit Note',
    description: 'Get Credit Note',
    successDescription: 'Credit Note',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetCreditNoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingCreditNotesId = os
  .route({
    method: 'DELETE',
    path: '/accounting/credit-notes/{id}',
    tags: ['Credit Notes'],
    summary: 'Delete Credit Note',
    description: 'Delete Credit Note',
    successDescription: 'Credit Note deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteCreditNoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingCreditNotesId = os
  .route({
    method: 'PATCH',
    path: '/accounting/credit-notes/{id}',
    tags: ['Credit Notes'],
    summary: 'Update Credit Note',
    description: 'Update Credit Note',
    successDescription: 'Credit Note updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account?': LinkedLedgerAccountSchema,
      'allocations?': type(
        type({
          'amount?': type('number | null').describe(
            'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
          ),
          'code?': 'string',
          'id?': type('string').describe(
            'Unique identifier of entity this payment should be attributed to.',
          ),
          'type?': type(
            "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
          ).describe('Type of entity this payment should be attributed to.'),
        }),
      ).array(),
      'balance?': type('number | null').describe(
        'The balance reflecting any payments made against the transaction.',
      ),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'customer?': LinkedCustomerSchema,
      'date_issued?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD'),
      'date_paid?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD'),
      'line_items?': type(InvoiceLineItemSchema).array(),
      'note?': type('string | null').describe(
        'Optional note to be associated with the credit note.',
      ),
      'number?': type('string | null').describe('Credit note number.'),
      'reference?': type('string | null').describe(
        'Optional reference message ie: Debit remittance detail.',
      ),
      'remaining_credit?': type('number | null').describe(
        'Indicates the total credit amount still available to apply towards the payment.',
      ),
      'row_version?': RowVersionSchema,
      'status?': type("'draft' | 'authorised' | 'paid' | 'voided' | 'deleted'").describe(
        'Status of credit notes',
      ),
      'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
      'tax_code?': type('string | null').describe(
        'Applicable tax id/code override if tax is not supplied on a line item basis.',
      ),
      'tax_inclusive?': TaxInclusiveSchema,
      'terms?': type('string | null').describe(
        'Optional terms to be associated with the credit note.',
      ),
      total_amount: type('number').describe('Amount of transaction'),
      'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
      'type?': type("'accounts_receivable_credit' | 'accounts_payable_credit'").describe(
        'Type of payment',
      ),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(UpdateCreditNoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCustomers = os
  .route({
    method: 'GET',
    path: '/accounting/customers',
    tags: ['Customers'],
    summary: 'List Customers',
    description: 'List Customers',
    successDescription: 'Customers',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': CustomersFilterSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetCustomersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCustomers = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account?': LinkedLedgerAccountSchema,
      'addresses?': type(AddressSchema).array(),
      'bank_accounts?': type(BankAccountSchema).array(),
      'company_name?': CompanyNameSchema,
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'display_id?': type('string | null').describe('Display ID'),
      'display_name?': type('string | null').describe('Display name'),
      'downstream_id?': DownstreamIdSchema,
      'emails?': type(EmailSchema).array(),
      'first_name?': FirstNameSchema,
      id: IdSchema,
      'individual?': type('boolean | null').describe('Is this an individual or business customer'),
      'last_name?': LastNameSchema,
      'middle_name?': MiddleNameSchema,
      'notes?': type('string | null').describe('Some notes about this customer'),
      'parent?': LinkedParentCustomerSchema,
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'project?': type('boolean | null').describe('If true, indicates this is a Project.'),
      'row_version?': RowVersionSchema,
      'status?': type(
        "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
      ).describe('Customer status'),
      'suffix?': SuffixSchema,
      'tax_number?': TaxNumberSchema,
      'tax_rate?': LinkedTaxRateSchema,
      'title?': TitleSchema,
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(CreateCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCustomersId = os
  .route({
    method: 'GET',
    path: '/accounting/customers/{id}',
    tags: ['Customers'],
    summary: 'Get Customer',
    description: 'Get Customer',
    successDescription: 'Customer',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingCustomersId = os
  .route({
    method: 'DELETE',
    path: '/accounting/customers/{id}',
    tags: ['Customers'],
    summary: 'Delete Customer',
    description: 'Delete Customer',
    successDescription: 'Customers',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingCustomersId = os
  .route({
    method: 'PATCH',
    path: '/accounting/customers/{id}',
    tags: ['Customers'],
    summary: 'Update Customer',
    description: 'Update Customer',
    successDescription: 'Customers',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account?': LinkedLedgerAccountSchema,
      'addresses?': type(AddressSchema).array(),
      'bank_accounts?': type(BankAccountSchema).array(),
      'company_name?': CompanyNameSchema,
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'display_id?': type('string | null').describe('Display ID'),
      'display_name?': type('string | null').describe('Display name'),
      'downstream_id?': DownstreamIdSchema,
      'emails?': type(EmailSchema).array(),
      'first_name?': FirstNameSchema,
      'individual?': type('boolean | null').describe('Is this an individual or business customer'),
      'last_name?': LastNameSchema,
      'middle_name?': MiddleNameSchema,
      'notes?': type('string | null').describe('Some notes about this customer'),
      'parent?': LinkedParentCustomerSchema,
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'project?': type('boolean | null').describe('If true, indicates this is a Project.'),
      'row_version?': RowVersionSchema,
      'status?': type(
        "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
      ).describe('Customer status'),
      'suffix?': SuffixSchema,
      'tax_number?': TaxNumberSchema,
      'tax_rate?': LinkedTaxRateSchema,
      'title?': TitleSchema,
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(UpdateCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingInvoiceItems = os
  .route({
    method: 'GET',
    path: '/accounting/invoice-items',
    tags: ['Invoice Items'],
    summary: 'List Invoice Items',
    description: 'List Invoice Items',
    successDescription: 'InvoiceItems',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': InvoiceItemsFilterSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetInvoiceItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingInvoiceItems = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': ActiveSchema,
      'asset_account?': LinkedLedgerAccountSchema,
      'code?': type('string | null').describe('User defined item code'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': type('string | null').describe('A short description of the item'),
      'expense_account?': LinkedLedgerAccountSchema,
      'id?': type('string').describe('The ID of the item.'),
      'income_account?': LinkedLedgerAccountSchema,
      'inventory_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('The date of opening balance if inventory item is tracked - YYYY-MM-DD.'),
      'name?': type('string | null').describe('Item name'),
      'purchase_details?': type({
        'tax_inclusive?': TaxInclusiveSchema,
        'tax_rate?': LinkedTaxRateSchema,
        'unit_of_measure?': UnitOfMeasureSchema,
        'unit_price?': UnitPriceSchema,
      }),
      'purchased?': type('boolean | null').describe('Item is available for purchase transactions'),
      'quantity?': QuantitySchema,
      'row_version?': RowVersionSchema,
      'sales_details?': type({
        'tax_inclusive?': TaxInclusiveSchema,
        'tax_rate?': LinkedTaxRateSchema,
        'unit_of_measure?': UnitOfMeasureSchema,
        'unit_price?': UnitPriceSchema,
      }),
      'sold?': type('boolean | null').describe('Item will be available on sales transactions'),
      'taxable?': type('boolean | null').describe(
        'If true, transactions for this item are taxable',
      ),
      'tracked?': type('boolean | null').describe('Item is inventoried'),
      'type?': type("'inventory' | 'service' | 'other' | null").describe('Item type'),
      'unit_price?': UnitPriceSchema,
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(CreateInvoiceItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingInvoiceItemsId = os
  .route({
    method: 'GET',
    path: '/accounting/invoice-items/{id}',
    tags: ['Invoice Items'],
    summary: 'Get Invoice Item',
    description: 'Get Invoice Item',
    successDescription: 'InvoiceItems',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetInvoiceItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingInvoiceItemsId = os
  .route({
    method: 'DELETE',
    path: '/accounting/invoice-items/{id}',
    tags: ['Invoice Items'],
    summary: 'Delete Invoice Item',
    description: 'Delete Invoice Item',
    successDescription: 'InvoiceItems',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteTaxRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingInvoiceItemsId = os
  .route({
    method: 'PATCH',
    path: '/accounting/invoice-items/{id}',
    tags: ['Invoice Items'],
    summary: 'Update Invoice Item',
    description: 'Update Invoice Item',
    successDescription: 'InvoiceItems',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': ActiveSchema,
      'asset_account?': LinkedLedgerAccountSchema,
      'code?': type('string | null').describe('User defined item code'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': type('string | null').describe('A short description of the item'),
      'expense_account?': LinkedLedgerAccountSchema,
      'income_account?': LinkedLedgerAccountSchema,
      'inventory_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('The date of opening balance if inventory item is tracked - YYYY-MM-DD.'),
      'name?': type('string | null').describe('Item name'),
      'purchase_details?': type({
        'tax_inclusive?': TaxInclusiveSchema,
        'tax_rate?': LinkedTaxRateSchema,
        'unit_of_measure?': UnitOfMeasureSchema,
        'unit_price?': UnitPriceSchema,
      }),
      'purchased?': type('boolean | null').describe('Item is available for purchase transactions'),
      'quantity?': QuantitySchema,
      'row_version?': RowVersionSchema,
      'sales_details?': type({
        'tax_inclusive?': TaxInclusiveSchema,
        'tax_rate?': LinkedTaxRateSchema,
        'unit_of_measure?': UnitOfMeasureSchema,
        'unit_price?': UnitPriceSchema,
      }),
      'sold?': type('boolean | null').describe('Item will be available on sales transactions'),
      'taxable?': type('boolean | null').describe(
        'If true, transactions for this item are taxable',
      ),
      'tracked?': type('boolean | null').describe('Item is inventoried'),
      'type?': type("'inventory' | 'service' | 'other' | null").describe('Item type'),
      'unit_price?': UnitPriceSchema,
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(UpdateInvoiceItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingInvoices = os
  .route({
    method: 'GET',
    path: '/accounting/invoices',
    tags: ['Invoices'],
    summary: 'List Invoices',
    description: 'List Invoices',
    successDescription: 'Invoices',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': InvoicesSortSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetInvoicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingInvoices = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'balance?': type('number | null').describe('Balance of invoice due.'),
      'billing_address?': AddressSchema,
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'customer?': LinkedCustomerSchema,
      'customer_memo?': type('string | null').describe('Customer memo'),
      'deposit?': type('number | null').describe('Amount of deposit made to this invoice.'),
      'discount_amount?': type('number | null').describe(
        'Discount amount applied to this invoice.',
      ),
      'discount_percentage?': type('number | null').describe(
        'Discount percentage applied to this invoice.',
      ),
      'downstream_id?': DownstreamIdSchema,
      'due_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
        ),
      'id?': IdSchema,
      'invoice_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('Date invoice was issued - YYYY-MM-DD.'),
      'invoice_sent?': type('boolean').describe('Invoice sent to contact/customer.'),
      'line_items?': type(InvoiceLineItemSchema).array(),
      'number?': type('string | null').describe('Invoice number.'),
      'po_number?': type('string | null').describe(
        'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
      ),
      'reference?': type('string | null').describe('Optional invoice reference.'),
      'row_version?': RowVersionSchema,
      'shipping_address?': AddressSchema,
      'source_document_url?': type('string | null').describe(
        "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
      ),
      'status?': type(
        "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
      ).describe('Invoice status'),
      'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
      'tax_code?': type('string | null').describe(
        'Applicable tax id/code override if tax is not supplied on a line item basis.',
      ),
      'tax_inclusive?': TaxInclusiveSchema,
      'template_id?': type('string | null').describe('Optional invoice template'),
      'terms?': type('string | null').describe('Terms of payment.'),
      'total?': type('number | null').describe('Total amount of invoice, including tax.'),
      'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
      'type?': type(
        "'standard' | 'credit' | 'service' | 'product' | 'supplier' | 'other' | null",
      ).describe('Invoice type'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(CreateInvoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingInvoicesId = os
  .route({
    method: 'GET',
    path: '/accounting/invoices/{id}',
    tags: ['Invoices'],
    summary: 'Get Invoice',
    description: 'Get Invoice',
    successDescription: 'Invoice',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetInvoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingInvoicesId = os
  .route({
    method: 'DELETE',
    path: '/accounting/invoices/{id}',
    tags: ['Invoices'],
    summary: 'Delete Invoice',
    description: 'Delete Invoice',
    successDescription: 'Invoice deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteInvoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingInvoicesId = os
  .route({
    method: 'PATCH',
    path: '/accounting/invoices/{id}',
    tags: ['Invoices'],
    summary: 'Update Invoice',
    description: 'Update Invoice',
    successDescription: 'Invoice updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'balance?': type('number | null').describe('Balance of invoice due.'),
      'billing_address?': AddressSchema,
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'customer?': LinkedCustomerSchema,
      'customer_memo?': type('string | null').describe('Customer memo'),
      'deposit?': type('number | null').describe('Amount of deposit made to this invoice.'),
      'discount_amount?': type('number | null').describe(
        'Discount amount applied to this invoice.',
      ),
      'discount_percentage?': type('number | null').describe(
        'Discount percentage applied to this invoice.',
      ),
      'downstream_id?': DownstreamIdSchema,
      'due_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
        ),
      'invoice_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('Date invoice was issued - YYYY-MM-DD.'),
      'invoice_sent?': type('boolean').describe('Invoice sent to contact/customer.'),
      'line_items?': type(InvoiceLineItemSchema).array(),
      'number?': type('string | null').describe('Invoice number.'),
      'po_number?': type('string | null').describe(
        'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
      ),
      'reference?': type('string | null').describe('Optional invoice reference.'),
      'row_version?': RowVersionSchema,
      'shipping_address?': AddressSchema,
      'source_document_url?': type('string | null').describe(
        "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
      ),
      'status?': type(
        "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
      ).describe('Invoice status'),
      'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
      'tax_code?': type('string | null').describe(
        'Applicable tax id/code override if tax is not supplied on a line item basis.',
      ),
      'tax_inclusive?': TaxInclusiveSchema,
      'template_id?': type('string | null').describe('Optional invoice template'),
      'terms?': type('string | null').describe('Terms of payment.'),
      'total?': type('number | null').describe('Total amount of invoice, including tax.'),
      'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
      'type?': type(
        "'standard' | 'credit' | 'service' | 'product' | 'supplier' | 'other' | null",
      ).describe('Invoice type'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(UpdateInvoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingJournalEntries = os
  .route({
    method: 'GET',
    path: '/accounting/journal-entries',
    tags: ['Journal Entries'],
    summary: 'List Journal Entries',
    description: 'List Journal Entries',
    successDescription: 'JournalEntry',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetJournalEntriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingJournalEntries = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'id?': IdSchema,
      'journal_symbol?': type('string | null').describe(
        'Journal symbol of the entry. For example IND for indirect costs',
      ),
      'line_items?': type(type(JournalEntryLineItemSchema).array())
        .and(type('unknown[] >= 2'))
        .describe('Requires a minimum of 2 line items that sum to 0'),
      'memo?': type('string | null').describe('Reference for the journal entry.'),
      'posted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
      ),
      'row_version?': RowVersionSchema,
      'title?': type('string | null').describe('Journal entry title'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(CreateJournalEntryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingJournalEntriesId = os
  .route({
    method: 'GET',
    path: '/accounting/journal-entries/{id}',
    tags: ['Journal Entries'],
    summary: 'Get Journal Entry',
    description: 'Get Journal Entry',
    successDescription: 'JournalEntries',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetJournalEntryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingJournalEntriesId = os
  .route({
    method: 'DELETE',
    path: '/accounting/journal-entries/{id}',
    tags: ['Journal Entries'],
    summary: 'Delete Journal Entry',
    description: 'Delete Journal Entry',
    successDescription: 'JournalEntries',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteJournalEntryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingJournalEntriesId = os
  .route({
    method: 'PATCH',
    path: '/accounting/journal-entries/{id}',
    tags: ['Journal Entries'],
    summary: 'Update Journal Entry',
    description: 'Update Journal Entry',
    successDescription: 'JournalEntries',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'journal_symbol?': type('string | null').describe(
        'Journal symbol of the entry. For example IND for indirect costs',
      ),
      'line_items?': type(type(JournalEntryLineItemSchema).array())
        .and(type('unknown[] >= 2'))
        .describe('Requires a minimum of 2 line items that sum to 0'),
      'memo?': type('string | null').describe('Reference for the journal entry.'),
      'posted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
      ),
      'row_version?': RowVersionSchema,
      'title?': type('string | null').describe('Journal entry title'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(UpdateJournalEntryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingLedgerAccounts = os
  .route({
    method: 'GET',
    path: '/accounting/ledger-accounts',
    tags: ['Ledger Accounts'],
    summary: 'List Ledger Accounts',
    description: 'List Ledger Accounts',
    successDescription: 'LedgerAccounts',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetLedgerAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingLedgerAccounts = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type('boolean | null').describe('Whether the account is active or not.'),
      'bank_account?': BankAccountSchema,
      'categories?': type(
        type({ 'id?': 'string', 'name?': type('string').describe('The name of the category.') }),
      )
        .array()
        .describe('The categories of the account.'),
      'classification?': type(
        "'asset' | 'equity' | 'expense' | 'liability' | 'revenue' | 'income' | 'other_income' | 'other_expense' | 'costs_of_sales' | null",
      ).describe('The classification of account.'),
      'code?': type('string | null').describe('The code assigned to the account.'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'current_balance?': type('number | null').describe('The current balance of the account.'),
      'description?': type('string | null').describe('The description of the account.'),
      'display_id?': type('string').describe(
        'The human readable display ID used when displaying the account',
      ),
      'fully_qualified_name?': type('string | null').describe(
        'The fully qualified name of the account.',
      ),
      'header?': type('boolean | null').describe('Whether the account is a header or not.'),
      'id?': IdSchema,
      'last_reconciliation_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('Reconciliation Date means the last calendar day of each Reconciliation Period.'),
      'level?': type('number | null'),
      'name?': type('string | null').describe('The name of the account.'),
      'nominal_code?': type('string | null').describe('The nominal code of the ledger account.'),
      'opening_balance?': type('number | null').describe('The opening balance of the account.'),
      'parent_account?': type({
        'display_id?': type('string').describe(
          'The human readable display ID used when displaying the parent account',
        ),
        'id?': type('string').describe('The ID of the parent account.'),
        'name?': type('string').describe('The name of the parent account.'),
      }),
      'row_version?': RowVersionSchema,
      'status?': type("'active' | 'inactive' | 'archived' | null").describe(
        'The status of the account.',
      ),
      'sub_account?': type('boolean | null').describe(
        'Whether the account is a sub account or not.',
      ),
      'sub_accounts?': type(
        type({
          'account_sub_name?': type('string').describe('The name of the sub account.'),
          'id?': type('string').describe('The ID of the sub account.'),
        }),
      )
        .array()
        .describe('The sub accounts of the account.'),
      'sub_type?': type('string | null').describe('The sub type of account.'),
      'tax_rate?': LinkedTaxRateSchema,
      'tax_type?': type('string | null').describe('The tax type of the account.'),
      'type?': type
        .enumerated(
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
        )
        .describe('The type of account.'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(CreateLedgerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingLedgerAccountsId = os
  .route({
    method: 'GET',
    path: '/accounting/ledger-accounts/{id}',
    tags: ['Ledger Accounts'],
    summary: 'Get Ledger Account',
    description: 'Get Ledger Account',
    successDescription: 'LedgerAccount',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetLedgerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingLedgerAccountsId = os
  .route({
    method: 'DELETE',
    path: '/accounting/ledger-accounts/{id}',
    tags: ['Ledger Accounts'],
    summary: 'Delete Ledger Account',
    description: 'Delete Ledger Account',
    successDescription: 'LedgerAccount deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteLedgerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingLedgerAccountsId = os
  .route({
    method: 'PATCH',
    path: '/accounting/ledger-accounts/{id}',
    tags: ['Ledger Accounts'],
    summary: 'Update Ledger Account',
    description: 'Update Ledger Account',
    successDescription: 'LedgerAccount updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type('boolean | null').describe('Whether the account is active or not.'),
      'bank_account?': BankAccountSchema,
      'categories?': type(
        type({ 'id?': 'string', 'name?': type('string').describe('The name of the category.') }),
      )
        .array()
        .describe('The categories of the account.'),
      'classification?': type(
        "'asset' | 'equity' | 'expense' | 'liability' | 'revenue' | 'income' | 'other_income' | 'other_expense' | 'costs_of_sales' | null",
      ).describe('The classification of account.'),
      'code?': type('string | null').describe('The code assigned to the account.'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'current_balance?': type('number | null').describe('The current balance of the account.'),
      'description?': type('string | null').describe('The description of the account.'),
      'display_id?': type('string').describe(
        'The human readable display ID used when displaying the account',
      ),
      'fully_qualified_name?': type('string | null').describe(
        'The fully qualified name of the account.',
      ),
      'header?': type('boolean | null').describe('Whether the account is a header or not.'),
      'last_reconciliation_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('Reconciliation Date means the last calendar day of each Reconciliation Period.'),
      'level?': type('number | null'),
      'name?': type('string | null').describe('The name of the account.'),
      'nominal_code?': type('string | null').describe('The nominal code of the ledger account.'),
      'opening_balance?': type('number | null').describe('The opening balance of the account.'),
      'parent_account?': type({
        'display_id?': type('string').describe(
          'The human readable display ID used when displaying the parent account',
        ),
        'id?': type('string').describe('The ID of the parent account.'),
        'name?': type('string').describe('The name of the parent account.'),
      }),
      'row_version?': RowVersionSchema,
      'status?': type("'active' | 'inactive' | 'archived' | null").describe(
        'The status of the account.',
      ),
      'sub_account?': type('boolean | null').describe(
        'Whether the account is a sub account or not.',
      ),
      'sub_accounts?': type(
        type({
          'account_sub_name?': type('string').describe('The name of the sub account.'),
          'id?': type('string').describe('The ID of the sub account.'),
        }),
      )
        .array()
        .describe('The sub accounts of the account.'),
      'sub_type?': type('string | null').describe('The sub type of account.'),
      'tax_rate?': LinkedTaxRateSchema,
      'tax_type?': type('string | null').describe('The tax type of the account.'),
      'type?': type
        .enumerated(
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
        )
        .describe('The type of account.'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(UpdateLedgerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingPayments = os
  .route({
    method: 'GET',
    path: '/accounting/payments',
    tags: ['Payments'],
    summary: 'List Payments',
    description: 'List Payments',
    successDescription: 'Payments',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetPaymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingPayments = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account?': LinkedLedgerAccountSchema,
      'accounts_receivable_account_id?': type('string | null').describe(
        'Unique identifier for the account to allocate payment to.',
      ),
      'accounts_receivable_account_type?': type('string | null').describe(
        'Type of accounts receivable account.',
      ),
      'allocations?': type(
        type({
          'amount?': type('number | null').describe(
            'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
          ),
          'code?': 'string',
          'id?': type('string').describe(
            'Unique identifier of entity this payment should be attributed to.',
          ),
          'type?': type(
            "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
          ).describe('Type of entity this payment should be attributed to.'),
        }),
      ).array(),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'customer?': LinkedCustomerSchema,
      'display_id?': type('string | null').describe('Payment id to be displayed.'),
      'downstream_id?': DownstreamIdSchema,
      id: type('string').describe('Unique identifier representing the entity'),
      'note?': type('string | null').describe('Optional note to be associated with the payment.'),
      'payment_method?': type('string | null').describe('Payment method name'),
      'payment_method_id?': type('string | null').describe(
        'Unique identifier for the payment method.',
      ),
      'payment_method_reference?': type('string | null').describe(
        'Optional reference message returned by payment method on processing',
      ),
      'reconciled?': type('boolean').describe('Payment has been reconciled'),
      'reference?': type('string | null').describe(
        'Optional payment reference message ie: Debit remittance detail.',
      ),
      'row_version?': RowVersionSchema,
      'status?': type("'authorised' | 'paid' | 'voided' | 'deleted'").describe('Status of payment'),
      'supplier?': LinkedSupplierSchema,
      total_amount: type('number').describe('Amount of payment'),
      transaction_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD'),
      'type?': type(
        "'accounts_receivable' | 'accounts_payable' | 'accounts_receivable_credit' | 'accounts_payable_credit' | 'accounts_receivable_overpayment' | 'accounts_payable_overpayment' | 'accounts_receivable_prepayment' | 'accounts_payable_prepayment'",
      ).describe('Type of payment'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(CreatePaymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingPaymentsId = os
  .route({
    method: 'GET',
    path: '/accounting/payments/{id}',
    tags: ['Payments'],
    summary: 'Get Payment',
    description: 'Get Payment',
    successDescription: 'Payment',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetPaymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingPaymentsId = os
  .route({
    method: 'DELETE',
    path: '/accounting/payments/{id}',
    tags: ['Payments'],
    summary: 'Delete Payment',
    description: 'Delete Payment',
    successDescription: 'Payment deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeletePaymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingPaymentsId = os
  .route({
    method: 'PATCH',
    path: '/accounting/payments/{id}',
    tags: ['Payments'],
    summary: 'Update Payment',
    description: 'Update Payment',
    successDescription: 'Payment Updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account?': LinkedLedgerAccountSchema,
      'accounts_receivable_account_id?': type('string | null').describe(
        'Unique identifier for the account to allocate payment to.',
      ),
      'accounts_receivable_account_type?': type('string | null').describe(
        'Type of accounts receivable account.',
      ),
      'allocations?': type(
        type({
          'amount?': type('number | null').describe(
            'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
          ),
          'code?': 'string',
          'id?': type('string').describe(
            'Unique identifier of entity this payment should be attributed to.',
          ),
          'type?': type(
            "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
          ).describe('Type of entity this payment should be attributed to.'),
        }),
      ).array(),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'currency_rate?': CurrencyRateSchema,
      'customer?': LinkedCustomerSchema,
      'display_id?': type('string | null').describe('Payment id to be displayed.'),
      'downstream_id?': DownstreamIdSchema,
      'note?': type('string | null').describe('Optional note to be associated with the payment.'),
      'payment_method?': type('string | null').describe('Payment method name'),
      'payment_method_id?': type('string | null').describe(
        'Unique identifier for the payment method.',
      ),
      'payment_method_reference?': type('string | null').describe(
        'Optional reference message returned by payment method on processing',
      ),
      'reconciled?': type('boolean').describe('Payment has been reconciled'),
      'reference?': type('string | null').describe(
        'Optional payment reference message ie: Debit remittance detail.',
      ),
      'row_version?': RowVersionSchema,
      'status?': type("'authorised' | 'paid' | 'voided' | 'deleted'").describe('Status of payment'),
      'supplier?': LinkedSupplierSchema,
      total_amount: type('number').describe('Amount of payment'),
      transaction_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD'),
      'type?': type(
        "'accounts_receivable' | 'accounts_payable' | 'accounts_receivable_credit' | 'accounts_payable_credit' | 'accounts_receivable_overpayment' | 'accounts_payable_overpayment' | 'accounts_receivable_prepayment' | 'accounts_payable_prepayment'",
      ).describe('Type of payment'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(UpdatePaymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingProfitAndLoss = os
  .route({
    method: 'GET',
    path: '/accounting/profit-and-loss',
    tags: ['Profit and Loss'],
    summary: 'Get Profit and Loss',
    description: 'Get Profit and Loss',
    successDescription: 'Profit & Loss Report',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': ProfitAndLossFilterSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetProfitAndLossResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingSuppliers = os
  .route({
    method: 'GET',
    path: '/accounting/suppliers',
    tags: ['Suppliers'],
    summary: 'List Suppliers',
    description: 'List Suppliers',
    successDescription: 'Suppliers',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': SuppliersFilterSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetSuppliersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingSuppliers = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account?': LinkedLedgerAccountSchema,
      'addresses?': type(AddressSchema).array(),
      'bank_accounts?': type(BankAccountSchema).array(),
      'company_name?': CompanyNameSchema,
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'display_id?': type('string | null').describe('Display ID'),
      'display_name?': type('string | null').describe('Display name'),
      'downstream_id?': DownstreamIdSchema,
      'emails?': type(EmailSchema).array(),
      'first_name?': FirstNameSchema,
      id: IdSchema,
      'individual?': type('boolean | null').describe('Is this an individual or business supplier'),
      'last_name?': LastNameSchema,
      'middle_name?': MiddleNameSchema,
      'notes?': type('string | null').describe('Some notes about this supplier'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'row_version?': RowVersionSchema,
      'status?': type(
        "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
      ).describe('Supplier status'),
      'suffix?': SuffixSchema,
      'tax_number?': TaxNumberSchema,
      'tax_rate?': LinkedTaxRateSchema,
      'title?': TitleSchema,
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(CreateSupplierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingSuppliersId = os
  .route({
    method: 'GET',
    path: '/accounting/suppliers/{id}',
    tags: ['Suppliers'],
    summary: 'Get Supplier',
    description: 'Get Supplier',
    successDescription: 'Supplier',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetSupplierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingSuppliersId = os
  .route({
    method: 'DELETE',
    path: '/accounting/suppliers/{id}',
    tags: ['Suppliers'],
    summary: 'Delete Supplier',
    description: 'Delete Supplier',
    successDescription: 'Supplier deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteSupplierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingSuppliersId = os
  .route({
    method: 'PATCH',
    path: '/accounting/suppliers/{id}',
    tags: ['Suppliers'],
    summary: 'Update Supplier',
    description: 'Update Supplier',
    successDescription: 'Supplier updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account?': LinkedLedgerAccountSchema,
      'addresses?': type(AddressSchema).array(),
      'bank_accounts?': type(BankAccountSchema).array(),
      'company_name?': CompanyNameSchema,
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'currency?': CurrencySchema,
      'display_id?': type('string | null').describe('Display ID'),
      'display_name?': type('string | null').describe('Display name'),
      'downstream_id?': DownstreamIdSchema,
      'emails?': type(EmailSchema).array(),
      'first_name?': FirstNameSchema,
      'individual?': type('boolean | null').describe('Is this an individual or business supplier'),
      'last_name?': LastNameSchema,
      'middle_name?': MiddleNameSchema,
      'notes?': type('string | null').describe('Some notes about this supplier'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'row_version?': RowVersionSchema,
      'status?': type(
        "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
      ).describe('Supplier status'),
      'suffix?': SuffixSchema,
      'tax_number?': TaxNumberSchema,
      'tax_rate?': LinkedTaxRateSchema,
      'title?': TitleSchema,
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(UpdateSupplierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingTaxRates = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': TaxRatesFilterSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetTaxRatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingTaxRates = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'code?': type('string | null').describe('Tax code assigned to identify this tax rate.'),
      'components?': type(
        type(
          type({
            'compound?': 'boolean | null',
            'id?': 'string | null',
            'name?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'rate?': 'number | null',
          }),
        ).array(),
      ).or('null'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': type('string | null').describe('Description of tax rate'),
      'effective_tax_rate?': type('number | null').describe('Effective tax rate'),
      'id?': type('string | null').describe('ID assigned to identify this tax rate.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Name assigned to identify this tax rate.'),
      'original_tax_rate_id?': type('string | null').describe(
        'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
      ),
      'report_tax_type?': type('string | null').describe(
        'Report Tax type to aggregate tax collected or paid for reporting purposes',
      ),
      'row_version?': RowVersionSchema,
      'status?': type("'active' | 'inactive' | 'archived' | null").describe('Tax rate status'),
      'tax_payable_account_id?': type('string | null').describe(
        'Unique identifier for the account for tax collected.',
      ),
      'tax_remitted_account_id?': type('string | null').describe(
        'Unique identifier for the account for tax remitted.',
      ),
      'total_tax_rate?': type('number | null').describe(
        'Not compounded sum of the components of a tax rate',
      ),
      'type?': type('string | null').describe(
        'Tax type used to indicate the source of tax collected or paid',
      ),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(CreateTaxRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingTaxRatesId = os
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetTaxRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingTaxRatesId = os
  .route({
    method: 'DELETE',
    path: '/accounting/tax-rates/{id}',
    tags: ['Tax Rates'],
    summary: 'Delete Tax Rate',
    description: 'Delete Tax Rate',
    successDescription: 'TaxRates deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteTaxRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountingTaxRatesId = os
  .route({
    method: 'PATCH',
    path: '/accounting/tax-rates/{id}',
    tags: ['Tax Rates'],
    summary: 'Update Tax Rate',
    description: 'Update Tax Rate',
    successDescription: 'TaxRate updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'code?': type('string | null').describe('Tax code assigned to identify this tax rate.'),
      'components?': type(
        type(
          type({
            'compound?': 'boolean | null',
            'id?': 'string | null',
            'name?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'rate?': 'number | null',
          }),
        ).array(),
      ).or('null'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': type('string | null').describe('Description of tax rate'),
      'effective_tax_rate?': type('number | null').describe('Effective tax rate'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Name assigned to identify this tax rate.'),
      'original_tax_rate_id?': type('string | null').describe(
        'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
      ),
      'report_tax_type?': type('string | null').describe(
        'Report Tax type to aggregate tax collected or paid for reporting purposes',
      ),
      'row_version?': RowVersionSchema,
      'status?': type("'active' | 'inactive' | 'archived' | null").describe('Tax rate status'),
      'tax_payable_account_id?': type('string | null').describe(
        'Unique identifier for the account for tax collected.',
      ),
      'tax_remitted_account_id?': type('string | null').describe(
        'Unique identifier for the account for tax remitted.',
      ),
      'total_tax_rate?': type('number | null').describe(
        'Not compounded sum of the components of a tax rate',
      ),
      'type?': type('string | null').describe(
        'Tax type used to indicate the source of tax collected or paid',
      ),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
    }),
  )
  .output(UpdateTaxRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
