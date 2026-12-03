import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InvoiceAccountSchema,
  InvoiceBillingMethodEnumSchema,
  InvoiceItemSchema,
  InvoiceStateEnumSchema,
} from '../components'

export const getBillingCustomers = os
  .route({ method: 'GET', path: '/billing/customers/', tags: ['billing'] })
  .input(
    v.object({
      account: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingCustomers = os
  .route({ method: 'POST', path: '/billing/customers/', tags: ['billing'], successStatus: 201 })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.pipe(v.string(), v.url()),
      braintree_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(36)))),
      company: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      payment_method_nonce: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
      phone: v.optional(v.pipe(v.string(), v.maxCodePoints(14))),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      vat: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
      website: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingCustomersId = os
  .route({ method: 'GET', path: '/billing/customers/{id}/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillingCustomersId = os
  .route({ method: 'PUT', path: '/billing/customers/{id}/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.pipe(v.string(), v.url()),
      braintree_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(36)))),
      company: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      payment_method_nonce: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
      phone: v.optional(v.pipe(v.string(), v.maxCodePoints(14))),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      vat: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
      website: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBillingCustomersId = os
  .route({ method: 'PATCH', path: '/billing/customers/{id}/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.optional(v.pipe(v.string(), v.url())),
      braintree_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(36)))),
      company: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      payment_method_nonce: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
      phone: v.optional(v.pipe(v.string(), v.maxCodePoints(14))),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vat: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
      website: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingCustomersIdClientToken = os
  .route({ method: 'GET', path: '/billing/customers/{id}/client_token/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingInvoices = os
  .route({ method: 'GET', path: '/billing/invoices/', tags: ['billing'] })
  .input(
    v.object({
      account: v.optional(v.string()),
      billing_method: v.optional(v.picklist(['braintree', 'invoice', 'stripe'])),
      confirmed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      confirmed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      confirmed_at__gt: v.optional(v.string()),
      confirmed_at__gt_or_isnull: v.optional(v.string()),
      confirmed_at__gte: v.optional(v.string()),
      confirmed_at__gte_or_isnull: v.optional(v.string()),
      confirmed_at__lt: v.optional(v.string()),
      confirmed_at__lt_or_isnull: v.optional(v.string()),
      confirmed_at__lte: v.optional(v.string()),
      confirmed_at__lte_or_isnull: v.optional(v.string()),
      created_at: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      state: v.optional(v.picklist(['draft', 'confirmed', 'overdue', 'paid', 'cancelled'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingInvoicesId = os
  .route({ method: 'GET', path: '/billing/invoices/{id}/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillingInvoicesId = os
  .route({ method: 'PUT', path: '/billing/invoices/{id}/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.pipe(InvoiceAccountSchema, v.metadata({ readOnly: true })),
      billing_method: v.pipe(InvoiceBillingMethodEnumSchema, v.metadata({ readOnly: true })),
      confirmed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      confirmed_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      currency: v.pipe(v.string(), v.metadata({ readOnly: true })),
      due_date: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      items: v.pipe(v.array(InvoiceItemSchema), v.metadata({ readOnly: true })),
      paid_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      period: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('Indicates what period the price was calculated for'),
        v.metadata({ readOnly: true }),
      ),
      pricing: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(InvoiceStateEnumSchema, v.metadata({ readOnly: true })),
      total_no_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      total_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      total_with_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      vat: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBillingInvoicesId = os
  .route({ method: 'PATCH', path: '/billing/invoices/{id}/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.optional(v.pipe(InvoiceAccountSchema, v.metadata({ readOnly: true }))),
      billing_method: v.optional(
        v.pipe(InvoiceBillingMethodEnumSchema, v.metadata({ readOnly: true })),
      ),
      confirmed_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      confirmed_by: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      currency: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      due_date: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      items: v.optional(v.pipe(v.array(InvoiceItemSchema), v.metadata({ readOnly: true }))),
      paid_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      period: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('Indicates what period the price was calculated for'),
          v.metadata({ readOnly: true }),
        ),
      ),
      pricing: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      state: v.optional(v.pipe(InvoiceStateEnumSchema, v.metadata({ readOnly: true }))),
      total_no_vat: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
      ),
      total_vat: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
      ),
      total_with_vat: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vat: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingInvoicesIdMarkAsPaid = os
  .route({ method: 'POST', path: '/billing/invoices/{id}/mark_as_paid/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.pipe(InvoiceAccountSchema, v.metadata({ readOnly: true })),
      billing_method: v.pipe(InvoiceBillingMethodEnumSchema, v.metadata({ readOnly: true })),
      confirmed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      confirmed_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      currency: v.pipe(v.string(), v.metadata({ readOnly: true })),
      due_date: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      items: v.pipe(v.array(InvoiceItemSchema), v.metadata({ readOnly: true })),
      paid_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      period: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('Indicates what period the price was calculated for'),
        v.metadata({ readOnly: true }),
      ),
      pricing: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(InvoiceStateEnumSchema, v.metadata({ readOnly: true })),
      total_no_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      total_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      total_with_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      vat: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingStripePayments = os
  .route({ method: 'GET', path: '/billing/stripe_payments/', tags: ['billing'] })
  .input(
    v.object({
      billable_account: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      invoice: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      state: v.optional(
        v.picklist(['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled']),
      ),
      stripe_state: v.optional(
        v.union([
          v.null(),
          v.literal('requires_payment_method'),
          v.literal('requires_confirmation'),
          v.literal('requires_capture'),
          v.literal('requires_action'),
          v.literal('processing'),
          v.literal('succeeded'),
          v.literal('canceled'),
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingStripePaymentsId = os
  .route({ method: 'GET', path: '/billing/stripe_payments/{id}/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingTransactions = os
  .route({ method: 'GET', path: '/billing/transactions/', tags: ['billing'] })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      customer: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      invoice__account: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      state: v.optional(
        v.picklist([
          'draft',
          'failed',
          'saved',
          'settled',
          'rejected',
          'voided',
          'refunded',
          'retried',
          'cancelled',
          'imported',
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingTransactionsId = os
  .route({ method: 'GET', path: '/billing/transactions/{id}/', tags: ['billing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
