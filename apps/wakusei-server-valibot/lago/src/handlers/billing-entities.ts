import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BillingEntityCreateInputSchema,
  BillingEntityObjectExtendedSchema,
  BillingEntityObjectSchema,
  CountryOrNullSchema,
  CurrencySchema,
  PaymentTermObjectSchema,
  TaxCodesSchema,
  TimezoneSchema,
} from '../components'

export const getBillingEntities = os
  .route({
    method: 'GET',
    path: '/billing_entities',
    tags: ['billing_entities'],
    summary: 'List all billing entities',
    description: 'This endpoint returns a list of all billing entities in the organization',
    successDescription: 'List of billing entities',
  })
  .output(v.object({ billing_entities: v.array(BillingEntityObjectSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingEntities = os
  .route({
    method: 'POST',
    path: '/billing_entities',
    tags: ['billing_entities'],
    summary: 'Create a billing entity',
    description: 'This endpoint is used to create a new billing entity',
    successDescription: 'Billing entity created',
  })
  .input(BillingEntityCreateInputSchema)
  .output(v.object({ billing_entity: BillingEntityObjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingEntitiesCode = os
  .route({
    method: 'GET',
    path: '/billing_entities/{code}',
    tags: ['billing_entities'],
    summary: 'Retrieve a billing entity',
    description: 'This endpoint returns a specific billing entity by its code',
    successDescription: 'Billing entity details',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })) }))
  .output(v.object({ billing_entity: BillingEntityObjectExtendedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillingEntitiesCode = os
  .route({
    method: 'PUT',
    path: '/billing_entities/{code}',
    tags: ['billing_entities'],
    summary: 'Update a billing entity',
    description: 'This endpoint is used to update an existing billing entity',
    successDescription: 'Billing entity updated',
  })
  .input(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
      billing_entity: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the billing entity'),
            v.metadata({ examples: ['Acme Corp'] }),
          ),
          default_currency: v.pipe(
            CurrencySchema,
            v.description('The default currency of the billing entity'),
            v.metadata({ examples: ['USD'] }),
          ),
          document_numbering: v.pipe(
            v.picklist(['per_customer', 'per_billing_entity']),
            v.description(
              'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
            ),
          ),
          document_number_prefix: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description(
              'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
            ),
            v.metadata({ examples: ['ABC-123'] }),
          ),
          finalize_zero_amount_invoice: v.pipe(
            v.boolean(),
            v.description('Whether to finalize invoices with zero amount for this billing entity'),
            v.metadata({ examples: [true] }),
          ),
          billing_configuration: v.object({
            invoice_footer: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(600)),
                v.description(
                  'The footer text to be displayed on invoices for this billing entity (600 characters max).',
                ),
                v.metadata({ examples: ['Thank you for your business'] }),
              ),
            ),
            document_locale: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
                ),
                v.metadata({ examples: ['en'] }),
              ),
            ),
            invoice_grace_period: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
                ),
                v.metadata({ examples: [0] }),
              ),
            ),
            subscription_invoice_issuing_date_anchor: v.pipe(
              v.optional(
                v.picklist(['current_period_end', 'next_period_start']),
                'next_period_start',
              ),
              v.description(
                "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
              ),
            ),
            subscription_invoice_issuing_date_adjustment: v.pipe(
              v.optional(
                v.picklist(['align_with_finalization_date', 'keep_anchor']),
                'align_with_finalization_date',
              ),
              v.description(
                'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
              ),
            ),
          }),
          payment_term: v.pipe(
            v.union([PaymentTermObjectSchema, v.null()]),
            v.description(
              'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
            ),
          ),
          net_payment_term: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(365))),
            v.description(
              "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
            ),
            v.metadata({ examples: [0], deprecated: true }),
          ),
          address_line1: v.pipe(
            v.nullable(v.string()),
            v.description('The first line of the billing address'),
            v.metadata({ examples: ['5230 Penfield Ave'] }),
          ),
          address_line2: v.pipe(
            v.nullable(v.string()),
            v.description('The second line of the billing address'),
            v.metadata({ examples: ['Suite 100'] }),
          ),
          phone: v.pipe(
            v.nullable(v.string()),
            v.description('The phone number of the billing entity'),
            v.metadata({ examples: ['1-171-883-3711 x245'] }),
          ),
          city: v.pipe(
            v.nullable(v.string()),
            v.description('The city of the billing address'),
            v.metadata({ examples: ['Woodland Hills'] }),
          ),
          state: v.pipe(
            v.nullable(v.string()),
            v.description('The state of the billing address'),
            v.metadata({ examples: ['CA'] }),
          ),
          country: v.pipe(
            CountryOrNullSchema,
            v.description('The country code of the billing address'),
          ),
          zipcode: v.pipe(
            v.nullable(v.string()),
            v.description('The zipcode of the billing address'),
            v.metadata({ examples: ['91364'] }),
          ),
          email: v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description('The email address of the billing entity'),
            v.metadata({ examples: ['billing@acme.com'] }),
          ),
          legal_name: v.pipe(
            v.nullable(v.string()),
            v.description('The legal name of the billing entity'),
            v.metadata({ examples: ['Acme Corporation'] }),
          ),
          legal_number: v.pipe(
            v.nullable(v.string()),
            v.description('The legal registration number of the billing entity'),
            v.metadata({ examples: ['US123456789'] }),
          ),
          tax_identification_number: v.pipe(
            v.nullable(v.string()),
            v.description('The tax identification number of the billing entity'),
            v.metadata({ examples: ['EU123456789'] }),
          ),
          timezone: v.pipe(
            TimezoneSchema,
            v.description(
              'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
            ),
            v.metadata({ examples: ['UTC'] }),
          ),
          tax_codes: v.pipe(
            TaxCodesSchema,
            v.description(
              'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
            ),
          ),
          email_settings: v.pipe(
            v.array(
              v.picklist(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
            ),
            v.description(
              'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
            ),
          ),
          eu_tax_management: v.pipe(
            v.boolean(),
            v.description(
              'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
            ),
            v.metadata({ examples: [false] }),
          ),
          einvoicing: v.pipe(
            v.boolean(),
            v.description(
              'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
            ),
            v.metadata({ examples: [false] }),
          ),
          logo: v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description(
              'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
            ),
            v.metadata({ examples: ['data:image/png;base64,...'] }),
          ),
          invoice_custom_section_codes: v.pipe(
            v.array(v.string()),
            v.description(
              'The codes of the invoice custom section that should be associated with this billing entity',
            ),
            v.metadata({ examples: [['custom_section_1', 'custom_section_2']] }),
          ),
        }),
      ),
    }),
  )
  .output(v.object({ billing_entity: BillingEntityObjectExtendedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
