import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddressDTOSchema,
  ChargeLanguageCombinationDTOSchema,
  ClassicPeopleDTOSchema,
  CommonLanguageCombinationDTOSchema,
  ContactDTOSchema,
  CustomFieldDTOSchema,
  CustomerAccountingDTOSchema,
  CustomerContactEmailsDTOSchema,
  CustomerDTOSchema,
  CustomerPersonDTOSchema,
  CustomerResponsiblePersonsDTOSchema,
  FileCategorizationDtoSchema,
  FileDTOSchema,
  FileLinkCategorizationDtoSchema,
  FilesDtoSchema,
  InstructionsDTOSchema,
  LanguageCombinationDtoSchema,
  LocalSettingsDTOSchema,
  ProjectCreateDTOSchema,
  ProjectDatesDTOSchema,
  ProviderInvoiceCreateDTOSchema,
  QuoteCreateDTOSchema,
  TaskFileDTOSchema,
  TaskFinanceDTOSchema,
  TaskJobsDTOSchema,
  TimeDTOSchema,
} from './components'

export const contract = {
  getAccountingCustomersInvoices: oc
    .route({
      method: 'GET',
      path: '/accounting/customers/invoices',
      tags: ['Client Invoices'],
      summary:
        'Lists all client invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      description:
        'Lists all client invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  postAccountingCustomersInvoices: oc.route({
    method: 'POST',
    path: '/accounting/customers/invoices',
    tags: ['Client Invoices'],
    summary: 'Creates a new invoice.',
    description:
      'Creates a new invoice from tasks. Tasks are grouped by client and currency, therefore multiple invoices can be created.If any of the tasks cannot be invoiced (ie. it is already invoiced, not invoiceable, not associated with a project) then an error is reported.',
    successStatus: 201,
  }),
  postAccountingCustomersInvoicesDocuments: oc.route({
    method: 'POST',
    path: '/accounting/customers/invoices/documents',
    tags: ['Client Invoices'],
    summary: "Generates client invoices' documents.",
    description: "Generates client invoices' documents.",
    successStatus: 201,
  }),
  getAccountingCustomersInvoicesIds: oc
    .route({
      method: 'GET',
      path: '/accounting/customers/invoices/ids',
      tags: ['Client Invoices'],
      summary: "Returns client invoices' internal identifiers.",
      description: "Returns client invoices' internal identifiers.",
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  postAccountingCustomersInvoicesSendReminders: oc.route({
    method: 'POST',
    path: '/accounting/customers/invoices/sendReminders',
    tags: ['Client Invoices'],
    summary: 'Sends reminders. Returns number of sent e-mails.',
    description: 'Sends reminders. Returns number of sent e-mails.',
    successStatus: 201,
  }),
  getAccountingCustomersInvoicesInvoiceId: oc
    .route({
      method: 'GET',
      path: '/accounting/customers/invoices/{invoiceId}',
      tags: ['Client Invoices'],
      summary: 'Returns client invoice details.',
      description: 'Returns client invoice details.',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        embed: v.optional(v.string()),
      }),
    ),
  deleteAccountingCustomersInvoicesInvoiceId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/customers/invoices/{invoiceId}',
      tags: ['Client Invoices'],
      summary: 'Removes a client invoice.',
      description: 'Removes a client invoice.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getAccountingCustomersInvoicesInvoiceIdDates: oc
    .route({
      method: 'GET',
      path: '/accounting/customers/invoices/{invoiceId}/dates',
      tags: ['Client Invoices'],
      summary: 'Returns dates of a given client invoice.',
      description: 'Returns dates of a given client invoice.',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getAccountingCustomersInvoicesInvoiceIdDocument: oc
    .route({
      method: 'GET',
      path: '/accounting/customers/invoices/{invoiceId}/document',
      tags: ['Client Invoices'],
      summary: 'Generates client invoice document (PDF).',
      description: 'Generates client invoice document (PDF).',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postAccountingCustomersInvoicesInvoiceIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/accounting/customers/invoices/{invoiceId}/duplicate',
      tags: ['Client Invoices'],
      summary: 'Duplicate client invoice.',
      description: 'Duplicate client invoice.',
      successStatus: 201,
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postAccountingCustomersInvoicesInvoiceIdDuplicateProForma: oc
    .route({
      method: 'POST',
      path: '/accounting/customers/invoices/{invoiceId}/duplicate/proForma',
      tags: ['Client Invoices'],
      summary: 'Duplicate client invoice as pro forma.',
      description: 'Duplicate client invoice as pro forma.',
      successStatus: 201,
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getAccountingCustomersInvoicesInvoiceIdPaymentTerms: oc
    .route({
      method: 'GET',
      path: '/accounting/customers/invoices/{invoiceId}/paymentTerms',
      tags: ['Client Invoices'],
      summary: 'Returns payment terms of a given client invoice.',
      description: 'Returns payment terms of a given client invoice.',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getAccountingCustomersInvoicesInvoiceIdPayments: oc
    .route({
      method: 'GET',
      path: '/accounting/customers/invoices/{invoiceId}/payments',
      tags: ['Client Invoices'],
      summary: 'Returns all payments for the client invoice.',
      description: 'Returns all payments for the client invoice.',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postAccountingCustomersInvoicesInvoiceIdPayments: oc
    .route({
      method: 'POST',
      path: '/accounting/customers/invoices/{invoiceId}/payments',
      tags: ['Client Invoices'],
      summary:
        'Adds a new payment to the client invoice. The invoice payment status (Not Paid, Partially Paid, Fully Paid) is automatically recalculated.',
      description:
        'Adds a new payment to the client invoice. The invoice payment status (Not Paid, Partially Paid, Fully Paid) is automatically recalculated.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postAccountingCustomersInvoicesInvoiceIdSendReminder: oc
    .route({
      method: 'POST',
      path: '/accounting/customers/invoices/{invoiceId}/sendReminder',
      tags: ['Client Invoices'],
      summary: 'Sends reminder.',
      description: 'Sends reminder.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteAccountingCustomersPaymentsPaymentId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/customers/payments/{paymentId}',
      tags: ['Client Invoices'],
      summary: 'Removes a customer payment.',
      description: 'Removes a customer payment.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        paymentId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getAccountingProvidersInvoices: oc
    .route({
      method: 'GET',
      path: '/accounting/providers/invoices',
      tags: ['Vendor Invoices'],
      summary:
        'Lists all vendor invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      description:
        'Lists all vendor invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  postAccountingProvidersInvoices: oc
    .route({
      method: 'POST',
      path: '/accounting/providers/invoices',
      tags: ['Vendor Invoices'],
      summary: 'Creates a new invoice.',
      description:
        'Creates a new invoice from jobs. Jobs are grouped by provider and currency, therefore multiple invoices can be created.If any of the jobs cannot be invoiced (ie. it is already invoiced) then an error is reported.',
      successDescription: 'Success',
    })
    .input(ProviderInvoiceCreateDTOSchema),
  getAccountingProvidersInvoicesIds: oc
    .route({
      method: 'GET',
      path: '/accounting/providers/invoices/ids',
      tags: ['Vendor Invoices'],
      summary: "Returns vendor invoices' internal identifiers.",
      description: "Returns vendor invoices' internal identifiers.",
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getAccountingProvidersInvoicesInvoiceId: oc
    .route({
      method: 'GET',
      path: '/accounting/providers/invoices/{invoiceId}',
      tags: ['Vendor Invoices'],
      summary: 'Returns provider invoice details.',
      description: 'Returns provider invoice details.',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteAccountingProvidersInvoicesInvoiceId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/providers/invoices/{invoiceId}',
      tags: ['Vendor Invoices'],
      summary: 'Removes a provider invoice.',
      description: 'Removes a provider invoice.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getAccountingProvidersInvoicesInvoiceIdDocument: oc
    .route({
      method: 'GET',
      path: '/accounting/providers/invoices/{invoiceId}/document',
      tags: ['Vendor Invoices'],
      summary: 'Generates provider invoice document (PDF).',
      description: 'Generates provider invoice document (PDF).',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getAccountingProvidersInvoicesInvoiceIdPayments: oc
    .route({
      method: 'GET',
      path: '/accounting/providers/invoices/{invoiceId}/payments',
      tags: ['Vendor Invoices'],
      summary: 'Returns all payments for the vendor invoice.',
      description: 'Returns all payments for the vendor invoice.',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postAccountingProvidersInvoicesInvoiceIdPayments: oc
    .route({
      method: 'POST',
      path: '/accounting/providers/invoices/{invoiceId}/payments',
      tags: ['Vendor Invoices'],
      summary:
        'Creates a new payment on the vendor account and assigns the payment to the invoice.',
      description:
        'Creates a new payment on the vendor account and assigns the payment to the invoice.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postAccountingProvidersInvoicesInvoiceIdSend: oc
    .route({
      method: 'POST',
      path: '/accounting/providers/invoices/{invoiceId}/send',
      tags: ['Vendor Invoices'],
      summary: 'Sends a provider invoice.',
      description: 'Sends a provider invoice.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postAccountingProvidersInvoicesInvoiceIdStatus: oc
    .route({
      method: 'POST',
      path: '/accounting/providers/invoices/{invoiceId}/status',
      tags: ['Vendor Invoices'],
      summary: 'Changes invoice status to given status.',
      description: 'Changes invoice status to given status.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        status: v.optional(
          v.picklist(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
        ),
      }),
    ),
  deleteAccountingProvidersPaymentsPaymentId: oc
    .route({
      method: 'DELETE',
      path: '/accounting/providers/payments/{paymentId}',
      tags: ['Vendor Invoices'],
      summary: 'Removes a provider payment.',
      description: 'Removes a provider payment.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        paymentId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getBrowser: oc
    .route({
      method: 'GET',
      path: '/browser',
      tags: ['Browser'],
      summary: 'Searches for data (ie. customer, task, etc) and returns it in a tabular form.',
      description: 'Searches for data (ie. customer, task, etc) and returns it in a tabular form.',
    })
    .input(
      v.object({
        viewId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        additionalOrder: v.optional(v.string()),
        useDeferredColumns: v.optional(v.string()),
        maxRows: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    ),
  getBrowserCsv: oc
    .route({
      method: 'GET',
      path: '/browser/csv',
      tags: ['Browser'],
      summary: 'Searches for data (ie. customer, task, etc) and returns it in a CSV form.',
      description: 'Searches for data (ie. customer, task, etc) and returns it in a CSV form.',
    })
    .input(
      v.object({
        viewId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        separator: v.optional(v.string()),
        secondarySeparator: v.optional(v.string()),
        additionalOrder: v.optional(v.string()),
      }),
    ),
  getBrowserViewsDetailsForClassName: oc
    .route({
      method: 'GET',
      path: '/browser/views/details/for/{className}',
      tags: ['Browser'],
      summary: "Returns current view's detailed information, suitable for browser.",
      description: "Returns current view's detailed information, suitable for browser.",
    })
    .input(
      v.object({ className: v.string(), placeName: v.optional(v.optional(v.string(), 'default')) }),
    ),
  getBrowserViewsDetailsForClassNameViewId: oc
    .route({
      method: 'GET',
      path: '/browser/views/details/for/{className}/{viewId}',
      tags: ['Browser'],
      summary: "Returns view's detailed information, suitable for browser.",
      description: "Returns view's detailed information, suitable for browser.",
    })
    .input(
      v.object({
        className: v.string(),
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        placeName: v.optional(v.optional(v.string(), 'default')),
      }),
    ),
  postBrowserViewsDetailsForClassNameViewId: oc
    .route({
      method: 'POST',
      path: '/browser/views/details/for/{className}/{viewId}',
      tags: ['Browser'],
      summary:
        'Selects given view as current and returns its detailed information, suitable for browser.',
      description:
        'Selects given view as current and returns its detailed information, suitable for browser.',
      successStatus: 201,
    })
    .input(
      v.object({
        className: v.string(),
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        'place name (denotes specific place in system with the table)': v.optional(
          v.optional(v.string(), 'default'),
        ),
      }),
    ),
  getBrowserViewsForClassName: oc
    .route({
      method: 'GET',
      path: '/browser/views/for/{className}',
      tags: ['Browser'],
      summary: "Returns views' brief.",
      description: "Returns views' brief.",
    })
    .input(
      v.object({ className: v.string(), placeName: v.optional(v.optional(v.string(), 'default')) }),
    ),
  postBrowserViewsForClassName: oc
    .route({
      method: 'POST',
      path: '/browser/views/for/{className}',
      tags: ['Browser'],
      summary: 'Creates view for given class.',
      description: 'Creates view for given class.',
      successStatus: 201,
    })
    .input(v.object({ className: v.string() })),
  getBrowserViewsViewId: oc
    .route({
      method: 'GET',
      path: '/browser/views/{viewId}',
      tags: ['Browser'],
      summary: "Returns all view's information.",
      description: "Returns all view's information (ie. name, columns, filters, etc).",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putBrowserViewsViewId: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}',
      tags: ['Browser'],
      summary: "Updates all view's information.",
      description: "Updates all view's information (ie. name, columns, filters, etc).",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteBrowserViewsViewId: oc
    .route({
      method: 'DELETE',
      path: '/browser/views/{viewId}',
      tags: ['Browser'],
      summary: 'Removes a view.',
      description: 'Removes a view. No content is returned upon success (204).',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getBrowserViewsViewIdColumns: oc
    .route({
      method: 'GET',
      path: '/browser/views/{viewId}/columns',
      tags: ['Browser'],
      summary: 'Returns columns defined in view.',
      description: 'Returns columns defined in view.',
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putBrowserViewsViewIdColumns: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}/columns',
      tags: ['Browser'],
      summary: 'Updates columns in view.',
      description: 'Updates columns in view.',
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteBrowserViewsViewIdColumnsColumnName: oc
    .route({
      method: 'DELETE',
      path: '/browser/views/{viewId}/columns/{columnName}',
      tags: ['Browser'],
      summary: 'Deletes a single column from view.',
      description: 'Deletes a single column from view.',
      successStatus: 204,
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
    ),
  getBrowserViewsViewIdColumnsColumnNameSettings: oc
    .route({
      method: 'GET',
      path: '/browser/views/{viewId}/columns/{columnName}/settings',
      tags: ['Browser'],
      summary: "Returns column's specific settings.",
      description:
        "Returns column's specific settings. For example when column describes money amount we can decide whether it should display currency or not.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
    ),
  putBrowserViewsViewIdColumnsColumnNameSettings: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}/columns/{columnName}/settings',
      tags: ['Browser'],
      summary: "Updates column's specific settings.",
      description:
        "Updates column's specific settings. For example when column describes money amount we can decide whether it should display currency or not.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
    ),
  getBrowserViewsViewIdFilter: oc
    .route({
      method: 'GET',
      path: '/browser/views/{viewId}/filter',
      tags: ['Browser'],
      summary: "Returns view's filter.",
      description: "Returns view's filter.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putBrowserViewsViewIdFilter: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}/filter',
      tags: ['Browser'],
      summary: "Updates view's filter.",
      description: "Updates view's filter.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putBrowserViewsViewIdFilterFilterProperty: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}/filter/{filterProperty}',
      tags: ['Browser'],
      summary: "Updates view's filter property.",
      description: "Updates view's filter property.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        filterProperty: v.string(),
        name: v.optional(v.string()),
        settings: v.optional(v.object({})),
        settingsPresent: v.optional(v.boolean()),
        type: v.optional(v.string()),
      }),
    ),
  getBrowserViewsViewIdOrder: oc
    .route({
      method: 'GET',
      path: '/browser/views/{viewId}/order',
      tags: ['Browser'],
      summary: "Returns view's order settings.",
      description: "Returns view's order settings.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putBrowserViewsViewIdOrder: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}/order',
      tags: ['Browser'],
      summary: "Updates view's order settings.",
      description: "Updates view's order settings.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getBrowserViewsViewIdPermissions: oc
    .route({
      method: 'GET',
      path: '/browser/views/{viewId}/permissions',
      tags: ['Browser'],
      summary: "Returns view's permissions.",
      description: "Returns view's permissions.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putBrowserViewsViewIdPermissions: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}/permissions',
      tags: ['Browser'],
      summary: "Updates view's permissions.",
      description: "Updates view's permissions.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sharedGroups: v.optional(
          v.pipe(
            v.array(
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
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
  getBrowserViewsViewIdSettings: oc
    .route({
      method: 'GET',
      path: '/browser/views/{viewId}/settings',
      tags: ['Browser'],
      summary: "Returns view's settings.",
      description: "Returns view's settings (ie. name).",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putBrowserViewsViewIdSettings: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}/settings',
      tags: ['Browser'],
      summary: "Updates view's settings.",
      description: "Updates view's settings.",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        local: v.optional(LocalSettingsDTOSchema),
        name: v.optional(v.string()),
      }),
    ),
  getBrowserViewsViewIdSettingsLocal: oc
    .route({
      method: 'GET',
      path: '/browser/views/{viewId}/settings/local',
      tags: ['Browser'],
      summary: "Returns view's local settings (for current user).",
      description: "Returns view's local settings (for current user).",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putBrowserViewsViewIdSettingsLocal: oc
    .route({
      method: 'PUT',
      path: '/browser/views/{viewId}/settings/local',
      tags: ['Browser'],
      summary: "Updates view's local settings (for current user).",
      description: "Updates view's local settings (for current user).",
    })
    .input(
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        maxLinesInRow: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxRows: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
  getCustomers: oc
    .route({
      method: 'GET',
      path: '/customers',
      tags: ['Clients'],
      summary: 'Returns list of simple clients representations',
      description: 'Returns list of simple clients representations',
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  postCustomers: oc
    .route({
      method: 'POST',
      path: '/customers',
      tags: ['Clients'],
      summary: 'Creates a new client.',
      description:
        'Creates a new client. All available fields are presented in PUT request.<p>\n  Required fields:\n  <ul>\n    <li>name</li>\n    <li>fullName</li>\n    <li>contact -> emails -> primary</li>\n  </ul>\n</p>\n',
      successStatus: 201,
    })
    .input(CustomerDTOSchema),
  getCustomersIds: oc
    .route({
      method: 'GET',
      path: '/customers/ids',
      tags: ['Clients'],
      summary: "Returns clients' internal identifiers.",
      description: "Returns clients' internal identifiers.",
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        nameEquals: v.optional(v.string()),
        emailEquals: v.optional(v.string()),
      }),
    ),
  postCustomersPersons: oc.route({
    method: 'POST',
    path: '/customers/persons',
    tags: ['Clients'],
    summary: 'Creates a new person.',
    description:
      'Creates a new person. Required fields are presented in the example. Other fields (from PUT) may also be specified here.',
    successStatus: 201,
  }),
  postCustomersPersonsAccessToken: oc.route({
    method: 'POST',
    path: '/customers/persons/accessToken',
    tags: ['Clients'],
    summary: 'Generates a single use sign-in token.',
    description:
      "Generates a single use sign-in token for the customer person found for given login or e-mail. Returns 'url' and 'token' which allows to sign-in to customer portal as this person. Token is valid for two minutes and can be used only once. To sign-in to customer portal you should post 'token' provided as the 'accessToken' form param to the 'url' using POST method.Detailed description is available in the Customer API <a href=\"/api-doc/customer-api/authentication\">authentication</a>.",
    successStatus: 201,
  }),
  getCustomersPersonsIds: oc
    .route({
      method: 'GET',
      path: '/customers/persons/ids',
      tags: ['Clients'],
      summary: "Returns persons' internal identifiers.",
      description: "Returns persons' internal identifiers.",
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getCustomersPersonsPersonId: oc
    .route({
      method: 'GET',
      path: '/customers/persons/{personId}',
      tags: ['Clients'],
      summary: 'Returns person details.',
      description: 'Returns person details.',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersPersonsPersonId: oc
    .route({
      method: 'PUT',
      path: '/customers/persons/{personId}',
      tags: ['Clients'],
      summary: 'Updates an existing person.',
      description:
        'Only specified fields will be changed. One may not specify embeddable fields here - use separate API calls for updating them.',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteCustomersPersonsPersonId: oc
    .route({
      method: 'DELETE',
      path: '/customers/persons/{personId}',
      tags: ['Clients'],
      summary: 'Removes a person.',
      description: 'Removes a person.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getCustomersPersonsPersonIdContact: oc
    .route({
      method: 'GET',
      path: '/customers/persons/{personId}/contact',
      tags: ['Clients'],
      summary: 'Returns contact of a given person.',
      description: 'Returns contact of a given person.',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersPersonsPersonIdContact: oc
    .route({
      method: 'PUT',
      path: '/customers/persons/{personId}/contact',
      tags: ['Clients'],
      summary: 'Updates contact of a given person.',
      description:
        'Updates contact of a given person. Sets that this person uses specific address and contact (not the one from customer).',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getCustomersPersonsPersonIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/customers/persons/{personId}/customFields',
      tags: ['Clients'],
      summary: 'Returns custom fields of a given person.',
      description: 'Returns custom fields of a given person.',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersPersonsPersonIdCustomFields: oc
    .route({
      method: 'PUT',
      path: '/customers/persons/{personId}/customFields',
      tags: ['Clients'],
      summary: 'Updates custom fields of a given person.',
      description: 'Updates custom fields of a given person.',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteCustomersPriceListsPriceListId: oc
    .route({
      method: 'DELETE',
      path: '/customers/priceLists/{priceListId}',
      tags: ['Clients'],
      summary: 'Removes a customer price list.',
      description: 'Removes a customer price list.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        priceListId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getCustomersCustomerId: oc
    .route({
      method: 'GET',
      path: '/customers/{customerId}',
      tags: ['Clients'],
      summary: 'Returns client details.',
      description: 'Returns client details.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        embed: v.optional(v.string()),
      }),
    ),
  putCustomersCustomerId: oc
    .route({
      method: 'PUT',
      path: '/customers/{customerId}',
      tags: ['Clients'],
      summary: 'Updates an existing client.',
      description:
        'Only specified fields will be changed (id is required). One may not specify embeddable fields here - use separate API calls for updating them.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        accountOnCustomerServer: v.optional(v.string()),
        accounting: v.optional(CustomerAccountingDTOSchema),
        billingAddress: v.optional(AddressDTOSchema),
        branchId: v.optional(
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
        categoriesIds: v.optional(v.partial(v.object({ empty: v.boolean() }))),
        clientFirstProjectDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        clientFirstQuoteDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        clientLastProjectDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        clientLastQuoteDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        clientNumberOfProjects: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        clientNumberOfQuotes: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        contact: v.optional(ContactDTOSchema),
        contractNumber: v.optional(v.string()),
        correspondenceAddress: v.optional(AddressDTOSchema),
        customFields: v.optional(
          v.partial(v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() })),
        ),
        fullName: v.optional(v.string()),
        id: v.optional(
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
        idNumber: v.optional(v.string()),
        industriesIds: v.optional(v.partial(v.object({ empty: v.boolean() }))),
        leadSourceId: v.optional(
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
        limitAccessToPeopleResponsible: v.optional(v.boolean()),
        name: v.optional(v.string()),
        notes: v.optional(v.string()),
        persons: v.optional(v.array(CustomerPersonDTOSchema)),
        responsiblePersons: v.optional(CustomerResponsiblePersonsDTOSchema),
        salesNotes: v.optional(v.string()),
        status: v.optional(v.picklist(['ACTIVE', 'INACTIVE', 'POTENTIAL'])),
      }),
    ),
  deleteCustomersCustomerId: oc
    .route({
      method: 'DELETE',
      path: '/customers/{customerId}',
      tags: ['Clients'],
      summary: 'Removes a client.',
      description: 'Removes a client.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getCustomersCustomerIdAddress: oc
    .route({
      method: 'GET',
      path: '/customers/{customerId}/address',
      tags: ['Clients'],
      summary: 'Returns address of a given client.',
      description: 'Returns address of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersCustomerIdAddress: oc
    .route({
      method: 'PUT',
      path: '/customers/{customerId}/address',
      tags: ['Clients'],
      summary: 'Updates address of a given client.',
      description: 'Updates address of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        addressLine1: v.optional(v.pipe(v.string(), v.description('first line of address'))),
        addressLine2: v.optional(v.pipe(v.string(), v.description('second line of address'))),
        city: v.optional(v.pipe(v.string(), v.description('city'))),
        countryId: v.optional(
          v.pipe(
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
            v.description('country'),
          ),
        ),
        postalCode: v.optional(v.pipe(v.string(), v.description('postal code'))),
        provinceId: v.optional(
          v.pipe(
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
            v.description('province'),
          ),
        ),
        sameAsBillingAddress: v.optional(
          v.pipe(v.boolean(), v.description('should billing address be used instead of this one')),
        ),
      }),
    ),
  getCustomersCustomerIdCategories: oc
    .route({
      method: 'GET',
      path: '/customers/{customerId}/categories',
      tags: ['Clients'],
      summary: 'Returns categories of a given client.',
      description: 'Returns categories of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersCustomerIdCategories: oc
    .route({
      method: 'PUT',
      path: '/customers/{customerId}/categories',
      tags: ['Clients'],
      summary: 'Updates categories of a given client.',
      description: 'Updates categories of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        empty: v.optional(v.boolean()),
      }),
    ),
  getCustomersCustomerIdContact: oc
    .route({
      method: 'GET',
      path: '/customers/{customerId}/contact',
      tags: ['Clients'],
      summary: 'Returns contact of a given client.',
      description: 'Returns contact of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersCustomerIdContact: oc
    .route({
      method: 'PUT',
      path: '/customers/{customerId}/contact',
      tags: ['Clients'],
      summary: 'Updates contact of a given client.',
      description: 'Updates contact of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        emails: v.optional(CustomerContactEmailsDTOSchema),
        fax: v.optional(v.pipe(v.string(), v.description('fax number'))),
        phones: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.description("phones' numbers"))),
            v.description("phones' numbers"),
          ),
        ),
        sms: v.optional(
          v.pipe(
            v.string(),
            v.description('mobile phone for which SMS notifications will be sent (if configured)'),
          ),
        ),
        websites: v.optional(
          v.pipe(v.array(v.pipe(v.string(), v.description('websites'))), v.description('websites')),
        ),
      }),
    ),
  getCustomersCustomerIdCorrespondenceAddress: oc
    .route({
      method: 'GET',
      path: '/customers/{customerId}/correspondenceAddress',
      tags: ['Clients'],
      summary: 'Returns correspondence address of a given client.',
      description: 'Returns correspondence address of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersCustomerIdCorrespondenceAddress: oc
    .route({
      method: 'PUT',
      path: '/customers/{customerId}/correspondenceAddress',
      tags: ['Clients'],
      summary: 'Updates correspondence address of a given client.',
      description: 'Updates correspondence address of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        addressLine1: v.optional(v.pipe(v.string(), v.description('first line of address'))),
        addressLine2: v.optional(v.pipe(v.string(), v.description('second line of address'))),
        city: v.optional(v.pipe(v.string(), v.description('city'))),
        countryId: v.optional(
          v.pipe(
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
            v.description('country'),
          ),
        ),
        postalCode: v.optional(v.pipe(v.string(), v.description('postal code'))),
        provinceId: v.optional(
          v.pipe(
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
            v.description('province'),
          ),
        ),
        sameAsBillingAddress: v.optional(
          v.pipe(v.boolean(), v.description('should billing address be used instead of this one')),
        ),
      }),
    ),
  getCustomersCustomerIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/customers/{customerId}/customFields',
      tags: ['Clients'],
      summary: 'Returns custom fields of a given client.',
      description: 'Returns custom fields of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersCustomerIdCustomFields: oc
    .route({
      method: 'PUT',
      path: '/customers/{customerId}/customFields',
      tags: ['Clients'],
      summary: 'Updates custom fields of a given client.',
      description: 'Updates custom fields of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFields: v.optional(v.array(CustomFieldDTOSchema)),
        empty: v.optional(v.boolean()),
      }),
    ),
  getCustomersCustomerIdCustomFieldsCustomFieldKey: oc
    .route({
      method: 'GET',
      path: '/customers/{customerId}/customFields/{customFieldKey}',
      tags: ['Clients'],
      summary: 'Returns custom field of a given client.',
      description: 'Returns custom field of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFieldKey: v.string(),
      }),
    ),
  putCustomersCustomerIdCustomFieldsCustomFieldKey: oc
    .route({
      method: 'PUT',
      path: '/customers/{customerId}/customFields/{customFieldKey}',
      tags: ['Clients'],
      summary: 'Updates given custom field of a given client.',
      description: 'Updates given custom field of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFieldKey: v.string(),
        key: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(
          v.picklist([
            'TEXT',
            'DATE',
            'DATE_AND_TIME',
            'NUMBER',
            'CHECKBOX',
            'SELECTION',
            'MULTI_SELECTION',
          ]),
        ),
        value: v.optional(v.object({})),
      }),
    ),
  getCustomersCustomerIdIndustries: oc
    .route({
      method: 'GET',
      path: '/customers/{customerId}/industries',
      tags: ['Clients'],
      summary: 'Returns industries of a given client.',
      description: 'Returns industries of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putCustomersCustomerIdIndustries: oc
    .route({
      method: 'PUT',
      path: '/customers/{customerId}/industries',
      tags: ['Clients'],
      summary: 'Updates industries of a given client.',
      description: 'Updates industries of a given client.',
    })
    .input(
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        empty: v.optional(v.boolean()),
      }),
    ),
  getDictionariesActive: oc.route({
    method: 'GET',
    path: '/dictionaries/active',
    tags: ['Dictionaries'],
    summary: 'Returns active dictionary entities for all types.',
    description: 'Returns active dictionary entities for all types.',
  }),
  getDictionariesAll: oc.route({
    method: 'GET',
    path: '/dictionaries/all',
    tags: ['Dictionaries'],
    summary: 'Returns dictionary entities for all types. Both active and not active ones.',
    description:
      '<div>\n  <p>\n    XTRF holds many user-defined dictionaries (ie. countries).\n    Each dictionary contains a set of values (ie. Poland or Germany).\n    A default value may be defined for a dictionary.\n  </p>\n  <p>\n    Dictionary values are identified using internal identifier which is constant and unique among other values from the same dictionary.\n    Please note that name used in dictionary values is presented in the locale of the current identity.\n    The same dictionary value can have different names, ie. "Poland" for one user, "Polska" for another one.\n  </p>\n  <p>\n    Possible dictionary types with short explanation:\n    <ul>\n      <li>calculationUnit - predefined values of how to calculate the volume of work into the price</li>\n      <li>category - labels to organize data on the platform</li>\n      <li>country - list of countries used on the platform</li>\n      <li>currency - currencies used in financial operations in the system</li>\n      <li>industry - industry sectors which clients specialize in</li>\n      <li>jobType - services offered by a company used in customized workflows</li>\n      <li>language - list of languages and its values used on the platform</li>\n      <li>leadSource - lead/recruitment places where new clients and vendors may be found</li>\n      <li>personDepartment - departments in which contact person may be assigned to</li>\n      <li>personPosition - positions in which user may be associated with</li>\n      <li>province - states and provinces used in various documents on the platform</li>\n      <li>specialization - list of specific qualifications required to perform a specific job in the task, for ex. medical, military</li>\n    </ul>\n  </p>\n</div>',
  }),
  getDictionariesCurrencyIsoCodeExchangeRate: oc
    .route({
      method: 'GET',
      path: '/dictionaries/currency/{isoCode}/exchangeRate',
      tags: ['Currency exchange rates'],
      summary: 'Returns currency exchange rates.',
      description: 'Returns currency exchange rates.',
    })
    .input(v.object({ isoCode: v.string() })),
  postDictionariesCurrencyIsoCodeExchangeRate: oc
    .route({
      method: 'POST',
      path: '/dictionaries/currency/{isoCode}/exchangeRate',
      tags: ['Currency exchange rates'],
      summary: 'Adding currency exchange rates.',
      description: 'Adding currency exchange rates via API',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        isoCode: v.string(),
        dateFrom: v.optional(TimeDTOSchema),
        exchangeRate: v.optional(v.string()),
        lastModification: v.optional(TimeDTOSchema),
        originDetails: v.optional(v.string()),
        publicationDate: v.optional(TimeDTOSchema),
      }),
    ),
  getDictionariesTypeActive: oc
    .route({
      method: 'GET',
      path: '/dictionaries/{type}/active',
      tags: ['Dictionaries'],
      summary: 'Returns active values from a given dictionary.',
      description: 'Returns active values from a given dictionary.',
    })
    .input(v.object({ type: v.string(), nameEquals: v.optional(v.string()) })),
  getDictionariesTypeAll: oc
    .route({
      method: 'GET',
      path: '/dictionaries/{type}/all',
      tags: ['Dictionaries'],
      summary: 'Returns all values (both active and not active) from a given dictionary.',
      description: 'Returns all values (both active and not active) from a given dictionary.',
    })
    .input(v.object({ type: v.string(), nameEquals: v.optional(v.string()) })),
  getDictionariesTypeId: oc
    .route({
      method: 'GET',
      path: '/dictionaries/{type}/{id}',
      tags: ['Dictionaries'],
      summary: 'Returns specific value from a given dictionary.',
      description: 'Returns specific value from a given dictionary.',
    })
    .input(
      v.object({
        type: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postFiles: oc.route({
    method: 'POST',
    path: '/files',
    tags: ['Files'],
    summary:
      'Uploads a temporary file (ie. for XML import). Returns token which can be used in other API calls.',
    description:
      'When a file is required by an operation (ie. task creation) it must be uploaded previously to the API.\nUploading a file will result in a file token, which can be used to reference this file in other API calls.\n Each file must be uploaded separately.\n Keep in mind that file token has limited validity (ie. 10 minutes).\n Therefore files must be uploaded just before issuing API call which reference them.\n',
    successStatus: 201,
  }),
  getJobsJobId: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}',
      tags: ['Jobs (Classic)'],
      summary: 'Returns job details by jobId.',
      description: 'Returns job details by jobId.',
    })
    .input(v.object({ jobId: v.string() })),
  putJobsJobIdDates: oc
    .route({
      method: 'PUT',
      path: '/jobs/{jobId}/dates',
      tags: ['Jobs (Classic)'],
      summary: 'Updates dates of a given job.',
      description: 'Updates dates of a given job.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        actualEndDate: v.optional(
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
        actualStartDate: v.optional(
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
        deadline: v.optional(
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
        startDate: v.optional(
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
    ),
  getJobsJobIdFiles: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}/files',
      tags: ['Jobs (Classic)'],
      summary: 'Returns list of input and output files of a job.',
      description: 'Returns list of input and output files of a job.',
      successDescription: 'Success',
    })
    .input(v.object({ jobId: v.string() })),
  postJobsJobIdFilesOutput: oc
    .route({
      method: 'POST',
      path: '/jobs/{jobId}/files/output',
      tags: ['Jobs (Classic)'],
      successStatus: 201,
    })
    .input(v.object({ jobId: v.string() })),
  getJobsJobIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}/files/{fileId}',
      tags: ['Jobs (Classic)'],
      summary: 'Returns file metadata.',
      description: 'Returns file metadata.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        fileId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putJobsJobIdInstructions: oc
    .route({
      method: 'PUT',
      path: '/jobs/{jobId}/instructions',
      tags: ['Jobs (Classic)'],
      summary: 'Updates instructions for a job.',
      description: 'Updates instructions for a job.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        forProvider: v.optional(v.string()),
        fromCustomer: v.optional(v.string()),
        internal: v.optional(v.string()),
        notes: v.optional(v.string()),
        paymentNoteForCustomer: v.optional(v.string()),
        paymentNoteForVendor: v.optional(v.string()),
      }),
    ),
  putJobsJobIdStatus: oc
    .route({
      method: 'PUT',
      path: '/jobs/{jobId}/status',
      tags: ['Jobs (Classic)'],
      summary: 'Changes job status if possible (400 Bad Request is returned otherwise).',
      description:
        'Changes job status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys:<ul><li>OPEN – available when the job has one of the following statuses: ACCEPTED, CANCELED</li><li>ACCEPTED – available when the job has one of the following statuses: OPEN (Vendor and dates have to be set before calling the operation), STARTED</li><li>STARTED – available when the job has one of the following statuses: ACCEPTED, READY</li><li>READY – available when the job has one of the following statuses: STARTED</li><li>CANCELLED – available when the job has one of the following statuses: OPEN, ACCEPTED, STARTED, OFFERS_SENT</li><li>OFFERS_SENT – not available as a target status for this operation</li></ul>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        externalId: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    ),
  putJobsJobIdVendor: oc
    .route({
      method: 'PUT',
      path: '/jobs/{jobId}/vendor',
      tags: ['Jobs (Classic)'],
      summary: 'Assigns vendor to a job in a project.',
      description: 'Assigns vendor to a job in a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        recalculateRates: v.optional(v.boolean()),
        vendorPriceProfileId: v.optional(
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
    ),
  getLicense: oc.route({
    method: 'GET',
    path: '/license',
    tags: ['License'],
    summary: 'Returns license content.',
    description: 'Returns license content.',
    successDescription: 'Success',
  }),
  postLicenseRefresh: oc.route({
    method: 'POST',
    path: '/license/refresh',
    tags: ['License'],
    summary: 'Refreshes license content.',
    description:
      'Refreshes license content. This method returns OK immediately and license is refreshed asynchronously. It takes a while (usually a few seconds) for the license to be actually refreshed.',
    successStatus: 204,
    successDescription: 'Success',
  }),
  postMacrosMacroIdRun: oc
    .route({
      method: 'POST',
      path: '/macros/{macroId}/run',
      tags: ['Macros'],
      summary: 'Executes a macro.',
      description:
        'Runs a specified macro on a specified list of items ("list" variable in the macro code). The list of items can be empty if the macro doesn\'t use it. Additional custom parameters can be provided to the macro when necessary ("params" variable in the macro code).\n\n <BR>Note: Macros that support parameters can be also run from GUI (Views in Home Portal),so they should also handle the empty parameters map (e.g. by defining default values when parameters are not provided).',
      successStatus: 201,
    })
    .input(
      v.object({
        macroId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postProjects: oc.route({
    method: 'POST',
    path: '/projects',
    tags: ['Projects (Classic)'],
    summary: 'Creates a new Classic Project.',
    description:
      'Creates a new Classic Project. If the specified service ID refers to Smart Project, 400 Bad Request is returned instead.',
    successStatus: 201,
  }),
  getProjectsFilesFileIdDownload: oc
    .route({
      method: 'GET',
      path: '/projects/files/{fileId}/download',
      tags: ['Projects (Classic)'],
      summary: 'Downloads a file.',
      description: 'Downloads a file.',
    })
    .input(v.object({ fileId: v.string() })),
  getProjectsIds: oc
    .route({
      method: 'GET',
      path: '/projects/ids',
      tags: ['Projects (Classic)'],
      summary: "Returns projects' internal identifiers.",
      description: "Returns projects' internal identifiers.",
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}',
      tags: ['Projects (Classic)'],
      summary: 'Returns project details.',
      description:
        'Returns project details. If the specified project ID refers to Smart Project, 400 Bad Request is returned instead.',
    })
    .input(v.object({ projectId: v.string(), embed: v.optional(v.string()) })),
  deleteProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}',
      tags: ['Projects (Classic)'],
      summary: 'Removes a project.',
      description: 'Removes a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ projectId: v.string() })),
  getProjectsProjectIdContacts: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/contacts',
      tags: ['Projects (Classic)'],
      summary: 'Returns contacts of a given project.',
      description: 'Returns contacts of a given project.',
    })
    .input(v.object({ projectId: v.string() })),
  putProjectsProjectIdContacts: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/contacts',
      tags: ['Projects (Classic)'],
      summary: 'Updates contacts of a given project.',
      description: 'Updates contacts of a given project.',
    })
    .input(
      v.object({
        projectId: v.string(),
        additionalIds: v.optional(
          v.pipe(
            v.array(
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
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        primaryId: v.optional(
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
        sendBackToId: v.optional(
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
    ),
  getProjectsProjectIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/customFields',
      tags: ['Projects (Classic)'],
      summary: 'Returns custom fields of a given project.',
      description: 'Returns custom fields of a given project.',
    })
    .input(v.object({ projectId: v.string() })),
  putProjectsProjectIdCustomFields: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/customFields',
      tags: ['Projects (Classic)'],
      summary: 'Updates custom fields of a given project.',
      description: 'Updates custom fields of a given project.',
    })
    .input(
      v.object({
        projectId: v.string(),
        customFields: v.optional(v.array(CustomFieldDTOSchema)),
        empty: v.optional(v.boolean()),
      }),
    ),
  getProjectsProjectIdDates: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/dates',
      tags: ['Projects (Classic)'],
      summary: 'Returns dates of a given project.',
      description: 'Returns dates of a given project.',
    })
    .input(v.object({ projectId: v.string() })),
  putProjectsProjectIdDates: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/dates',
      tags: ['Projects (Classic)'],
      summary: 'Updates dates of a given project.',
      description: 'Updates dates of a given project.',
    })
    .input(
      v.object({
        projectId: v.string(),
        actualDeliveryDate: v.optional(TimeDTOSchema),
        actualStartDate: v.optional(TimeDTOSchema),
        deadline: v.optional(TimeDTOSchema),
        startDate: v.optional(TimeDTOSchema),
      }),
    ),
  getProjectsProjectIdFinance: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/finance',
      tags: ['Projects (Classic)'],
      summary: 'Returns finance of a given project.',
      description: 'Returns finance of a given project.',
    })
    .input(v.object({ projectId: v.string() })),
  postProjectsProjectIdFinancePayables: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/finance/payables',
      tags: ['Projects (Classic)'],
      summary: 'Adds a payable to a project.',
      description: 'Adds a payable to a project.',
      successStatus: 201,
    })
    .input(
      v.object({
        projectId: v.string(),
        calculationUnitId: v.optional(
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
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  putProjectsProjectIdFinancePayablesPayableId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/finance/payables/{payableId}',
      tags: ['Projects (Classic)'],
      summary: 'Updates a payable.',
      description: 'Updates a payable.',
    })
    .input(
      v.object({
        projectId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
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
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  deleteProjectsProjectIdFinancePayablesPayableId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/finance/payables/{payableId}',
      tags: ['Projects (Classic)'],
      summary: 'Deletes a payable.',
      description: 'Deletes a payable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postProjectsProjectIdFinanceReceivables: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/finance/receivables',
      tags: ['Projects (Classic)'],
      summary: 'Adds a receivable to a project.',
      description: 'Adds a receivable to a project.',
      successStatus: 201,
    })
    .input(
      v.object({
        projectId: v.string(),
        calculationUnitId: v.optional(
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
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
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
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  putProjectsProjectIdFinanceReceivablesReceivableId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/finance/receivables/{receivableId}',
      tags: ['Projects (Classic)'],
      summary: 'Updates a receivable.',
      description: 'Updates a receivable.',
    })
    .input(
      v.object({
        projectId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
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
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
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
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  deleteProjectsProjectIdFinanceReceivablesReceivableId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/finance/receivables/{receivableId}',
      tags: ['Projects (Classic)'],
      summary: 'Deletes a receivable.',
      description: 'Deletes a receivable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProjectsProjectIdInstructions: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/instructions',
      tags: ['Projects (Classic)'],
      summary: 'Returns instructions of a given project.',
      description: 'Returns instructions of a given project.',
    })
    .input(v.object({ projectId: v.string() })),
  putProjectsProjectIdInstructions: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/instructions',
      tags: ['Projects (Classic)'],
      summary: 'Updates instructions of a given project.',
      description: 'Updates instructions of a given project.',
    })
    .input(
      v.object({
        projectId: v.string(),
        forProvider: v.optional(v.string()),
        fromCustomer: v.optional(v.string()),
        internal: v.optional(v.string()),
        notes: v.optional(v.string()),
        paymentNoteForCustomer: v.optional(v.string()),
        paymentNoteForVendor: v.optional(v.string()),
      }),
    ),
  postProjectsProjectIdLanguageCombinations: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/languageCombinations',
      tags: ['Projects (Classic)'],
      summary: 'Creates a new language combination for a given project without creating a task.',
      description:
        'Creates a new language combination for a given project without creating a task.',
      successStatus: 201,
    })
    .input(
      v.object({
        projectId: v.string(),
        sourceLanguageId: v.optional(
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
        targetLanguageId: v.optional(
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
    ),
  postProjectsProjectIdTasks: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/tasks',
      tags: ['Projects (Classic)'],
      summary: 'Creates a new task for a given project.',
      description:
        'Creates a new task for a given project.<p>\n  Required fields:\n  <ul>\n    <li>languageCombination</li>\n    <li>specializationId</li>\n    <li>workflowId</li>\n  </ul>\n</p>\n',
      successStatus: 201,
    })
    .input(
      v.object({
        projectId: v.string(),
        clientTaskPONumber: v.optional(v.pipe(v.string(), v.description('client task PO number'))),
        dates: v.optional(ProjectDatesDTOSchema),
        files: v.optional(v.pipe(v.array(TaskFileDTOSchema), v.description('files'))),
        instructions: v.optional(InstructionsDTOSchema),
        languageCombination: v.optional(CommonLanguageCombinationDTOSchema),
        name: v.optional(v.pipe(v.string(), v.description('name'))),
        people: v.optional(ClassicPeopleDTOSchema),
        specializationId: v.optional(
          v.pipe(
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
            v.description('specialization'),
          ),
        ),
        workflowId: v.optional(
          v.pipe(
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
            v.description('workflow'),
          ),
        ),
      }),
    ),
  getProvidersIds: oc
    .route({
      method: 'GET',
      path: '/providers/ids',
      tags: ['Vendors'],
      summary: "Returns providers' internal identifiers.",
      description: "Returns providers' internal identifiers.",
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getProvidersPersonsIds: oc
    .route({
      method: 'GET',
      path: '/providers/persons/ids',
      tags: ['Vendors'],
      summary: "Returns persons' internal identifiers.",
      description: "Returns persons' internal identifiers.",
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getProvidersPersonsPersonId: oc
    .route({
      method: 'GET',
      path: '/providers/persons/{personId}',
      tags: ['Vendors'],
      summary: 'Returns person details.',
      description: 'Returns person details.',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteProvidersPersonsPersonId: oc
    .route({
      method: 'DELETE',
      path: '/providers/persons/{personId}',
      tags: ['Vendors'],
      summary: 'Removes a person.',
      description: 'Removes a person.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProvidersPersonsPersonIdContact: oc
    .route({
      method: 'GET',
      path: '/providers/persons/{personId}/contact',
      tags: ['Vendors'],
      summary: 'Returns contact of a given person.',
      description: 'Returns contact of a given person.',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProvidersPersonsPersonIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/providers/persons/{personId}/customFields',
      tags: ['Vendors'],
      summary: 'Returns custom fields of a given person.',
      description: 'Returns custom fields of a given person.',
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postProvidersPersonsPersonIdNotificationInvitation: oc
    .route({
      method: 'POST',
      path: '/providers/persons/{personId}/notification/invitation',
      tags: ['Vendors'],
      summary: 'Sends invitation to Vendor Portal.',
      description: 'Sends invitation to Vendor Portal.',
      successStatus: 201,
    })
    .input(
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteProvidersPriceListsPriceListId: oc
    .route({
      method: 'DELETE',
      path: '/providers/priceLists/{priceListId}',
      tags: ['Vendors'],
      summary: 'Removes a provider price list.',
      description: 'Removes a provider price list.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        priceListId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProvidersProviderId: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}',
      tags: ['Vendors'],
      summary: 'Returns provider details.',
      description: 'Returns provider details.',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        embed: v.optional(v.string()),
      }),
    ),
  deleteProvidersProviderId: oc
    .route({
      method: 'DELETE',
      path: '/providers/{providerId}',
      tags: ['Vendors'],
      summary: 'Removes a provider.',
      description: 'Removes a provider.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProvidersProviderIdAddress: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/address',
      tags: ['Vendors'],
      summary: 'Returns address of a given provider.',
      description: 'Returns address of a given provider.',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProvidersProviderIdCompetencies: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/competencies',
      tags: ['Vendors'],
      summary: 'Returns competencies of a given provider.',
      description: 'Returns competencies of a given provider.',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProvidersProviderIdContact: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/contact',
      tags: ['Vendors'],
      summary: 'Returns contact of a given provider.',
      description: 'Returns contact of a given provider.',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProvidersProviderIdCorrespondenceAddress: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/correspondenceAddress',
      tags: ['Vendors'],
      summary: 'Returns correspondence address of a given provider.',
      description: 'Returns correspondence address of a given provider.',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getProvidersProviderIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/customFields',
      tags: ['Vendors'],
      summary: 'Returns custom fields of a given provider.',
      description: 'Returns custom fields of a given provider.',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postProvidersProviderIdNotificationInvitation: oc
    .route({
      method: 'POST',
      path: '/providers/{providerId}/notification/invitation',
      tags: ['Vendors'],
      summary: 'Sends invitations to Vendor Portal.',
      description: 'Sends invitations to Vendor Portal.',
      successStatus: 201,
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getQuotesIds: oc
    .route({
      method: 'GET',
      path: '/quotes/ids',
      tags: ['Quotes (Classic)'],
      summary: "Returns quotes' internal identifiers.",
      description: "Returns quotes' internal identifiers.",
    })
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getQuotesQuoteId: oc
    .route({
      method: 'GET',
      path: '/quotes/{quoteId}',
      tags: ['Quotes (Classic)'],
      summary: 'Returns quote details.',
      description:
        'Returns quote details. If the specified quote ID refers to Smart Quote, 400 Bad Request is returned instead.',
    })
    .input(v.object({ quoteId: v.string(), embed: v.optional(v.string()) })),
  deleteQuotesQuoteId: oc
    .route({
      method: 'DELETE',
      path: '/quotes/{quoteId}',
      tags: ['Quotes (Classic)'],
      summary: 'Removes a quote.',
      description: 'Removes a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string() })),
  postQuotesQuoteIdConfirmationSend: oc
    .route({
      method: 'POST',
      path: '/quotes/{quoteId}/confirmation/send',
      tags: ['Quotes (Classic)'],
      summary: 'Sends a quote for customer confirmation.',
      description:
        'Sends a quote for customer confirmation. Quote status is changed to SENT and a document is sent to the customer.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string() })),
  getQuotesQuoteIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/quotes/{quoteId}/customFields',
      tags: ['Quotes (Classic)'],
      summary: 'Returns custom fields of a given quote.',
      description: 'Returns custom fields of a given quote.',
    })
    .input(v.object({ quoteId: v.string() })),
  putQuotesQuoteIdCustomFields: oc
    .route({
      method: 'PUT',
      path: '/quotes/{quoteId}/customFields',
      tags: ['Quotes (Classic)'],
      summary: 'Updates custom fields of a given quote.',
      description: 'Updates custom fields of a given quote.',
    })
    .input(
      v.object({
        quoteId: v.string(),
        customFields: v.optional(v.array(CustomFieldDTOSchema)),
        empty: v.optional(v.boolean()),
      }),
    ),
  getQuotesQuoteIdDates: oc
    .route({
      method: 'GET',
      path: '/quotes/{quoteId}/dates',
      tags: ['Quotes (Classic)'],
      summary: 'Returns dates of a given quote.',
      description: 'Returns dates of a given quote.',
    })
    .input(v.object({ quoteId: v.string() })),
  getQuotesQuoteIdFinance: oc
    .route({
      method: 'GET',
      path: '/quotes/{quoteId}/finance',
      tags: ['Quotes (Classic)'],
      summary: 'Returns finance of a given quote.',
      description: 'Returns finance of a given quote.',
    })
    .input(v.object({ quoteId: v.string() })),
  postQuotesQuoteIdFinancePayables: oc
    .route({
      method: 'POST',
      path: '/quotes/{quoteId}/finance/payables',
      tags: ['Quotes (Classic)'],
      summary: 'Adds a payable.',
      description: 'Adds a payable.',
      successStatus: 201,
    })
    .input(
      v.object({
        quoteId: v.string(),
        calculationUnitId: v.optional(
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
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  putQuotesQuoteIdFinancePayablesPayableId: oc
    .route({
      method: 'PUT',
      path: '/quotes/{quoteId}/finance/payables/{payableId}',
      tags: ['Quotes (Classic)'],
      summary: 'Updates a payable.',
      description: 'Updates a payable.',
    })
    .input(
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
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
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  deleteQuotesQuoteIdFinancePayablesPayableId: oc
    .route({
      method: 'DELETE',
      path: '/quotes/{quoteId}/finance/payables/{payableId}',
      tags: ['Quotes (Classic)'],
      summary: 'Deletes a payable.',
      description: 'Deletes a payable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postQuotesQuoteIdFinanceReceivables: oc
    .route({
      method: 'POST',
      path: '/quotes/{quoteId}/finance/receivables',
      tags: ['Quotes (Classic)'],
      summary: 'Adds a receivable.',
      description: 'Adds a receivable.',
      successStatus: 201,
    })
    .input(
      v.object({
        quoteId: v.string(),
        calculationUnitId: v.optional(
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
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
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
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  putQuotesQuoteIdFinanceReceivablesReceivableId: oc
    .route({
      method: 'PUT',
      path: '/quotes/{quoteId}/finance/receivables/{receivableId}',
      tags: ['Quotes (Classic)'],
      summary: 'Updates a receivable.',
      description: 'Updates a receivable.',
    })
    .input(
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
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
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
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
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  deleteQuotesQuoteIdFinanceReceivablesReceivableId: oc
    .route({
      method: 'DELETE',
      path: '/quotes/{quoteId}/finance/receivables/{receivableId}',
      tags: ['Quotes (Classic)'],
      summary: 'Deletes a receivable.',
      description: 'Deletes a receivable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getQuotesQuoteIdInstructions: oc
    .route({
      method: 'GET',
      path: '/quotes/{quoteId}/instructions',
      tags: ['Quotes (Classic)'],
      summary: 'Returns instructions of a given quote.',
      description: 'Returns instructions of a given quote.',
    })
    .input(v.object({ quoteId: v.string() })),
  putQuotesQuoteIdInstructions: oc
    .route({
      method: 'PUT',
      path: '/quotes/{quoteId}/instructions',
      tags: ['Quotes (Classic)'],
      summary: 'Updates instructions of a given quote.',
      description: 'Updates instructions of a given quote.',
    })
    .input(
      v.object({
        quoteId: v.string(),
        forProvider: v.optional(v.string()),
        fromCustomer: v.optional(v.string()),
        internal: v.optional(v.string()),
        notes: v.optional(v.string()),
        paymentNoteForCustomer: v.optional(v.string()),
        paymentNoteForVendor: v.optional(v.string()),
      }),
    ),
  postQuotesQuoteIdLanguageCombinations: oc
    .route({
      method: 'POST',
      path: '/quotes/{quoteId}/languageCombinations',
      tags: ['Quotes (Classic)'],
      summary: 'Creates a new language combination for a given quote without creating a task.',
      description: 'Creates a new language combination for a given quote without creating a task.',
      successStatus: 201,
    })
    .input(
      v.object({
        quoteId: v.string(),
        sourceLanguageId: v.optional(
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
        targetLanguageId: v.optional(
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
    ),
  postQuotesQuoteIdStart: oc
    .route({
      method: 'POST',
      path: '/quotes/{quoteId}/start',
      tags: ['Quotes (Classic)'],
      summary: 'Starts a quote.',
      description: 'Starts a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string() })),
  postQuotesQuoteIdTasks: oc
    .route({
      method: 'POST',
      path: '/quotes/{quoteId}/tasks',
      tags: ['Quotes (Classic)'],
      summary: 'Creates a new task for a given quote.',
      description:
        'Creates a new task for a given quote. Required fields are presented in the example.',
      successStatus: 201,
    })
    .input(
      v.object({
        quoteId: v.string(),
        clientTaskPONumber: v.optional(v.pipe(v.string(), v.description('client task PO number'))),
        customFields: v.optional(
          v.partial(v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() })),
        ),
        dates: v.optional(ProjectDatesDTOSchema),
        finance: v.optional(TaskFinanceDTOSchema),
        id: v.optional(
          v.pipe(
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
            v.description('internal identifier'),
          ),
        ),
        idNumber: v.optional(v.pipe(v.string(), v.description('identifier'))),
        instructions: v.optional(InstructionsDTOSchema),
        jobs: v.optional(TaskJobsDTOSchema),
        languageCombination: v.optional(CommonLanguageCombinationDTOSchema),
        name: v.optional(v.pipe(v.string(), v.description('name'))),
        people: v.optional(ClassicPeopleDTOSchema),
        projectId: v.optional(
          v.pipe(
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
            v.description("project's internal identifier"),
          ),
        ),
      }),
    ),
  postReportsExportXml: oc.route({
    method: 'POST',
    path: '/reports/export/xml',
    tags: ['Reports'],
    summary: 'Exports reports definition to XML.',
    description: 'Exports reports definition to XML.',
    successStatus: 201,
  }),
  postReportsImportXml: oc.route({
    method: 'POST',
    path: '/reports/import/xml',
    tags: ['Reports'],
    summary: 'Imports reports definition from XML.',
    description:
      'Imports a report definition from an XML using a file token. To obtain the token, you first need to upload a temporary XML file, as specified in the Files section. Note that the name of the imported report must be unique.',
    successStatus: 201,
  }),
  deleteReportsReportId: oc
    .route({
      method: 'DELETE',
      path: '/reports/{reportId}',
      tags: ['Reports'],
      summary: 'Removes a report.',
      description: 'Removes a report.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postReportsReportIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/reports/{reportId}/duplicate',
      tags: ['Reports'],
      summary: 'Duplicates a report.',
      description: 'Duplicates a report.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putReportsReportIdPreferred: oc
    .route({
      method: 'PUT',
      path: '/reports/{reportId}/preferred',
      tags: ['Reports'],
      summary: 'Marks report as preferred or not.',
      description: 'Marks report as preferred or not.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReportsReportIdResultCsv: oc
    .route({
      method: 'GET',
      path: '/reports/{reportId}/result/csv',
      tags: ['Reports'],
      summary: 'Generates CSV content for a report.',
      description: 'Generates CSV content for a report.',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReportsReportIdResultPrinterFriendly: oc
    .route({
      method: 'GET',
      path: '/reports/{reportId}/result/printerFriendly',
      tags: ['Reports'],
      summary: 'Generates printer friendly content for a report.',
      description: 'Generates printer friendly content for a report.',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getServicesActive: oc
    .route({
      method: 'GET',
      path: '/services/active',
      tags: ['Dictionaries'],
      summary: 'Returns active services list',
      description: 'Returns active workflows list',
    })
    .input(v.object({ nameEquals: v.optional(v.string()) })),
  getServicesAll: oc
    .route({
      method: 'GET',
      path: '/services/all',
      tags: ['Dictionaries'],
      summary: 'Returns services list',
      description: 'Returns workflows list. Both active and not active ones.',
    })
    .input(v.object({ nameEquals: v.optional(v.string()) })),
  getSubscription: oc.route({
    method: 'GET',
    path: '/subscription',
    tags: ['Subscription'],
    summary: 'Returns all subscriptions',
    description:
      'Returns all subscriptions. Subscriptions are automatically removed if they do not work (ie. if 404 status is returned). To improve notification reliability one can use this method to check if subscription is still active and re-subscribe if necessary.',
  }),
  postSubscription: oc.route({
    method: 'POST',
    path: '/subscription',
    tags: ['Subscription'],
    summary: 'Subscribe to event',
    description: 'Subscribe to event. Returns subscription Id.',
    successStatus: 201,
    successDescription: 'Success',
  }),
  getSubscriptionSupports: oc.route({
    method: 'GET',
    path: '/subscription/supports',
    tags: ['Subscription'],
    summary: 'This method can be used to determine if hooks are supported.',
    description: 'This method can be used to determine if hooks are supported.',
  }),
  deleteSubscriptionSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/subscription/{subscriptionId}',
      tags: ['Subscription'],
      summary: 'Unsubscribe from event',
      description: 'Unsubscribe from job status changed event',
      successDescription: 'Success',
    })
    .input(v.object({ subscriptionId: v.string() })),
  deleteTasksTaskId: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskId}',
      tags: ['Tasks (Classic)'],
      summary: 'Removes a task.',
      description: 'Removes a task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.string(),
        removeFilesFromDisc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        removeExternalProjects: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        forceJobsRemoval: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  putTasksTaskIdClientTaskPONumber: oc
    .route({
      method: 'PUT',
      path: '/tasks/{taskId}/clientTaskPONumber',
      tags: ['Tasks (Classic)'],
      summary: 'Updates Client Task PO Number of a given task.',
      description: 'Updates Client Task PO Number of a given task.',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string(), value: v.optional(v.string()) })),
  getTasksTaskIdContacts: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}/contacts',
      tags: ['Tasks (Classic)'],
      summary: 'Returns contacts of a given task.',
      description: 'Returns contacts of a given task.',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string() })),
  putTasksTaskIdContacts: oc
    .route({
      method: 'PUT',
      path: '/tasks/{taskId}/contacts',
      tags: ['Tasks (Classic)'],
      summary: 'Updates contacts of a given task.',
      description: 'Updates contacts of a given task.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.string(),
        additionalIds: v.optional(
          v.pipe(
            v.array(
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
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        primaryId: v.optional(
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
        sendBackToId: v.optional(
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
    ),
  getTasksTaskIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}/customFields',
      tags: ['Tasks (Classic)'],
      summary: 'Returns custom fields of a given task.',
      description: 'Returns custom fields of a given task.',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string() })),
  putTasksTaskIdCustomFields: oc
    .route({
      method: 'PUT',
      path: '/tasks/{taskId}/customFields',
      tags: ['Tasks (Classic)'],
      summary: 'Updates custom fields of a given task.',
      description: 'Updates custom fields of a given task.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.string(),
        customFields: v.optional(v.array(CustomFieldDTOSchema)),
        empty: v.optional(v.boolean()),
      }),
    ),
  getTasksTaskIdDates: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}/dates',
      tags: ['Tasks (Classic)'],
      summary: 'Returns dates of a given task.',
      description: 'Returns dates of a given task.',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string() })),
  putTasksTaskIdDates: oc
    .route({
      method: 'PUT',
      path: '/tasks/{taskId}/dates',
      tags: ['Tasks (Classic)'],
      summary: 'Updates dates of a given task.',
      description: 'Updates dates of a given task.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.string(),
        actualDeliveryDate: v.optional(TimeDTOSchema),
        actualStartDate: v.optional(TimeDTOSchema),
        deadline: v.optional(TimeDTOSchema),
        startDate: v.optional(TimeDTOSchema),
      }),
    ),
  getTasksTaskIdFiles: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}/files',
      tags: ['Tasks (Classic)'],
      summary: 'Returns lists of files of a given task.',
      description:
        'Returns several lists of files for a given task: input files divided by type, output files, bundles, files per job, preview files.',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string() })),
  postTasksTaskIdFilesInput: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskId}/files/input',
      tags: ['Tasks (Classic)'],
      summary: 'Adds files to a given task.',
      description: 'Adds files to a given task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.string(),
        content: v.optional(v.string()),
        name: v.optional(v.string()),
        token: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    ),
  getTasksTaskIdInstructions: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}/instructions',
      tags: ['Tasks (Classic)'],
      summary: 'Returns instructions of a given task.',
      description: 'Returns instructions of a given task.',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string() })),
  putTasksTaskIdInstructions: oc
    .route({
      method: 'PUT',
      path: '/tasks/{taskId}/instructions',
      tags: ['Tasks (Classic)'],
      summary: 'Updates instructions of a given task.',
      description: 'Updates instructions of a given task.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.string(),
        forProvider: v.optional(v.string()),
        fromCustomer: v.optional(v.string()),
        internal: v.optional(v.string()),
        notes: v.optional(v.string()),
        paymentNoteForCustomer: v.optional(v.string()),
        paymentNoteForVendor: v.optional(v.string()),
      }),
    ),
  putTasksTaskIdName: oc
    .route({
      method: 'PUT',
      path: '/tasks/{taskId}/name',
      tags: ['Tasks (Classic)'],
      summary: 'Updates name of a given task.',
      description: 'Updates name of a given task.',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string(), value: v.optional(v.string()) })),
  getTasksTaskIdProgress: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskId}/progress',
      tags: ['Tasks (Classic)'],
      summary: 'Returns progress of a given task.',
      description:
        "Returns progress of a given task. Progress contains information about task's status (ie. opened or ready) and current phase (ie. translation). Workflow phase is defined as the first one which contains not ready jobs (ie. opened or started). When no such job exists then workflow phase is not included.",
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string() })),
  postTasksTaskIdStart: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskId}/start',
      tags: ['Tasks (Classic)'],
      summary: 'Starts a task.',
      description: 'Starts a task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.string() })),
  getUsers: oc.route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Returns list of simple users representations',
    description: 'Returns list of simple users representations',
  }),
  getUsersMe: oc.route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Returns currently signed in user details.',
    description: 'Returns currently signed in user details.',
  }),
  getUsersMeTimeZone: oc.route({
    method: 'GET',
    path: '/users/me/timeZone',
    tags: ['Users'],
    summary: 'Returns time zone preferred by user currently signed in.',
    description: 'Returns time zone preferred by user currently signed in.',
  }),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Returns user details.',
      description: 'Returns user details.',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Updates an existing user.',
      description: 'Updates an existing user.',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFields: v.optional(
          v.partial(v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() })),
        ),
        email: v.optional(v.string()),
        firstName: v.optional(v.string()),
        gender: v.optional(v.string()),
        id: v.optional(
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
        lastName: v.optional(v.string()),
        login: v.optional(v.string()),
        mobilePhone: v.optional(v.string()),
        phone: v.optional(v.string()),
        positionName: v.optional(v.string()),
        timeZoneId: v.optional(v.string()),
        userGroupName: v.optional(v.string()),
      }),
    ),
  getUsersUserIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/customFields',
      tags: ['Users'],
      summary: 'Returns custom fields of a given user.',
      description: 'Returns custom fields of a given user.',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putUsersUserIdCustomFields: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}/customFields',
      tags: ['Users'],
      summary: 'Updates custom fields of a given user.',
      description: 'Updates custom fields of a given user.',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFields: v.optional(v.array(CustomFieldDTOSchema)),
        empty: v.optional(v.boolean()),
      }),
    ),
  getUsersUserIdCustomFieldsCustomFieldKey: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/customFields/{customFieldKey}',
      tags: ['Users'],
      summary: 'Returns custom field of a given user.',
      description: 'Returns custom field of a given user.',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFieldKey: v.string(),
      }),
    ),
  putUsersUserIdCustomFieldsCustomFieldKey: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}/customFields/{customFieldKey}',
      tags: ['Users'],
      summary: 'Updates given custom field of a given user.',
      description: 'Updates given custom field of a given user.',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFieldKey: v.string(),
        key: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(
          v.picklist([
            'TEXT',
            'DATE',
            'DATE_AND_TIME',
            'NUMBER',
            'CHECKBOX',
            'SELECTION',
            'MULTI_SELECTION',
          ]),
        ),
        value: v.optional(v.object({})),
      }),
    ),
  putUsersUserIdPassword: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}/password',
      tags: ['Users'],
      summary: "Sets user's password to a new value.",
      description: "Sets user's password to a new value.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getV2JobsForExternalId: oc
    .route({ method: 'GET', path: '/v2/jobs/for-external-id', tags: ['Jobs (Smart)(v2)'] })
    .input(
      v.object({ externalProjectId: v.optional(v.string()), externalId: v.optional(v.string()) }),
    ),
  getV2JobsJobId: oc
    .route({
      method: 'GET',
      path: '/v2/jobs/{jobId}',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Returns details for a job.',
      description: 'Returns details for a job.',
    })
    .input(v.object({ jobId: v.string() })),
  putV2JobsJobIdDates: oc
    .route({
      method: 'PUT',
      path: '/v2/jobs/{jobId}/dates',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Updates dates of a given job.',
      description: 'Updates dates of a given job.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        actualEndDate: v.optional(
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
        actualStartDate: v.optional(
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
        deadline: v.optional(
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
        startDate: v.optional(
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
    ),
  postV2JobsJobIdFilesAddExternalLink: oc
    .route({
      method: 'POST',
      path: '/v2/jobs/{jobId}/files/addExternalLink',
      tags: ['Jobs (Smart)(v2)'],
      successStatus: 201,
    })
    .input(
      v.object({
        jobId: v.string(),
        category: v.optional(v.string()),
        externalInfo: v.optional(v.record(v.string(), v.string())),
        filename: v.optional(v.string()),
        languageCombinationIds: v.optional(v.array(LanguageCombinationDtoSchema)),
        languageIds: v.optional(
          v.array(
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
        ),
      }),
    ),
  getV2JobsJobIdFilesDelivered: oc
    .route({
      method: 'GET',
      path: '/v2/jobs/{jobId}/files/delivered',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Returns list of files delivered in the job.',
      description: 'Returns list of files delivered in the job.',
    })
    .input(v.object({ jobId: v.string() })),
  putV2JobsJobIdFilesDeliveredAdd: oc
    .route({
      method: 'PUT',
      path: '/v2/jobs/{jobId}/files/delivered/add',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Adds files to the project as delivered in the job.',
      description:
        'Adds files to the project as delivered in the job. The files have to be uploaded beforehand (see "POST /jobs/{jobId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ jobId: v.string(), files: v.optional(v.array(FileCategorizationDtoSchema)) }),
    ),
  postV2JobsJobIdFilesDeliveredAddLink: oc
    .route({
      method: 'POST',
      path: '/v2/jobs/{jobId}/files/delivered/addLink',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Adds file link to the project as a link delivered in the job.',
      description:
        'Adds file link to the project as a link delivered in the job. The following properties can be specified for each file link:<ul><li>url (required, 400 Bad Request is returned otherwise)</li><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      successStatus: 201,
    })
    .input(
      v.object({
        jobId: v.string(),
        fileLinks: v.optional(v.array(FileLinkCategorizationDtoSchema)),
      }),
    ),
  postV2JobsJobIdFilesDeliveredUpload: oc
    .route({
      method: 'POST',
      path: '/v2/jobs/{jobId}/files/delivered/upload',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Uploads file to the project as a file delivered in the job.',
      description:
        'Uploads file to the project as a file delivered in the job. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /jobs/{jobId}/files/add" operation).',
      successStatus: 201,
    })
    .input(v.object({ jobId: v.string() })),
  getV2JobsJobIdFilesSharedReferenceFiles: oc
    .route({
      method: 'GET',
      path: '/v2/jobs/{jobId}/files/sharedReferenceFiles',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Returns list of files shared with the job as Reference Files.',
      description: 'Returns list of files shared with the job as Reference Files.',
    })
    .input(v.object({ jobId: v.string() })),
  putV2JobsJobIdFilesSharedReferenceFilesShare: oc
    .route({
      method: 'PUT',
      path: '/v2/jobs/{jobId}/files/sharedReferenceFiles/share',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Shares selected files as Reference Files with a job in a project.',
      description:
        'Shares selected files as Reference Files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were already shared with the job. If a file was shared with the job as Work File, it will now be shared as Reference File (and not as Work File).',
    })
    .input(v.object({ jobId: v.string() })),
  getV2JobsJobIdFilesSharedWorkFiles: oc
    .route({
      method: 'GET',
      path: '/v2/jobs/{jobId}/files/sharedWorkFiles',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Returns list of files shared with the job as Work Files.',
      description: 'Returns list of files shared with the job as Work Files.',
    })
    .input(v.object({ jobId: v.string() })),
  putV2JobsJobIdFilesSharedWorkFilesShare: oc
    .route({
      method: 'PUT',
      path: '/v2/jobs/{jobId}/files/sharedWorkFiles/share',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Shares selected files as Work Files with a job in a project.',
      description:
        'Shares selected files as Work Files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were already shared with the job. If a file was shared with the job as Reference File, it will now be shared as Work File (and not as Reference File).',
    })
    .input(v.object({ jobId: v.string() })),
  putV2JobsJobIdFilesStopSharing: oc
    .route({
      method: 'PUT',
      path: '/v2/jobs/{jobId}/files/stopSharing',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Stops sharing selected files with a job in a project.',
      description:
        'Stops sharing selected files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were not shared with the job.',
    })
    .input(v.object({ jobId: v.string() })),
  putV2JobsJobIdInstructions: oc
    .route({
      method: 'PUT',
      path: '/v2/jobs/{jobId}/instructions',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Updates instructions for a job.',
      description:
        'Updates instructions for a job. See also "PUT /projects/{projectId}/vendorInstructions" and "PUT /quotes/{quoteId}/vendorInstructions" for updating instructions for all jobs in a project or quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ jobId: v.string(), value: v.optional(v.string()) })),
  putV2JobsJobIdStatus: oc
    .route({
      method: 'PUT',
      path: '/v2/jobs/{jobId}/status',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Changes job status if possible (400 Bad Request is returned otherwise).',
      description:
        'Changes job status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys:<ul><li>OPEN – available when the job has one of the following statuses: ACCEPTED, CANCELED</li><li>ACCEPTED – available when the job has one of the following statuses: OPEN (Vendor and dates have to be set before calling the operation), STARTED</li><li>STARTED – available when the job has one of the following statuses: ACCEPTED, READY</li><li>READY – available when the job has one of the following statuses: STARTED</li><li>CANCELLED – available when the job has one of the following statuses: OPEN, ACCEPTED, STARTED, OFFERS_SENT</li><li>OFFERS_SENT – not available as a target status for this operation</li></ul>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        externalId: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    ),
  putV2JobsJobIdVendor: oc
    .route({
      method: 'PUT',
      path: '/v2/jobs/{jobId}/vendor',
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Assigns vendor to a job in a project.',
      description: 'Assigns vendor to a job in a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        vendorPriceProfileId: v.optional(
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
    ),
  postV2Projects: oc
    .route({
      method: 'POST',
      path: '/v2/projects',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Creates a new Smart Project.',
      description:
        'Creates a new Smart Project. If the specified service ID refers to Classic Project, 400 Bad Request is returned instead.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(ProjectCreateDTOSchema),
  postV2ProjectsFilesArchive: oc
    .route({
      method: 'POST',
      path: '/v2/projects/files/archive',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Prepares a ZIP archive that contains the specified files.',
      description: 'Prepares a ZIP archive that contains the specified files.',
      successStatus: 201,
    })
    .input(FilesDtoSchema),
  getV2ProjectsFilesFileId: oc
    .route({
      method: 'GET',
      path: '/v2/projects/files/{fileId}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns details of a file.',
      description: 'Returns details of a file.',
    })
    .input(v.object({ fileId: v.string() })),
  getV2ProjectsFilesFileIdDownloadFileName: oc
    .route({
      method: 'GET',
      path: '/v2/projects/files/{fileId}/download/{fileName}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Downloads a file content.',
      description: 'Downloads a file content.',
    })
    .input(v.object({ fileId: v.string(), fileName: v.string() })),
  getV2ProjectsForExternalIdExternalProjectId: oc
    .route({
      method: 'GET',
      path: '/v2/projects/for-external-id/{externalProjectId}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns project details.',
      description: 'Returns project details.',
    })
    .input(v.object({ externalProjectId: v.string() })),
  getV2ProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns project details.',
      description:
        'Returns project details. If the specified project ID refers to Classic Project, 400 Bad Request is returned instead.',
    })
    .input(v.object({ projectId: v.string() })),
  postV2ProjectsProjectIdAddJob: oc
    .route({
      method: 'POST',
      path: '/v2/projects/{projectId}/addJob',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns process id.',
      successStatus: 201,
    })
    .input(v.object({ projectId: v.string() })),
  getV2ProjectsProjectIdCatToolProject: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}/catToolProject',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns if cat tool project is created or queued.',
    })
    .input(v.object({ projectId: v.string() })),
  getV2ProjectsProjectIdClientContacts: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}/clientContacts',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns Client Contacts information for a project.',
      description: 'Returns Client Contacts information for a project',
    })
    .input(v.object({ projectId: v.string() })),
  putV2ProjectsProjectIdClientContacts: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/clientContacts',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Client Contacts for a project.',
      description: 'Updates Client Contacts for a project.',
    })
    .input(
      v.object({
        projectId: v.string(),
        additionalIds: v.optional(
          v.pipe(
            v.array(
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
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        primaryId: v.optional(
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
    ),
  putV2ProjectsProjectIdClientDeadline: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/clientDeadline',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Client Deadline for a project.',
      description: 'Updates Client Deadline for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        value: v.optional(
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
    ),
  putV2ProjectsProjectIdClientNotes: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/clientNotes',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Client Notes for a project.',
      description: 'Updates Client Notes for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ projectId: v.string(), value: v.optional(v.string()) })),
  putV2ProjectsProjectIdClientReferenceNumber: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/clientReferenceNumber',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Client Reference Number for a project.',
      description: 'Updates Client Reference Number for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ projectId: v.string(), value: v.optional(v.string()) })),
  getV2ProjectsProjectIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}/customFields',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns a list of custom field keys and values for a project.',
      description: 'Returns a list of custom field keys and values for a project.',
    })
    .input(v.object({ projectId: v.string() })),
  putV2ProjectsProjectIdCustomFieldsKey: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/customFields/{key}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates a custom field with a specified key in a project',
      description: 'Updates a custom field with a specified key in a project',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ projectId: v.string(), key: v.string(), value: v.optional(v.object({})) })),
  getV2ProjectsProjectIdFiles: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}/files',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns list of files in a project.',
      description:
        'Returns list of files in a project. Only files added to the project (i.e. files that have assigned category and languages) are listed.',
    })
    .input(v.object({ projectId: v.string() })),
  putV2ProjectsProjectIdFilesAdd: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/files/add',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Adds files to the project as added by PM.',
      description:
        'Adds files to the project as added by PM. The files have to be uploaded beforehand (see "POST /v2/projects/{projectId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ projectId: v.string(), files: v.optional(v.array(FileCategorizationDtoSchema)) }),
    ),
  postV2ProjectsProjectIdFilesAddExternalLink: oc
    .route({
      method: 'POST',
      path: '/v2/projects/{projectId}/files/addExternalLink',
      tags: ['Projects (Smart)(v2)'],
      successStatus: 201,
    })
    .input(
      v.object({
        projectId: v.string(),
        category: v.optional(v.string()),
        externalInfo: v.optional(v.record(v.string(), v.string())),
        filename: v.optional(v.string()),
        languageCombinationIds: v.optional(v.array(LanguageCombinationDtoSchema)),
        languageIds: v.optional(
          v.array(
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
        ),
      }),
    ),
  postV2ProjectsProjectIdFilesAddLink: oc
    .route({
      method: 'POST',
      path: '/v2/projects/{projectId}/files/addLink',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Adds file links to the project as added by PM.',
      description:
        'Adds file links to the project as added by PM. The following properties can be specified for each file link:<ul><li>url (required, 400 Bad Request is returned otherwise)</li><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      successStatus: 201,
    })
    .input(
      v.object({
        projectId: v.string(),
        fileLinks: v.optional(v.array(FileLinkCategorizationDtoSchema)),
      }),
    ),
  getV2ProjectsProjectIdFilesDeliverable: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}/files/deliverable',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns list of files in a project, that are ready to be delivered to client.',
      description:
        'Returns list of files in a project, that are ready to be delivered to client. A file is considered deliverable to client when all of the following criteria are met:<ul><li>the file was added to a job in the last step in the process</li><li>the file is marked as verified (if it was added in a verification step and the file is verifiable, according to its category)</li><li>the job is finished (has Ready status)</li></ul>',
    })
    .input(v.object({ projectId: v.string() })),
  postV2ProjectsProjectIdFilesUpload: oc
    .route({
      method: 'POST',
      path: '/v2/projects/{projectId}/files/upload',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Uploads file to the project as a file uploaded by PM.',
      description:
        'Uploads file to the project as a file uploaded by PM. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /v2/projects/{projectId}/files/add" operation',
      successStatus: 201,
    })
    .input(v.object({ projectId: v.string() })),
  getV2ProjectsProjectIdFinance: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}/finance',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns finance information for a project.',
      description: 'Returns finance information for a project.',
    })
    .input(v.object({ projectId: v.string() })),
  postV2ProjectsProjectIdFinancePayables: oc
    .route({
      method: 'POST',
      path: '/v2/projects/{projectId}/finance/payables',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Adds a payable to a project.',
      description: 'Adds a payable to a project.',
      successStatus: 201,
    })
    .input(
      v.object({
        projectId: v.string(),
        calculationUnitId: v.optional(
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
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  putV2ProjectsProjectIdFinancePayablesPayableId: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/finance/payables/{payableId}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates a payable.',
      description: 'Updates a payable.',
    })
    .input(
      v.object({
        projectId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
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
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  deleteV2ProjectsProjectIdFinancePayablesPayableId: oc
    .route({
      method: 'DELETE',
      path: '/v2/projects/{projectId}/finance/payables/{payableId}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Deletes a payable.',
      description: 'Deletes a payable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postV2ProjectsProjectIdFinanceReceivables: oc
    .route({
      method: 'POST',
      path: '/v2/projects/{projectId}/finance/receivables',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Adds a receivable to a project.',
      description: 'Adds a receivable to a project.',
      successStatus: 201,
    })
    .input(
      v.object({
        projectId: v.string(),
        calculationUnitId: v.optional(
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
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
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
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  putV2ProjectsProjectIdFinanceReceivablesReceivableId: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/finance/receivables/{receivableId}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates a receivable.',
      description: 'Updates a receivable.',
    })
    .input(
      v.object({
        projectId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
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
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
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
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  deleteV2ProjectsProjectIdFinanceReceivablesReceivableId: oc
    .route({
      method: 'DELETE',
      path: '/v2/projects/{projectId}/finance/receivables/{receivableId}',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Deletes a receivable.',
      description: 'Deletes a receivable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putV2ProjectsProjectIdInternalNotes: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/internalNotes',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Internal Notes for a project.',
      description: 'Updates Internal Notes for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ projectId: v.string(), value: v.optional(v.string()) })),
  getV2ProjectsProjectIdJobs: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}/jobs',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns list of jobs in a project.',
      description: 'Returns list of jobs in a project.',
    })
    .input(v.object({ projectId: v.string() })),
  putV2ProjectsProjectIdOrderDate: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/orderDate',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Order Date for a project.',
      description: 'Updates Order Date for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        value: v.optional(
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
    ),
  getV2ProjectsProjectIdProcess: oc
    .route({
      method: 'GET',
      path: '/v2/projects/{projectId}/process',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns process id.',
    })
    .input(v.object({ projectId: v.string() })),
  putV2ProjectsProjectIdSourceLanguage: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/sourceLanguage',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates source language for a project.',
      description: 'Updates source language for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        sourceLanguageId: v.optional(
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
    ),
  putV2ProjectsProjectIdSpecialization: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/specialization',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates specialization for a project.',
      description: 'Updates specialization for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        specializationId: v.optional(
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
    ),
  putV2ProjectsProjectIdStatus: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/status',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Changes project status if possible (400 Bad Request is returned otherwise).',
      description:
        'Changes project status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys: <ul><li>CANCELLED – available when the job has one of the following statuses: OPEN, STARTED</li></ul>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ projectId: v.string(), status: v.optional(v.string()) })),
  putV2ProjectsProjectIdTargetLanguages: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/targetLanguages',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates target languages for a project.',
      description: 'Updates target languages for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        projectId: v.string(),
        targetLanguageIds: v.optional(
          v.array(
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
        ),
      }),
    ),
  putV2ProjectsProjectIdVendorInstructions: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/vendorInstructions',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates instructions for all vendors performing the jobs in a project.',
      description:
        'Updates instructions for all vendors performing the jobs in a project. See also "PUT /jobs/{jobId}/instructions" for updating instructions for a specific job in a project or quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ projectId: v.string(), value: v.optional(v.string()) })),
  putV2ProjectsProjectIdVolume: oc
    .route({
      method: 'PUT',
      path: '/v2/projects/{projectId}/volume',
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates volume for a project.',
      description: 'Updates volume for a project.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ projectId: v.string(), value: v.optional(v.number()) })),
  postV2Quotes: oc
    .route({
      method: 'POST',
      path: '/v2/quotes',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Creates a new Smart Quote.',
      description:
        'Creates a new Smart Quote. If the specified service ID refers to Classic Quote, 400 Bad Request is returned instead.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(QuoteCreateDTOSchema),
  postV2QuotesFilesArchive: oc.route({
    method: 'POST',
    path: '/v2/quotes/files/archive',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Prepares a ZIP archive that contains the specified files.',
    description: 'Prepares a ZIP archive that contains the specified files.',
    successStatus: 201,
  }),
  getV2QuotesFilesFileId: oc
    .route({
      method: 'GET',
      path: '/v2/quotes/files/{fileId}',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns details of a file.',
      description: 'Returns details of a file.',
    })
    .input(v.object({ fileId: v.string() })),
  getV2QuotesFilesFileIdDownloadFileName: oc
    .route({
      method: 'GET',
      path: '/v2/quotes/files/{fileId}/download/{fileName}',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Downloads a file content.',
      description: 'Downloads a file content.',
    })
    .input(v.object({ fileId: v.string(), fileName: v.string() })),
  getV2QuotesQuoteId: oc
    .route({
      method: 'GET',
      path: '/v2/quotes/{quoteId}',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns quote details.',
      description:
        'Returns quote details. If the specified quote ID refers to Classic Quote, 400 Bad Request is returned instead.',
    })
    .input(v.object({ quoteId: v.string() })),
  putV2QuotesQuoteIdBusinessDays: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/businessDays',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Business Days for a quote.',
      description: 'Updates Business Days for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string() })),
  getV2QuotesQuoteIdClientContacts: oc
    .route({
      method: 'GET',
      path: '/v2/quotes/{quoteId}/clientContacts',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns Client Contacts information for a quote.',
      description: 'Returns Client Contacts information for a quote.',
    })
    .input(v.object({ quoteId: v.string() })),
  putV2QuotesQuoteIdClientContacts: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/clientContacts',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Client Contacts for a quote.',
      description: 'Updates Client Contacts for a quote.',
    })
    .input(v.object({ quoteId: v.string() })),
  putV2QuotesQuoteIdClientNotes: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/clientNotes',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Client Notes for a quote.',
      description: 'Updates Client Notes for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string(), value: v.optional(v.string()) })),
  putV2QuotesQuoteIdClientReferenceNumber: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/clientReferenceNumber',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Client Reference Number for a quote.',
      description: 'Updates Client Reference Number for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string(), value: v.optional(v.string()) })),
  getV2QuotesQuoteIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/v2/quotes/{quoteId}/customFields',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns a list of custom field keys and values for a project.',
      description: 'Returns a list of custom field keys and values for a project.',
    })
    .input(v.object({ quoteId: v.string() })),
  putV2QuotesQuoteIdCustomFieldsKey: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/customFields/{key}',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates a custom field with a specified key in a quote.',
      description: 'Updates a custom field with a specified key in a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string(), key: v.string(), value: v.optional(v.object({})) })),
  putV2QuotesQuoteIdExpectedDeliveryDate: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/expectedDeliveryDate',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Expected Delivery Date for a quote.',
      description: 'Updates Expected Delivery Date for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        value: v.optional(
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
    ),
  getV2QuotesQuoteIdFiles: oc
    .route({
      method: 'GET',
      path: '/v2/quotes/{quoteId}/files',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns list of files in a quote.',
      description:
        'Returns list of files in a quote. Only files added to the quote (i.e. files that have assigned category and languages) are listed.',
    })
    .input(v.object({ quoteId: v.string() })),
  putV2QuotesQuoteIdFilesAdd: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/files/add',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Adds files to the quote as added by PM.',
      description:
        'Adds files to the quote as added by PM. The files have to be uploaded beforehand (see "POST v2/quotes/{quoteId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        value: v.optional(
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
    ),
  postV2QuotesQuoteIdFilesUpload: oc
    .route({
      method: 'POST',
      path: '/v2/quotes/{quoteId}/files/upload',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Uploads file to the quote as a file uploaded by PM.',
      description:
        'Uploads file to the quote as a file uploaded by PM. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /v2/quotes/{quoteId}/files/add" operation).',
      successStatus: 201,
    })
    .input(v.object({ quoteId: v.string() })),
  getV2QuotesQuoteIdFinance: oc
    .route({
      method: 'GET',
      path: '/v2/quotes/{quoteId}/finance',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns finance information for a quote.',
      description: 'Returns finance information for a quote.',
    })
    .input(v.object({ quoteId: v.string() })),
  postV2QuotesQuoteIdFinancePayables: oc
    .route({
      method: 'POST',
      path: '/v2/quotes/{quoteId}/finance/payables',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Adds a payable to a quote.',
      description: 'Adds a payable to a quote.',
      successStatus: 201,
    })
    .input(
      v.object({
        quoteId: v.string(),
        calculationUnitId: v.optional(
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
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  putV2QuotesQuoteIdFinancePayablesPayableId: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/finance/payables/{payableId}',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates a payable.',
      description: 'Updates a payable.',
    })
    .input(
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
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
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  deleteV2QuotesQuoteIdFinancePayablesPayableId: oc
    .route({
      method: 'DELETE',
      path: '/v2/quotes/{quoteId}/finance/payables/{payableId}',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Deletes a payable.',
      description: 'Deletes a payable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postV2QuotesQuoteIdFinanceReceivables: oc
    .route({
      method: 'POST',
      path: '/v2/quotes/{quoteId}/finance/receivables',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Adds a receivable to a quote.',
      description: 'Adds a receivable to a quote.',
      successStatus: 201,
    })
    .input(
      v.object({
        quoteId: v.string(),
        calculationUnitId: v.optional(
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
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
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
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  putV2QuotesQuoteIdFinanceReceivablesReceivableId: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/finance/receivables/{receivableId}',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates a receivable.',
      description: 'Updates a receivable.',
    })
    .input(
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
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
        currencyId: v.optional(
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
        description: v.optional(v.string()),
        id: v.optional(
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
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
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
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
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
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    ),
  deleteV2QuotesQuoteIdFinanceReceivablesReceivableId: oc
    .route({
      method: 'DELETE',
      path: '/v2/quotes/{quoteId}/finance/receivables/{receivableId}',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Deletes a receivable.',
      description: 'Deletes a receivable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putV2QuotesQuoteIdInternalNotes: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/internalNotes',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Internal Notes for a quote.',
      description: 'Updates Internal Notes for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string(), value: v.optional(v.string()) })),
  getV2QuotesQuoteIdJobs: oc
    .route({
      method: 'GET',
      path: '/v2/quotes/{quoteId}/jobs',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns list of jobs in a quote.',
      description: 'Returns list of jobs in a quote.',
    })
    .input(v.object({ quoteId: v.string() })),
  putV2QuotesQuoteIdQuoteExpiry: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/quoteExpiry',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Quote Expiry Date for a quote.',
      description: 'Updates Quote Expiry Date for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        value: v.optional(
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
    ),
  putV2QuotesQuoteIdSourceLanguage: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/sourceLanguage',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates source language for a quote.',
      description: 'Updates source language for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        sourceLanguageId: v.optional(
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
    ),
  putV2QuotesQuoteIdSpecialization: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/specialization',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates specialization for a quote.',
      description: 'Updates specialization for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        specializationId: v.optional(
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
    ),
  putV2QuotesQuoteIdStatus: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/status',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Changes quote status if possible (400 Bad Request is returned otherwise).',
      description:
        'Changes quote status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys: <ul><li>PENDING – available when the job has one of the following statuses: REQUESTED, REJECTED</li><li>SENT – available when the job has one of the following statuses: PENDING</li><li>APPROVED – available when the job has one of the following statuses: REQUESTED, PENDING, SENT, APPROVED_BY_CLIENT</li><li>REJECTED – available when the job has one of the following statuses: REQUESTED, PENDING, SENT</li></ul>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string(), status: v.optional(v.string()) })),
  putV2QuotesQuoteIdTargetLanguages: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/targetLanguages',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates target languages for a quote.',
      description: 'Updates target languages for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        quoteId: v.string(),
        targetLanguageIds: v.optional(
          v.array(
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
        ),
      }),
    ),
  putV2QuotesQuoteIdVendorInstructions: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/vendorInstructions',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates instructions for all vendors performing the jobs in a quote.',
      description:
        'Updates instructions for all vendors performing the jobs in a quote. See also "PUT /jobs/{jobId}/instructions" for updating instructions for a specific job in a project or quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string(), value: v.optional(v.string()) })),
  putV2QuotesQuoteIdVolume: oc
    .route({
      method: 'PUT',
      path: '/v2/quotes/{quoteId}/volume',
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates volume for a quote.',
      description: 'Updates volume for a quote.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ quoteId: v.string(), value: v.optional(v.number()) })),
}
