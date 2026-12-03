import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProviderInvoiceCreateDTOSchema } from '../components'

export const getAccountingCustomersInvoices = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCustomersInvoices = os
  .route({
    method: 'POST',
    path: '/accounting/customers/invoices',
    tags: ['Client Invoices'],
    summary: 'Creates a new invoice.',
    description:
      'Creates a new invoice from tasks. Tasks are grouped by client and currency, therefore multiple invoices can be created.If any of the tasks cannot be invoiced (ie. it is already invoiced, not invoiceable, not associated with a project) then an error is reported.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCustomersInvoicesDocuments = os
  .route({
    method: 'POST',
    path: '/accounting/customers/invoices/documents',
    tags: ['Client Invoices'],
    summary: "Generates client invoices' documents.",
    description: "Generates client invoices' documents.",
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCustomersInvoicesIds = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCustomersInvoicesSendReminders = os
  .route({
    method: 'POST',
    path: '/accounting/customers/invoices/sendReminders',
    tags: ['Client Invoices'],
    summary: 'Sends reminders. Returns number of sent e-mails.',
    description: 'Sends reminders. Returns number of sent e-mails.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCustomersInvoicesInvoiceId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingCustomersInvoicesInvoiceId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCustomersInvoicesInvoiceIdDates = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCustomersInvoicesInvoiceIdDocument = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCustomersInvoicesInvoiceIdDuplicate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCustomersInvoicesInvoiceIdDuplicateProForma = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCustomersInvoicesInvoiceIdPaymentTerms = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingCustomersInvoicesInvoiceIdPayments = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCustomersInvoicesInvoiceIdPayments = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingCustomersInvoicesInvoiceIdSendReminder = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingCustomersPaymentsPaymentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingProvidersInvoices = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingProvidersInvoices = os
  .route({
    method: 'POST',
    path: '/accounting/providers/invoices',
    tags: ['Vendor Invoices'],
    summary: 'Creates a new invoice.',
    description:
      'Creates a new invoice from jobs. Jobs are grouped by provider and currency, therefore multiple invoices can be created.If any of the jobs cannot be invoiced (ie. it is already invoiced) then an error is reported.',
    successDescription: 'Success',
  })
  .input(ProviderInvoiceCreateDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingProvidersInvoicesIds = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingProvidersInvoicesInvoiceId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingProvidersInvoicesInvoiceId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingProvidersInvoicesInvoiceIdDocument = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountingProvidersInvoicesInvoiceIdPayments = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingProvidersInvoicesInvoiceIdPayments = os
  .route({
    method: 'POST',
    path: '/accounting/providers/invoices/{invoiceId}/payments',
    tags: ['Vendor Invoices'],
    summary: 'Creates a new payment on the vendor account and assigns the payment to the invoice.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingProvidersInvoicesInvoiceIdSend = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountingProvidersInvoicesInvoiceIdStatus = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountingProvidersPaymentsPaymentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
