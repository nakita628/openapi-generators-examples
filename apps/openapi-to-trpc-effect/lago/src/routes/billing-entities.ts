import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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

const t = initTRPC.create()

export const billingEntitiesRouter = t.router({
  getBillingEntities: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_entities: Schema.Array(BillingEntityObjectSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingEntities: t.procedure
    .input(Schema.toStandardSchemaV1(BillingEntityCreateInputSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ billing_entity: BillingEntityObjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingEntitiesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_entity: BillingEntityObjectExtendedSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingEntitiesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }),
          billing_entity: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the billing entity',
                jsonSchemaExamples: ['Acme Corp'],
              }),
            ),
            default_currency: Schema.optionalKey(
              CurrencySchema.annotate({
                description: 'The default currency of the billing entity',
                jsonSchemaExamples: ['USD'],
              }),
            ),
            document_numbering: Schema.optionalKey(
              Schema.Literals(['per_customer', 'per_billing_entity']).annotate({
                description:
                  'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
              }),
            ),
            document_number_prefix: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 10, {
                  expected: 'a string of at most 10 characters',
                }),
              ).annotate({
                description:
                  'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
                jsonSchemaExamples: ['ABC-123'],
              }),
            ),
            finalize_zero_amount_invoice: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to finalize invoices with zero amount for this billing entity',
                jsonSchemaExamples: [true],
              }),
            ),
            billing_configuration: Schema.Struct({
              invoice_footer: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 600, {
                    expected: 'a string of at most 600 characters',
                  }),
                ).annotate({
                  description:
                    'The footer text to be displayed on invoices for this billing entity (600 characters max).',
                  jsonSchemaExamples: ['Thank you for your business'],
                }),
              ),
              document_locale: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
                  jsonSchemaExamples: ['en'],
                }),
              ),
              invoice_grace_period: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
                  jsonSchemaExamples: [0],
                }),
              ),
              subscription_invoice_issuing_date_anchor: Schema.Literals([
                'current_period_end',
                'next_period_start',
              ])
                .pipe(Schema.withDecodingDefault(Effect.succeed('next_period_start')))
                .annotate({
                  description:
                    "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
                }),
              subscription_invoice_issuing_date_adjustment: Schema.Literals([
                'align_with_finalization_date',
                'keep_anchor',
              ])
                .pipe(Schema.withDecodingDefault(Effect.succeed('align_with_finalization_date')))
                .annotate({
                  description:
                    'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
                }),
            }),
            payment_term: Schema.optionalKey(
              Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
                description:
                  'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
              }),
            ),
            net_payment_term: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(365),
                ),
              ).annotate({
                description:
                  "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
                jsonSchemaExamples: [0],
                jsonSchemaDeprecated: true,
              }),
            ),
            address_line1: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The first line of the billing address',
                jsonSchemaExamples: ['5230 Penfield Ave'],
              }),
            ),
            address_line2: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The second line of the billing address',
                jsonSchemaExamples: ['Suite 100'],
              }),
            ),
            phone: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The phone number of the billing entity',
                jsonSchemaExamples: ['1-171-883-3711 x245'],
              }),
            ),
            city: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The city of the billing address',
                jsonSchemaExamples: ['Woodland Hills'],
              }),
            ),
            state: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The state of the billing address',
                jsonSchemaExamples: ['CA'],
              }),
            ),
            country: Schema.optionalKey(
              CountryOrNullSchema.annotate({
                description: 'The country code of the billing address',
              }),
            ),
            zipcode: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The zipcode of the billing address',
                jsonSchemaExamples: ['91364'],
              }),
            ),
            email: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ),
              ).annotate({
                description: 'The email address of the billing entity',
                jsonSchemaExamples: ['billing@acme.com'],
              }),
            ),
            legal_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The legal name of the billing entity',
                jsonSchemaExamples: ['Acme Corporation'],
              }),
            ),
            legal_number: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The legal registration number of the billing entity',
                jsonSchemaExamples: ['US123456789'],
              }),
            ),
            tax_identification_number: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The tax identification number of the billing entity',
                jsonSchemaExamples: ['EU123456789'],
              }),
            ),
            timezone: Schema.optionalKey(
              TimezoneSchema.annotate({
                description:
                  'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
                jsonSchemaExamples: ['UTC'],
              }),
            ),
            tax_codes: Schema.optionalKey(
              TaxCodesSchema.annotate({
                description:
                  'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
              }),
            ),
            email_settings: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'invoice.finalized',
                  'credit_note.created',
                  'payment_receipt.created',
                ]),
              ).annotate({
                description:
                  'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
              }),
            ),
            eu_tax_management: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
                jsonSchemaExamples: [false],
              }),
            ),
            einvoicing: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
                jsonSchemaExamples: [false],
              }),
            ),
            logo: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
                jsonSchemaExamples: ['data:image/png;base64,...'],
              }),
            ),
            invoice_custom_section_codes: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'The codes of the invoice custom section that should be associated with this billing entity',
                jsonSchemaExamples: [['custom_section_1', 'custom_section_2']],
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_entity: BillingEntityObjectExtendedSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
