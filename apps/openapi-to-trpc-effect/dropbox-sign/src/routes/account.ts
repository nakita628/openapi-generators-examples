import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountCreateRequestSchema,
  AccountCreateResponseSchema,
  AccountGetResponseSchema,
  AccountSettingsResponseSchema,
  AccountUpdateRequestSchema,
  AccountVerifyRequestSchema,
  AccountVerifyResponseSchema,
  DateFormatSchema,
  RequiredSignatureTypeSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccountCreate: t.procedure
    .input(Schema.toStandardSchemaV1(AccountCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          email_address: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccount: t.procedure
    .input(Schema.toStandardSchemaV1(AccountUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(AccountSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          set: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                company: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Company name associated with this account or team.',
                  }),
                ),
                custom_signing_redirect_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
                  }),
                ),
                custom_signing_redirect_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
                  }),
                ),
                custom_tagline: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Company tagline shown with the account or team branding.',
                  }),
                ),
                date_format: Schema.optionalKey(
                  DateFormatSchema.annotate({
                    description:
                      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
                  }),
                ),
                is_signature_reminders_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
                  }),
                ),
                request_email_from: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
                  }),
                ),
                request_email_signature: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Text appended to the end of signature request emails.',
                  }),
                ),
                required_signature_types: Schema.optionalKey(
                  Schema.Array(RequiredSignatureTypeSchema)
                    .check(Schema.isUnique())
                    .annotate({
                      description: 'Signature creation methods a signer is allowed to use.',
                    }),
                ),
                should_enable_tamper_proof: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether a tamper-proof seal is applied to sent signature requests.',
                  }),
                ),
                should_include_distinct_pdfs: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
                  }),
                ),
                should_offer_signer_access_code: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether senders can require a custom access code before a signer can open a document.',
                  }),
                ),
                should_offer_signer_sms_authentication: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether senders can require a text-message verification code before a signer can open a document.',
                  }),
                ),
                should_remove_document_id: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the document ID is removed from all pages of sent documents.',
                  }),
                ),
                is_notify_on_sign_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to notify the account when someone signs a document it sent.',
                  }),
                ),
                is_notify_on_view_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to notify the account when someone opens a document it sent.',
                  }),
                ),
                should_autocomplete: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether values entered in text fields are saved and suggested for future signature requests.',
                  }),
                ),
                should_include_requested_pdfs: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to email the account a PDF copy when a signature request it sent is completed.',
                  }),
                ),
                should_include_requested_pdfs_for_others: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
                  }),
                ),
                should_include_sent_doc_pdfs: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to email the account a PDF copy when it sends a document.',
                  }),
                ),
                should_include_sent_doc_pdfs_for_others: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
                  }),
                ),
                should_send_daily_summary: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to send the account a daily email summarizing outstanding signature requests.',
                  }),
                ),
                should_send_embedded_signature_conf_emails: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to notify the account when it signs a document on a third-party site.',
                  }),
                ),
                should_send_ordered_sr_email: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to notify all parties when an ordered signature request starts.',
                  }),
                ),
                should_send_outbound_conf_emails: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to notify the account when it signs and sends a document.',
                  }),
                ),
                template_link_signature_emails_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether to notify the account when someone signs a document sent by its team through a template link.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      [
                        'company',
                        'custom_signing_redirect_enabled',
                        'custom_signing_redirect_url',
                        'custom_tagline',
                        'date_format',
                        'is_signature_reminders_enabled',
                        'request_email_from',
                        'request_email_signature',
                        'required_signature_types',
                        'should_enable_tamper_proof',
                        'should_include_distinct_pdfs',
                        'should_offer_signer_access_code',
                        'should_offer_signer_sms_authentication',
                        'should_remove_document_id',
                        'is_notify_on_sign_enabled',
                        'is_notify_on_view_enabled',
                        'should_autocomplete',
                        'should_include_requested_pdfs',
                        'should_include_requested_pdfs_for_others',
                        'should_include_sent_doc_pdfs',
                        'should_include_sent_doc_pdfs_for_others',
                        'should_send_daily_summary',
                        'should_send_embedded_signature_conf_emails',
                        'should_send_ordered_sr_email',
                        'should_send_outbound_conf_emails',
                        'template_link_signature_emails_enabled',
                      ].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                  ),
                ),
              )
              .annotate({
                description:
                  'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
              }),
          ),
          unset: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'company',
                'custom_signing_redirect_enabled',
                'custom_signing_redirect_url',
                'custom_tagline',
                'date_format',
                'is_signature_reminders_enabled',
                'request_email_from',
                'request_email_signature',
                'required_signature_types',
                'should_enable_tamper_proof',
                'should_include_distinct_pdfs',
                'should_offer_signer_access_code',
                'should_offer_signer_sms_authentication',
                'should_remove_document_id',
                'is_notify_on_sign_enabled',
                'is_notify_on_view_enabled',
                'should_autocomplete',
                'should_include_requested_pdfs',
                'should_include_requested_pdfs_for_others',
                'should_include_sent_doc_pdfs',
                'should_include_sent_doc_pdfs_for_others',
                'should_send_daily_summary',
                'should_send_embedded_signature_conf_emails',
                'should_send_ordered_sr_email',
                'should_send_outbound_conf_emails',
                'template_link_signature_emails_enabled',
              ]),
            ).annotate({
              description:
                'Any setting that can be set can also be unset. Unset clears the stored value so it is inherited. A listed name cannot also be set or locked in the same request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerify: t.procedure
    .input(Schema.toStandardSchemaV1(AccountVerifyRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountVerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
