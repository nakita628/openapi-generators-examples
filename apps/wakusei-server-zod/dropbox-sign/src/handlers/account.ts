import { os } from '@orpc/server'
import * as z from 'zod'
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

export const postAccountCreate = os
  .route({
    method: 'POST',
    path: '/account/create',
    tags: ['Account'],
    summary: 'Create Account',
    description:
      'Creates a new Dropbox Sign Account that is associated with the specified `email_address`.',
    successDescription: 'successful operation',
  })
  .input(AccountCreateRequestSchema)
  .output(AccountCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Get Account',
    description: 'Returns the properties and settings of your Account.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({ account_id: z.string().exactOptional(), email_address: z.string().exactOptional() }),
  )
  .output(AccountGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccount = os
  .route({
    method: 'PUT',
    path: '/account',
    tags: ['Account'],
    summary: 'Update Account',
    description:
      'Updates the properties and settings of your Account. Currently only allows for updates to the [Callback URL](/api/reference/tag/Callbacks-and-Events) and locale.',
    successDescription: 'successful operation',
  })
  .input(AccountUpdateRequestSchema)
  .output(AccountGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSettings = os
  .route({
    method: 'GET',
    path: '/account/settings',
    tags: ['Account'],
    summary: 'Get account settings',
    description:
      'account_id is an optional query parameter and defaults to the authenticated account. A team admin can specify another account on a team they administer.',
    successDescription: 'successful operation',
  })
  .input(z.object({ account_id: z.string().exactOptional() }))
  .output(AccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSettings = os
  .route({
    method: 'POST',
    path: '/account/settings',
    tags: ['Account'],
    summary: 'Modify account settings',
    description:
      'account_id is an optional query parameter and defaults to the authenticated account. A team admin can specify another account on a team they administer.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      account_id: z.string().exactOptional(),
      set: z
        .looseObject({
          company: z
            .string()
            .meta({ description: 'Company name associated with this account or team.' })
            .exactOptional(),
          custom_signing_redirect_enabled: z
            .boolean()
            .meta({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            })
            .exactOptional(),
          custom_signing_redirect_url: z
            .string()
            .meta({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            })
            .exactOptional(),
          custom_tagline: z
            .string()
            .meta({ description: 'Company tagline shown with the account or team branding.' })
            .exactOptional(),
          date_format: DateFormatSchema.meta({
            description:
              'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
          }).exactOptional(),
          is_signature_reminders_enabled: z
            .boolean()
            .meta({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            })
            .exactOptional(),
          request_email_from: z
            .string()
            .meta({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            })
            .exactOptional(),
          request_email_signature: z
            .string()
            .meta({ description: 'Text appended to the end of signature request emails.' })
            .exactOptional(),
          required_signature_types: z
            .array(RequiredSignatureTypeSchema)
            .refine((val) => new Set(val).size === val.length)
            .meta({ description: 'Signature creation methods a signer is allowed to use.' })
            .exactOptional(),
          should_enable_tamper_proof: z
            .boolean()
            .meta({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            })
            .exactOptional(),
          should_include_distinct_pdfs: z
            .boolean()
            .meta({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            })
            .exactOptional(),
          should_offer_signer_access_code: z
            .boolean()
            .meta({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            })
            .exactOptional(),
          should_offer_signer_sms_authentication: z
            .boolean()
            .meta({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            })
            .exactOptional(),
          should_remove_document_id: z
            .boolean()
            .meta({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            })
            .exactOptional(),
          is_notify_on_sign_enabled: z
            .boolean()
            .meta({
              description: 'Whether to notify the account when someone signs a document it sent.',
            })
            .exactOptional(),
          is_notify_on_view_enabled: z
            .boolean()
            .meta({
              description: 'Whether to notify the account when someone opens a document it sent.',
            })
            .exactOptional(),
          should_autocomplete: z
            .boolean()
            .meta({
              description:
                'Whether values entered in text fields are saved and suggested for future signature requests.',
            })
            .exactOptional(),
          should_include_requested_pdfs: z
            .boolean()
            .meta({
              description:
                'Whether to email the account a PDF copy when a signature request it sent is completed.',
            })
            .exactOptional(),
          should_include_requested_pdfs_for_others: z
            .boolean()
            .meta({
              description:
                'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
            })
            .exactOptional(),
          should_include_sent_doc_pdfs: z
            .boolean()
            .meta({
              description: 'Whether to email the account a PDF copy when it sends a document.',
            })
            .exactOptional(),
          should_include_sent_doc_pdfs_for_others: z
            .boolean()
            .meta({
              description:
                'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
            })
            .exactOptional(),
          should_send_daily_summary: z
            .boolean()
            .meta({
              description:
                'Whether to send the account a daily email summarizing outstanding signature requests.',
            })
            .exactOptional(),
          should_send_embedded_signature_conf_emails: z
            .boolean()
            .meta({
              description:
                'Whether to notify the account when it signs a document on a third-party site.',
            })
            .exactOptional(),
          should_send_ordered_sr_email: z
            .boolean()
            .meta({
              description:
                'Whether to notify all parties when an ordered signature request starts.',
            })
            .exactOptional(),
          should_send_outbound_conf_emails: z
            .boolean()
            .meta({
              description: 'Whether to notify the account when it signs and sends a document.',
            })
            .exactOptional(),
          template_link_signature_emails_enabled: z
            .boolean()
            .meta({
              description:
                'Whether to notify the account when someone signs a document sent by its team through a template link.',
            })
            .exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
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
              ].includes(key) || z.any().safeParse(value).success,
          ),
        )
        .meta({
          description:
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        })
        .exactOptional(),
      unset: z
        .array(
          z.enum([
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
        )
        .meta({
          description:
            'Any setting that can be set can also be unset. Unset clears the stored value so it is inherited. A listed name cannot also be set or locked in the same request.',
        })
        .exactOptional(),
    }),
  )
  .output(AccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountVerify = os
  .route({
    method: 'POST',
    path: '/account/verify',
    tags: ['Account'],
    summary: 'Verify Account',
    description: 'Verifies whether an Dropbox Sign Account exists for the given email address.',
    successDescription: 'successful operation',
  })
  .input(AccountVerifyRequestSchema)
  .output(AccountVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
