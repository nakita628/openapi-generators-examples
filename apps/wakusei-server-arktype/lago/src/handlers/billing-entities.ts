import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ billing_entities: type(BillingEntityObjectSchema).array() }))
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
  .output(type({ billing_entity: BillingEntityObjectSchema }))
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
  .input(type({ code: type('string') }))
  .output(type({ billing_entity: BillingEntityObjectExtendedSchema }))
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
    type({
      code: type('string'),
      billing_entity: type({
        'name?': type('string').describe('The name of the billing entity'),
        'default_currency?': CurrencySchema.describe('The default currency of the billing entity'),
        'document_numbering?': type("'per_customer' | 'per_billing_entity'").describe(
          'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
        ),
        'document_number_prefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
          ),
        'finalize_zero_amount_invoice?': type('boolean').describe(
          'Whether to finalize invoices with zero amount for this billing entity',
        ),
        'billing_configuration?': type({
          'invoice_footer?': type('string')
            .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
            .describe(
              'The footer text to be displayed on invoices for this billing entity (600 characters max).',
            ),
          'document_locale?': type('string').describe(
            'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
          ),
          'invoice_grace_period?': type('number.integer').describe(
            'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
          ),
          'subscription_invoice_issuing_date_anchor?': type(
            "'current_period_end' | 'next_period_start'",
          ).describe(
            "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
          ),
          'subscription_invoice_issuing_date_adjustment?': type(
            "'align_with_finalization_date' | 'keep_anchor'",
          ).describe(
            'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
          ),
        }),
        'payment_term?': type(PaymentTermObjectSchema)
          .or('null')
          .describe(
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
          ),
        'net_payment_term?': type('number.integer >= 0 & number.integer <= 365 | null').describe(
          "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
        ),
        'address_line1?': type('string | null').describe('The first line of the billing address'),
        'address_line2?': type('string | null').describe('The second line of the billing address'),
        'phone?': type('string | null').describe('The phone number of the billing entity'),
        'city?': type('string | null').describe('The city of the billing address'),
        'state?': type('string | null').describe('The state of the billing address'),
        'country?': CountryOrNullSchema.describe('The country code of the billing address'),
        'zipcode?': type('string | null').describe('The zipcode of the billing address'),
        'email?': type('string.email | null').describe('The email address of the billing entity'),
        'legal_name?': type('string | null').describe('The legal name of the billing entity'),
        'legal_number?': type('string | null').describe(
          'The legal registration number of the billing entity',
        ),
        'tax_identification_number?': type('string | null').describe(
          'The tax identification number of the billing entity',
        ),
        'timezone?': TimezoneSchema.describe(
          'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
        ),
        'tax_codes?': TaxCodesSchema.describe(
          'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
        ),
        'email_settings?': type(
          "'invoice.finalized' | 'credit_note.created' | 'payment_receipt.created'",
        )
          .array()
          .describe(
            'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
          ),
        'eu_tax_management?': type('boolean').describe(
          'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
        ),
        'einvoicing?': type('boolean').describe(
          'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
        ),
        'logo?': type('string.url | null').describe(
          'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
        ),
        'invoice_custom_section_codes?': type('string[]').describe(
          'The codes of the invoice custom section that should be associated with this billing entity',
        ),
      }),
    }),
  )
  .output(type({ billing_entity: BillingEntityObjectExtendedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
