import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ billing_entities: z.array(BillingEntityObjectSchema) }))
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
  .output(z.object({ billing_entity: BillingEntityObjectSchema }))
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
  .input(z.object({ code: z.string().meta({ examples: ['acme_corp'] }) }))
  .output(z.object({ billing_entity: BillingEntityObjectExtendedSchema }))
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
    z.object({
      code: z.string().meta({ examples: ['acme_corp'] }),
      billing_entity: z.object({
        name: z
          .string()
          .meta({ description: 'The name of the billing entity', examples: ['Acme Corp'] })
          .exactOptional(),
        default_currency: CurrencySchema.meta({
          description: 'The default currency of the billing entity',
          examples: ['USD'],
        }).exactOptional(),
        document_numbering: z
          .enum(['per_customer', 'per_billing_entity'])
          .meta({
            description:
              'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
          })
          .exactOptional(),
        document_number_prefix: z
          .string()
          .min(1)
          .max(10)
          .meta({
            description:
              'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
            examples: ['ABC-123'],
          })
          .exactOptional(),
        finalize_zero_amount_invoice: z
          .boolean()
          .meta({
            description: 'Whether to finalize invoices with zero amount for this billing entity',
            examples: [true],
          })
          .exactOptional(),
        billing_configuration: z
          .object({
            invoice_footer: z
              .string()
              .max(600)
              .meta({
                description:
                  'The footer text to be displayed on invoices for this billing entity (600 characters max).',
                examples: ['Thank you for your business'],
              })
              .exactOptional(),
            document_locale: z
              .string()
              .meta({
                description:
                  'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
                examples: ['en'],
              })
              .exactOptional(),
            invoice_grace_period: z
              .int()
              .meta({
                description:
                  'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
                examples: [0],
              })
              .exactOptional(),
            subscription_invoice_issuing_date_anchor: z
              .enum(['current_period_end', 'next_period_start'])
              .default('next_period_start')
              .meta({
                description:
                  "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
              })
              .exactOptional(),
            subscription_invoice_issuing_date_adjustment: z
              .enum(['align_with_finalization_date', 'keep_anchor'])
              .default('align_with_finalization_date')
              .meta({
                description:
                  'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        payment_term: z
          .xor([PaymentTermObjectSchema, z.null()])
          .meta({
            description:
              'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
          })
          .exactOptional(),
        net_payment_term: z
          .int()
          .min(0)
          .max(365)
          .nullable()
          .meta({
            description:
              "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
            examples: [0],
            deprecated: true,
          })
          .exactOptional(),
        address_line1: z
          .string()
          .nullable()
          .meta({
            description: 'The first line of the billing address',
            examples: ['5230 Penfield Ave'],
          })
          .exactOptional(),
        address_line2: z
          .string()
          .nullable()
          .meta({ description: 'The second line of the billing address', examples: ['Suite 100'] })
          .exactOptional(),
        phone: z
          .string()
          .nullable()
          .meta({
            description: 'The phone number of the billing entity',
            examples: ['1-171-883-3711 x245'],
          })
          .exactOptional(),
        city: z
          .string()
          .nullable()
          .meta({ description: 'The city of the billing address', examples: ['Woodland Hills'] })
          .exactOptional(),
        state: z
          .string()
          .nullable()
          .meta({ description: 'The state of the billing address', examples: ['CA'] })
          .exactOptional(),
        country: CountryOrNullSchema.meta({
          description: 'The country code of the billing address',
        }).exactOptional(),
        zipcode: z
          .string()
          .nullable()
          .meta({ description: 'The zipcode of the billing address', examples: ['91364'] })
          .exactOptional(),
        email: z
          .email()
          .nullable()
          .meta({
            description: 'The email address of the billing entity',
            examples: ['billing@acme.com'],
          })
          .exactOptional(),
        legal_name: z
          .string()
          .nullable()
          .meta({
            description: 'The legal name of the billing entity',
            examples: ['Acme Corporation'],
          })
          .exactOptional(),
        legal_number: z
          .string()
          .nullable()
          .meta({
            description: 'The legal registration number of the billing entity',
            examples: ['US123456789'],
          })
          .exactOptional(),
        tax_identification_number: z
          .string()
          .nullable()
          .meta({
            description: 'The tax identification number of the billing entity',
            examples: ['EU123456789'],
          })
          .exactOptional(),
        timezone: TimezoneSchema.meta({
          description:
            'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
          examples: ['UTC'],
        }).exactOptional(),
        tax_codes: TaxCodesSchema.meta({
          description:
            'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
        }).exactOptional(),
        email_settings: z
          .array(z.enum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']))
          .meta({
            description:
              'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
          })
          .exactOptional(),
        eu_tax_management: z
          .boolean()
          .meta({
            description:
              'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
            examples: [false],
          })
          .exactOptional(),
        einvoicing: z
          .boolean()
          .meta({
            description:
              'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
            examples: [false],
          })
          .exactOptional(),
        logo: z
          .url()
          .nullable()
          .meta({
            description:
              'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
            examples: ['data:image/png;base64,...'],
          })
          .exactOptional(),
        invoice_custom_section_codes: z
          .array(z.string())
          .meta({
            description:
              'The codes of the invoice custom section that should be associated with this billing entity',
            examples: [['custom_section_1', 'custom_section_2']],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(z.object({ billing_entity: BillingEntityObjectExtendedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
