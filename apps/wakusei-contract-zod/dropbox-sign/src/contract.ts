import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountApiKeyCreateResponseSchema,
  AccountApiKeyGetResponseSchema,
  AccountApiKeyListResponseSchema,
  AccountCreateRequestSchema,
  AccountCreateResponseSchema,
  AccountGetResponseSchema,
  AccountSettingsResponseSchema,
  AccountUpdateRequestSchema,
  AccountVerifyRequestSchema,
  AccountVerifyResponseSchema,
  ApiAppCreateRequestSchema,
  ApiAppGetResponseSchema,
  ApiAppListResponseSchema,
  BulkSendJobGetResponseSchema,
  BulkSendJobListResponseSchema,
  BulkSendJobSendResponseSchema,
  DataResidencySchema,
  DateFormatSchema,
  DocumentFieldDetectionRequestSchema,
  DocumentFieldDetectionResponseSchema,
  EmbeddedEditUrlResponseSchema,
  EmbeddedSignUrlResponseSchema,
  EventCallbackPayloadSchema,
  FaxGetResponseSchema,
  FaxLineAddUserRequestSchema,
  FaxLineAreaCodeGetResponseSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineListResponseSchema,
  FaxLineRemoveUserRequestSchema,
  FaxLineResponseSchema,
  FaxListResponseSchema,
  FaxSendRequestSchema,
  FileResponseDataUriSchema,
  FileResponseSchema,
  NotifyCCRecipientEventSchema,
  OAuthTokenGenerateRequestSchema,
  OAuthTokenRefreshRequestSchema,
  OAuthTokenResponseSchema,
  ReportCreateRequestSchema,
  ReportCreateResponseSchema,
  RequiredSignatureTypeSchema,
  SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema,
  SignatureRequestBulkSendWithTemplateRequestSchema,
  SignatureRequestCreateEmbeddedRequestSchema,
  SignatureRequestCreateEmbeddedWithTemplateRequestSchema,
  SignatureRequestGetResponseSchema,
  SignatureRequestListResponseSchema,
  SignatureRequestSendRequestSchema,
  SignatureRequestSendWithTemplateRequestSchema,
  SubAttachmentSchema,
  SubCCSchema,
  SubCustomFieldSchema,
  SubEditorOptionsSchema,
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubFormFieldRuleSchema,
  SubFormFieldsPerDocumentBaseSchema,
  SubMergeFieldSchema,
  SubOAuthSchema,
  SubOptionsSchema,
  SubSignatureRequestGroupedSignersSchema,
  SubSignatureRequestSignerSchema,
  SubSignatureRequestTemplateSignerSchema,
  SubSigningOptionsSchema,
  SubWhiteLabelingOptionsSchema,
  TeamCreateRequestSchema,
  TeamGetInfoResponseSchema,
  TeamGetResponseSchema,
  TeamInvitesResponseSchema,
  TeamMembersResponseSchema,
  TeamRemoveMemberRequestSchema,
  TeamSettingLockSchema,
  TeamSettingsResponseSchema,
  TeamSubTeamsResponseSchema,
  TeamUpdateRequestSchema,
  TemplateCreateEmbeddedDraftRequestSchema,
  TemplateCreateEmbeddedDraftResponseSchema,
  TemplateCreateRequestSchema,
  TemplateCreateResponseSchema,
  TemplateGetResponseSchema,
  TemplateListResponseSchema,
  TemplateUpdateFilesResponseSchema,
  UnclaimedDraftCreateEmbeddedRequestSchema,
  UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
  UnclaimedDraftCreateRequestSchema,
  UnclaimedDraftCreateResponseSchema,
} from './components'

export const contract = {
  getApiKey: oc
    .route({
      method: 'GET',
      path: '/api_key',
      tags: ['API Keys'],
      summary: 'List API Keys',
      description: 'Returns the API keys on the specified account. The key secret is not included.',
      successDescription: 'successful operation',
    })
    .input(z.object({ account_id: z.string().exactOptional() }))
    .output(AccountApiKeyListResponseSchema),
  postApiKey: oc
    .route({
      method: 'POST',
      path: '/api_key',
      tags: ['API Keys'],
      summary: 'Create API Key',
      description:
        'Creates a named API key on the specified account. The secret is returned only in this response.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        name: z
          .string()
          .max(25)
          .meta({
            description:
              'Name for the API key. Must be unique on the account and at most 25 characters.',
          }),
      }),
    )
    .output(AccountApiKeyCreateResponseSchema),
  getApiKeyApiKeyId: oc
    .route({
      method: 'GET',
      path: '/api_key/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Get API Key',
      description: 'Returns one API key on the specified account. The key secret is not included.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
        account_id: z.string().exactOptional(),
      }),
    )
    .output(AccountApiKeyGetResponseSchema),
  putApiKeyApiKeyId: oc
    .route({
      method: 'PUT',
      path: '/api_key/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Update API Key',
      description:
        "Updates an API key's name, or promotes it to the primary key. Provide at least one of `name` or `is_primary`. `is_primary` can only be set to `true`.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
        account_id: z.string().exactOptional(),
        name: z
          .string()
          .max(25)
          .nullable()
          .meta({
            description:
              'New name for the API key. Must be unique on the account and at most 25 characters.',
          })
          .exactOptional(),
        is_primary: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
          })
          .exactOptional(),
      }),
    )
    .output(AccountApiKeyGetResponseSchema),
  deleteApiKeyApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api_key/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Delete API Key',
      description:
        'Deletes an API key. The primary key cannot be deleted. Promote another key first.',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
        account_id: z.string().exactOptional(),
      }),
    ),
  postAccountCreate: oc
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
    .output(AccountCreateResponseSchema),
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['Account'],
      summary: 'Get Account',
      description: 'Returns the properties and settings of your Account.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        email_address: z.string().exactOptional(),
      }),
    )
    .output(AccountGetResponseSchema),
  putAccount: oc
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
    .output(AccountGetResponseSchema),
  getAccountSettings: oc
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
    .output(AccountSettingsResponseSchema),
  postAccountSettings: oc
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
    .output(AccountSettingsResponseSchema),
  postAccountVerify: oc
    .route({
      method: 'POST',
      path: '/account/verify',
      tags: ['Account'],
      summary: 'Verify Account',
      description: 'Verifies whether an Dropbox Sign Account exists for the given email address.',
      successDescription: 'successful operation',
    })
    .input(AccountVerifyRequestSchema)
    .output(AccountVerifyResponseSchema),
  postApiApp: oc
    .route({
      method: 'POST',
      path: '/api_app',
      tags: ['Api App'],
      summary: 'Create API App',
      description: 'Creates a new API App.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(ApiAppCreateRequestSchema)
    .output(ApiAppGetResponseSchema),
  getApiAppClientId: oc
    .route({
      method: 'GET',
      path: '/api_app/{client_id}',
      tags: ['Api App'],
      summary: 'Get API App',
      description: 'Returns an object with information about an API App.',
      successDescription: 'successful operation',
    })
    .input(z.object({ client_id: z.string() }))
    .output(ApiAppGetResponseSchema),
  putApiAppClientId: oc
    .route({
      method: 'PUT',
      path: '/api_app/{client_id}',
      tags: ['Api App'],
      summary: 'Update API App',
      description:
        'Updates an existing API App. Can only be invoked for apps you own. Only the fields you provide will be updated. If you wish to clear an existing optional field, provide an empty string.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        client_id: z.string(),
        callback_url: z
          .string()
          .meta({ description: 'The URL at which the API App should receive event callbacks.' })
          .exactOptional(),
        custom_logo_file: z
          .file()
          .meta({
            description:
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
          })
          .exactOptional(),
        domains: z
          .array(z.string())
          .max(10)
          .meta({ description: 'The domain names the ApiApp will be associated with.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name you want to assign to the ApiApp.' })
          .exactOptional(),
        oauth: SubOAuthSchema.exactOptional(),
        options: SubOptionsSchema.exactOptional(),
        white_labeling_options: SubWhiteLabelingOptionsSchema.exactOptional(),
      }),
    )
    .output(ApiAppGetResponseSchema),
  deleteApiAppClientId: oc
    .route({
      method: 'DELETE',
      path: '/api_app/{client_id}',
      tags: ['Api App'],
      summary: 'Delete API App',
      description: 'Deletes an API App. Can only be invoked for apps you own.',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ client_id: z.string() })),
  getApiAppList: oc
    .route({
      method: 'GET',
      path: '/api_app/list',
      tags: ['Api App'],
      summary: 'List API Apps',
      description:
        'Returns a list of API Apps that are accessible by you. If you are on a team with an Admin or Developer role, this list will include apps owned by teammates.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(ApiAppListResponseSchema),
  getBulkSendJobBulkSendJobId: oc
    .route({
      method: 'GET',
      path: '/bulk_send_job/{bulk_send_job_id}',
      tags: ['Bulk Send Job'],
      summary: 'Get Bulk Send Job',
      description:
        'Returns the status of the BulkSendJob and its SignatureRequests specified by the `bulk_send_job_id` parameter.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        bulk_send_job_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(BulkSendJobGetResponseSchema),
  getBulkSendJobList: oc
    .route({
      method: 'GET',
      path: '/bulk_send_job/list',
      tags: ['Bulk Send Job'],
      summary: 'List Bulk Send Jobs',
      description: 'Returns a list of BulkSendJob that you can access.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(BulkSendJobListResponseSchema),
  postDocumentDetectFields: oc
    .route({
      method: 'POST',
      path: '/document/detect_fields',
      tags: ['Document'],
      summary: 'Detect Document Fields',
      description:
        'Detects form fields in a PDF document using either PDF form annotations or Dropbox Sign text tags.',
      successDescription: 'successful operation',
    })
    .input(DocumentFieldDetectionRequestSchema)
    .output(DocumentFieldDetectionResponseSchema),
  postEmbeddedEditUrlTemplateId: oc
    .route({
      method: 'POST',
      path: '/embedded/edit_url/{template_id}',
      tags: ['Embedded'],
      summary: 'Get Embedded Template Edit URL',
      description:
        'Retrieves an embedded object containing a template url that can be opened in an iFrame. Note that only templates created via the embedded template process are available to be edited with this endpoint.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        template_id: z.string(),
        allow_edit_ccs: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This allows the requester to enable/disable to add or change CC roles when editing the template.',
          })
          .exactOptional(),
        cc_roles: z
          .array(z.string())
          .meta({
            description:
              'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
          })
          .exactOptional(),
        editor_options: SubEditorOptionsSchema.exactOptional(),
        force_signer_roles: z
          .boolean()
          .default(false)
          .meta({
            description: 'Provide users the ability to review/edit the template signer roles.',
          })
          .exactOptional(),
        force_subject_message: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Provide users the ability to review/edit the template subject and message.',
          })
          .exactOptional(),
        merge_fields: z
          .array(SubMergeFieldSchema)
          .meta({
            description:
              'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
          })
          .exactOptional(),
        preview_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
          })
          .exactOptional(),
        show_preview: z
          .boolean()
          .default(false)
          .meta({
            description: 'This allows the requester to enable the editor/preview experience.',
          })
          .exactOptional(),
        show_progress_stepper: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
          })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(EmbeddedEditUrlResponseSchema),
  getEmbeddedSignUrlSignatureId: oc
    .route({
      method: 'GET',
      path: '/embedded/sign_url/{signature_id}',
      tags: ['Embedded'],
      summary: 'Get Embedded Sign URL',
      description:
        'Retrieves an embedded object containing a signature url that can be opened in an iFrame. Note that templates created via the embedded template process will only be accessible through the API.',
      successDescription: 'successful operation',
    })
    .input(z.object({ signature_id: z.string() }))
    .output(EmbeddedSignUrlResponseSchema),
  getFaxFaxId: oc
    .route({
      method: 'GET',
      path: '/fax/{fax_id}',
      tags: ['Fax'],
      summary: 'Get Fax',
      description: 'Returns information about a Fax',
      successDescription: 'successful operation',
    })
    .input(z.object({ fax_id: z.string() }))
    .output(FaxGetResponseSchema),
  deleteFaxFaxId: oc
    .route({
      method: 'DELETE',
      path: '/fax/{fax_id}',
      tags: ['Fax'],
      summary: 'Delete Fax',
      description: 'Deletes the specified Fax from the system',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ fax_id: z.string() })),
  getFaxFilesFaxId: oc
    .route({
      method: 'GET',
      path: '/fax/files/{fax_id}',
      tags: ['Fax'],
      summary: 'Download Fax Files',
      description: 'Downloads files associated with a Fax',
      successDescription: 'successful operation',
    })
    .input(z.object({ fax_id: z.string() })),
  putFaxLineAddUser: oc
    .route({
      method: 'PUT',
      path: '/fax_line/add_user',
      tags: ['Fax Line'],
      summary: 'Add Fax Line User',
      description: 'Grants a user access to the specified Fax Line.',
      successDescription: 'successful operation',
    })
    .input(FaxLineAddUserRequestSchema)
    .output(FaxLineResponseSchema),
  getFaxLineAreaCodes: oc
    .route({
      method: 'GET',
      path: '/fax_line/area_codes',
      tags: ['Fax Line'],
      summary: 'Get Available Fax Line Area Codes',
      description: 'Returns a list of available area codes for a given state/province and city',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        country: z.enum(['CA', 'US', 'UK']).meta({ examples: ['US'] }),
        state: z
          .enum([
            'AK',
            'AL',
            'AR',
            'AZ',
            'CA',
            'CO',
            'CT',
            'DC',
            'DE',
            'FL',
            'GA',
            'HI',
            'IA',
            'ID',
            'IL',
            'IN',
            'KS',
            'KY',
            'LA',
            'MA',
            'MD',
            'ME',
            'MI',
            'MN',
            'MO',
            'MS',
            'MT',
            'NC',
            'ND',
            'NE',
            'NH',
            'NJ',
            'NM',
            'NV',
            'NY',
            'OH',
            'OK',
            'OR',
            'PA',
            'RI',
            'SC',
            'SD',
            'TN',
            'TX',
            'UT',
            'VA',
            'VT',
            'WA',
            'WI',
            'WV',
            'WY',
          ])
          .exactOptional(),
        province: z
          .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
          .exactOptional(),
        city: z.string().exactOptional(),
      }),
    )
    .output(FaxLineAreaCodeGetResponseSchema),
  postFaxLineCreate: oc
    .route({
      method: 'POST',
      path: '/fax_line/create',
      tags: ['Fax Line'],
      summary: 'Purchase Fax Line',
      description: 'Purchases a new Fax Line',
      successDescription: 'successful operation',
    })
    .input(FaxLineCreateRequestSchema)
    .output(FaxLineResponseSchema),
  getFaxLine: oc
    .route({
      method: 'GET',
      path: '/fax_line',
      tags: ['Fax Line'],
      summary: 'Get Fax Line',
      description: 'Returns the properties and settings of a Fax Line.',
      successDescription: 'successful operation',
    })
    .input(z.object({ number: z.string().meta({ examples: ['123-123-1234'] }) }))
    .output(FaxLineResponseSchema),
  deleteFaxLine: oc
    .route({
      method: 'DELETE',
      path: '/fax_line',
      tags: ['Fax Line'],
      summary: 'Delete Fax Line',
      description: 'Deletes the specified Fax Line from the subscription.',
      successDescription: 'successful operation',
    })
    .input(FaxLineDeleteRequestSchema),
  getFaxLineList: oc
    .route({
      method: 'GET',
      path: '/fax_line/list',
      tags: ['Fax Line'],
      summary: 'List Fax Lines',
      description: 'Returns the properties and settings of multiple Fax Lines.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        account_id: z
          .string()
          .meta({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({ examples: [20] })
          .exactOptional(),
        show_team_lines: z.stringbool().exactOptional(),
      }),
    )
    .output(FaxLineListResponseSchema),
  putFaxLineRemoveUser: oc
    .route({
      method: 'PUT',
      path: '/fax_line/remove_user',
      tags: ['Fax Line'],
      summary: 'Remove Fax Line Access',
      description: "Removes a user's access to the specified Fax Line",
      successDescription: 'successful operation',
    })
    .input(FaxLineRemoveUserRequestSchema)
    .output(FaxLineResponseSchema),
  getFaxList: oc
    .route({
      method: 'GET',
      path: '/fax/list',
      tags: ['Fax'],
      summary: 'Lists Faxes',
      description: 'Returns properties of multiple Faxes',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(FaxListResponseSchema),
  postFaxSend: oc
    .route({
      method: 'POST',
      path: '/fax/send',
      tags: ['Fax'],
      summary: 'Send Fax',
      description: 'Creates and sends a new Fax with the submitted file(s)',
      successDescription: 'successful operation',
    })
    .input(FaxSendRequestSchema)
    .output(FaxGetResponseSchema),
  postOauthToken: oc
    .route({
      method: 'POST',
      path: '/oauth/token',
      tags: ['OAuth'],
      summary: 'OAuth Token Generate',
      description:
        'Once you have retrieved the code from the user callback, you will need to exchange it for an access token via a backend call.',
      successDescription: 'successful operation',
    })
    .input(OAuthTokenGenerateRequestSchema)
    .output(OAuthTokenResponseSchema),
  postOauthTokenRefresh: oc
    .route({
      method: 'POST',
      path: '/oauth/token?refresh',
      tags: ['OAuth'],
      summary: 'OAuth Token Refresh',
      description:
        'Access tokens are only valid for a given period of time (typically one hour) for security reasons. Whenever acquiring an new access token its TTL is also given (see `expires_in`), along with a refresh token that can be used to acquire a new access token after the current one has expired.',
      successDescription: 'successful operation',
    })
    .input(OAuthTokenRefreshRequestSchema)
    .output(OAuthTokenResponseSchema),
  postReportCreate: oc
    .route({
      method: 'POST',
      path: '/report/create',
      tags: ['Report'],
      summary: 'Create Report',
      description:
        'Request the creation of one or more report(s).\n\nWhen the report(s) have been generated, you will receive an email (one per requested report type) containing a link to download the report as a CSV file. The requested date range may be up to 12 months in duration, and `start_date` must not be more than 10 years in the past.',
      successDescription: 'successful operation',
    })
    .input(ReportCreateRequestSchema)
    .output(ReportCreateResponseSchema),
  postSignatureRequestBulkCreateEmbeddedWithTemplate: oc
    .route({
      method: 'POST',
      path: '/signature_request/bulk_create_embedded_with_template',
      tags: ['Signature Request'],
      summary: 'Embedded Bulk Send with Template',
      description:
        'Creates BulkSendJob which sends up to 250 SignatureRequests in bulk based off of the provided Template(s) specified with the `template_ids` parameter to be signed in an embedded iFrame. These embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Only available for Standard plan and higher.',
      successDescription: 'successful operation',
    })
    .input(SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema)
    .output(BulkSendJobSendResponseSchema),
  postSignatureRequestBulkSendWithTemplate: oc
    .route({
      method: 'POST',
      path: '/signature_request/bulk_send_with_template',
      tags: ['Signature Request'],
      summary: 'Bulk Send with Template',
      description:
        'Creates BulkSendJob which sends up to 250 SignatureRequests in bulk based off of the provided Template(s) specified with the `template_ids` parameter.\n\n**NOTE:** Only available for Standard plan and higher.',
      successDescription: 'successful operation',
    })
    .input(SignatureRequestBulkSendWithTemplateRequestSchema)
    .output(BulkSendJobSendResponseSchema),
  postSignatureRequestCancelSignatureRequestId: oc
    .route({
      method: 'POST',
      path: '/signature_request/cancel/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Cancel Incomplete Signature Request',
      description:
        'Cancels an incomplete signature request. This action is **not reversible**.\n\nThe request will be canceled and signers will no longer be able to sign. If they try to access the signature request they will receive a HTTP 410 status code indicating that the resource has been deleted. Cancelation is asynchronous and a successful call to this endpoint will return an empty 200 OK response if the signature request is eligible to be canceled and has been successfully queued.\n\nThis 200 OK response does not indicate a successful cancelation of the signature request itself. The cancelation is confirmed via the `signature_request_canceled` event. It is recommended that a [callback handler](/api/reference/tag/Callbacks-and-Events) be implemented to listen for the `signature_request_canceled` event. This callback will be sent only when the cancelation has completed successfully. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the [API Dashboard](https://app.hellosign.com/apidashboard) and retry the cancelation if necessary.\n\nTo be eligible for cancelation, a signature request must have been sent successfully, must not yet have been signed by all signers, and you must either be the sender or own the API app under which it was sent. A partially signed signature request can be canceled.\n\n**NOTE:** To remove your access to a completed signature request, use the endpoint: `POST /signature_request/remove/[:signature_request_id]`.',
      successDescription: 'successful operation',
    })
    .input(z.object({ signature_request_id: z.string() })),
  postSignatureRequestCreateEmbedded: oc
    .route({
      method: 'POST',
      path: '/signature_request/create_embedded',
      tags: ['Signature Request'],
      summary: 'Create Embedded Signature Request',
      description:
        'Creates a new SignatureRequest with the submitted documents to be signed in an embedded iFrame. If form_fields_per_document is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.',
      successDescription: 'successful operation',
    })
    .input(SignatureRequestCreateEmbeddedRequestSchema)
    .output(SignatureRequestGetResponseSchema),
  postSignatureRequestCreateEmbeddedWithTemplate: oc
    .route({
      method: 'POST',
      path: '/signature_request/create_embedded_with_template',
      tags: ['Signature Request'],
      summary: 'Create Embedded Signature Request with Template',
      description:
        'Creates a new SignatureRequest based on the given Template(s) to be signed in an embedded iFrame. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.',
      successDescription: 'successful operation',
    })
    .input(SignatureRequestCreateEmbeddedWithTemplateRequestSchema)
    .output(SignatureRequestGetResponseSchema),
  putSignatureRequestEditSignatureRequestId: oc
    .route({
      method: 'PUT',
      path: '/signature_request/edit/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Edit Signature Request',
      description:
        'Edits and sends a SignatureRequest with the submitted documents. If `form_fields_per_document` is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        files: z
          .array(z.file())
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .array(z.string())
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        signers: z
          .array(SubSignatureRequestSignerSchema)
          .meta({
            description:
              'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        grouped_signers: z
          .array(SubSignatureRequestGroupedSignersSchema)
          .meta({
            description:
              'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        allow_decline: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        allow_reassign: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
          })
          .exactOptional(),
        attachments: z
          .array(SubAttachmentSchema)
          .meta({ description: 'A list describing the attachments' })
          .exactOptional(),
        cc_email_addresses: z
          .array(z.email())
          .meta({ description: 'The email addresses that should be CCed.' })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
          })
          .exactOptional(),
        custom_fields: z
          .array(SubCustomFieldSchema)
          .meta({
            description:
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          })
          .exactOptional(),
        field_options: SubFieldOptionsSchema.exactOptional(),
        form_field_groups: z
          .array(SubFormFieldGroupSchema)
          .meta({
            description:
              'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
          })
          .exactOptional(),
        form_field_rules: z
          .array(SubFormFieldRuleSchema)
          .meta({
            description:
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          })
          .exactOptional(),
        form_fields_per_document: z
          .array(SubFormFieldsPerDocumentBaseSchema)
          .meta({
            description:
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          })
          .exactOptional(),
        hide_text_tags: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          })
          .exactOptional(),
        is_eid: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signing_options: SubSigningOptionsSchema.exactOptional(),
        signing_redirect_url: z
          .string()
          .meta({
            description: 'The URL you want signers redirected to after they successfully sign.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        use_text_tags: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          })
          .exactOptional(),
        ignore_text_tags_extraction_errors: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          })
          .exactOptional(),
        expires_at: z
          .int()
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          })
          .exactOptional(),
      }),
    )
    .output(SignatureRequestGetResponseSchema),
  putSignatureRequestEditEmbeddedSignatureRequestId: oc
    .route({
      method: 'PUT',
      path: '/signature_request/edit_embedded/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Edit Embedded Signature Request',
      description:
        'Edits a SignatureRequest with the submitted documents to be signed in an embedded iFrame. If form_fields_per_document is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        files: z
          .array(z.file())
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .array(z.string())
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        signers: z
          .array(SubSignatureRequestSignerSchema)
          .meta({
            description:
              'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        grouped_signers: z
          .array(SubSignatureRequestGroupedSignersSchema)
          .meta({
            description:
              'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        allow_decline: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        allow_reassign: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
          })
          .exactOptional(),
        attachments: z
          .array(SubAttachmentSchema)
          .meta({ description: 'A list describing the attachments' })
          .exactOptional(),
        cc_email_addresses: z
          .array(z.email())
          .meta({ description: 'The email addresses that should be CCed.' })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
        custom_fields: z
          .array(SubCustomFieldSchema)
          .meta({
            description:
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          })
          .exactOptional(),
        field_options: SubFieldOptionsSchema.exactOptional(),
        form_field_groups: z
          .array(SubFormFieldGroupSchema)
          .meta({
            description:
              'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
          })
          .exactOptional(),
        form_field_rules: z
          .array(SubFormFieldRuleSchema)
          .meta({
            description:
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          })
          .exactOptional(),
        form_fields_per_document: z
          .array(SubFormFieldsPerDocumentBaseSchema)
          .meta({
            description:
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          })
          .exactOptional(),
        hide_text_tags: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signing_options: SubSigningOptionsSchema.exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        use_text_tags: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          })
          .exactOptional(),
        ignore_text_tags_extraction_errors: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          })
          .exactOptional(),
        populate_auto_fill_fields: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          })
          .exactOptional(),
        expires_at: z
          .int()
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          })
          .exactOptional(),
      }),
    )
    .output(SignatureRequestGetResponseSchema),
  putSignatureRequestEditEmbeddedWithTemplateSignatureRequestId: oc
    .route({
      method: 'PUT',
      path: '/signature_request/edit_embedded_with_template/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Edit Embedded Signature Request with Template',
      description:
        'Edits a SignatureRequest based on the given Template(s) to be signed in an embedded iFrame. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        template_ids: z
          .array(z.string())
          .meta({
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
        allow_decline: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        ccs: z
          .array(SubCCSchema)
          .meta({
            description:
              'Add CC email recipients. Required when a CC role exists for the Template.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
        custom_fields: z
          .array(SubCustomFieldSchema)
          .meta({
            description:
              'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
          })
          .exactOptional(),
        files: z
          .array(z.file())
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .array(z.string())
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signers: z
          .array(SubSignatureRequestTemplateSignerSchema)
          .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
        signing_options: SubSigningOptionsSchema.exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        populate_auto_fill_fields: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          })
          .exactOptional(),
      }),
    )
    .output(SignatureRequestGetResponseSchema),
  putSignatureRequestEditWithTemplateSignatureRequestId: oc
    .route({
      method: 'PUT',
      path: '/signature_request/edit_with_template/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Edit Signature Request With Template',
      description:
        'Edits and sends a SignatureRequest based off of the Template(s) specified with the template_ids parameter.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        template_ids: z
          .array(z.string())
          .meta({
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
        allow_decline: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        ccs: z
          .array(SubCCSchema)
          .meta({
            description:
              'Add CC email recipients. Required when a CC role exists for the Template.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
          })
          .exactOptional(),
        custom_fields: z
          .array(SubCustomFieldSchema)
          .meta({
            description:
              'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
          })
          .exactOptional(),
        files: z
          .array(z.file())
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .array(z.string())
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        is_eid: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signers: z
          .array(SubSignatureRequestTemplateSignerSchema)
          .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
        signing_options: SubSigningOptionsSchema.exactOptional(),
        signing_redirect_url: z
          .string()
          .meta({
            description: 'The URL you want signers redirected to after they successfully sign.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
      }),
    )
    .output(SignatureRequestGetResponseSchema),
  getSignatureRequestFilesSignatureRequestId: oc
    .route({
      method: 'GET',
      path: '/signature_request/files/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Download Files',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a PDF or ZIP file.\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        file_type: z.enum(['pdf', 'zip']).default('pdf').exactOptional(),
      }),
    ),
  getSignatureRequestFilesAsDataUriSignatureRequestId: oc
    .route({
      method: 'GET',
      path: '/signature_request/files_as_data_uri/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Download Files as Data Uri',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a JSON object with a `data_uri` representing the base64 encoded file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      successDescription: 'successful operation',
    })
    .input(z.object({ signature_request_id: z.string() }))
    .output(FileResponseDataUriSchema),
  getSignatureRequestFilesAsFileUrlSignatureRequestId: oc
    .route({
      method: 'GET',
      path: '/signature_request/files_as_file_url/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Download Files as File Url',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a JSON object with a url to the file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        force_download: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(FileResponseSchema),
  getSignatureRequestSignatureRequestId: oc
    .route({
      method: 'GET',
      path: '/signature_request/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Get Signature Request',
      description:
        'Returns the status of the SignatureRequest specified by the `signature_request_id` parameter.',
      successDescription: 'successful operation',
    })
    .input(z.object({ signature_request_id: z.string() }))
    .output(SignatureRequestGetResponseSchema),
  getSignatureRequestList: oc
    .route({
      method: 'GET',
      path: '/signature_request/list',
      tags: ['Signature Request'],
      summary: 'List Signature Requests',
      description:
        'Returns a list of SignatureRequests that you can access. This includes SignatureRequests you have sent as well as received, but not ones that you have been CCed on.\n\nTake a look at our [search guide](/api/reference/search/) to learn more about querying signature requests.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(SignatureRequestListResponseSchema),
  postSignatureRequestReleaseHoldSignatureRequestId: oc
    .route({
      method: 'POST',
      path: '/signature_request/release_hold/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Release On-Hold Signature Request',
      description:
        'Releases a held SignatureRequest that was claimed and prepared from an [UnclaimedDraft](/api/reference/tag/Unclaimed-Draft). The owner of the Draft must indicate at Draft creation that the SignatureRequest created from the Draft should be held. Releasing the SignatureRequest will send requests to all signers.',
      successDescription: 'successful operation',
    })
    .input(z.object({ signature_request_id: z.string() }))
    .output(SignatureRequestGetResponseSchema),
  postSignatureRequestRemindSignatureRequestId: oc
    .route({
      method: 'POST',
      path: '/signature_request/remind/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Send Request Reminder',
      description:
        'Sends an email to the signer reminding them to sign the signature request. You cannot send a reminder within 1 hour of the last reminder that was sent. This includes manual AND automatic reminders.\n\n**NOTE:** This action can **not** be used with embedded signature requests.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        email_address: z
          .email()
          .meta({ description: 'The email address of the signer to send a reminder to.' }),
        name: z
          .string()
          .meta({
            description:
              'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
          })
          .exactOptional(),
      }),
    )
    .output(SignatureRequestGetResponseSchema),
  postSignatureRequestRemoveSignatureRequestId: oc
    .route({
      method: 'POST',
      path: '/signature_request/remove/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Remove Signature Request Access',
      description:
        'Removes your access to a completed signature request. This action is **not reversible**.\n\nThe signature request must be fully executed by all parties (signed or declined to sign). Other parties will continue to maintain access to the completed signature request document(s).\n\nUnlike /signature_request/cancel, this endpoint is synchronous and your access will be immediately removed. Upon successful removal, this endpoint will return a 200 OK response.',
      successDescription: 'successful operation',
    })
    .input(z.object({ signature_request_id: z.string() })),
  postSignatureRequestSend: oc
    .route({
      method: 'POST',
      path: '/signature_request/send',
      tags: ['Signature Request'],
      summary: 'Send Signature Request',
      description:
        'Creates and sends a new SignatureRequest with the submitted documents. If `form_fields_per_document` is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents.',
      successDescription: 'successful operation',
    })
    .input(SignatureRequestSendRequestSchema)
    .output(SignatureRequestGetResponseSchema),
  postSignatureRequestSendWithTemplate: oc
    .route({
      method: 'POST',
      path: '/signature_request/send_with_template',
      tags: ['Signature Request'],
      summary: 'Send with Template',
      description:
        'Creates and sends a new SignatureRequest based off of the Template(s) specified with the `template_ids` parameter.',
      successDescription: 'successful operation',
    })
    .input(SignatureRequestSendWithTemplateRequestSchema)
    .output(SignatureRequestGetResponseSchema),
  postSignatureRequestUpdateSignatureRequestId: oc
    .route({
      method: 'POST',
      path: '/signature_request/update/{signature_request_id}',
      tags: ['Signature Request'],
      summary: 'Update Signature Request',
      description:
        'Updates the email address and/or the name for a given signer on a signature request. You can listen for the `signature_request_email_bounce` event on your app or account to detect bounced emails, and respond with this method.\n\nUpdating the email address of a signer will generate a new `signature_id` value.\n\n**NOTE:** This action cannot be performed on a signature request with an appended signature page.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        email_address: z
          .email()
          .meta({
            description:
              'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
          })
          .exactOptional(),
        signature_id: z.string().meta({ description: 'The signature ID for the recipient.' }),
        expires_at: z
          .int()
          .nullable()
          .meta({
            description:
              'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          })
          .exactOptional(),
      }),
    )
    .output(SignatureRequestGetResponseSchema),
  putTeamAddMember: oc
    .route({
      method: 'PUT',
      path: '/team/add_member',
      tags: ['Team'],
      summary: 'Add User to Team',
      description:
        'Invites a user (specified using the `email_address` parameter) to your Team. If the user does not currently have a Dropbox Sign Account, a new one will be created for them. If a user is already a part of another Team, a `team_invite_failed` error will be returned.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        team_id: z.string().exactOptional(),
        account_id: z
          .string()
          .meta({
            description:
              '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
          })
          .exactOptional(),
        email_address: z
          .email()
          .meta({
            description:
              '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
          })
          .exactOptional(),
        role: z
          .enum(['Member', 'Developer', 'Team Manager', 'Admin'])
          .meta({
            description:
              'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
          })
          .exactOptional(),
      }),
    )
    .output(TeamGetResponseSchema),
  postTeamCreate: oc
    .route({
      method: 'POST',
      path: '/team/create',
      tags: ['Team'],
      summary: 'Create Team',
      description:
        'Creates a new Team and makes you a member. You must not currently belong to a Team to invoke.',
      successDescription: 'successful operation',
    })
    .input(TeamCreateRequestSchema)
    .output(TeamGetResponseSchema),
  deleteTeamDestroy: oc.route({
    method: 'DELETE',
    path: '/team/destroy',
    tags: ['Team'],
    summary: 'Delete Team',
    description:
      'Deletes your Team. Can only be invoked when you have a Team with only one member (yourself).',
    successDescription: 'successful operation',
  }),
  getTeam: oc
    .route({
      method: 'GET',
      path: '/team',
      tags: ['Team'],
      summary: 'Get Team',
      description:
        'Returns information about your Team as well as a list of its members. If you do not belong to a Team, a 404 error with an error_name of "not_found" will be returned.',
      successDescription: 'successful operation',
    })
    .output(TeamGetResponseSchema),
  putTeam: oc
    .route({
      method: 'PUT',
      path: '/team',
      tags: ['Team'],
      summary: 'Update Team',
      description: 'Updates the name of your Team.',
      successDescription: 'successful operation',
    })
    .input(TeamUpdateRequestSchema)
    .output(TeamGetResponseSchema),
  getTeamInfo: oc
    .route({
      method: 'GET',
      path: '/team/info',
      tags: ['Team'],
      summary: 'Get Team Info',
      description: 'Provides information about a team.',
      successDescription: 'successful operation',
    })
    .input(z.object({ team_id: z.string().exactOptional() }))
    .output(TeamGetInfoResponseSchema),
  getTeamInvites: oc
    .route({
      method: 'GET',
      path: '/team/invites',
      tags: ['Team'],
      summary: 'List Team Invites',
      description: 'Provides a list of team invites (and their roles).',
      successDescription: 'successful operation',
    })
    .input(z.object({ email_address: z.string().exactOptional() }))
    .output(TeamInvitesResponseSchema),
  getTeamMembersTeamId: oc
    .route({
      method: 'GET',
      path: '/team/members/{team_id}',
      tags: ['Team'],
      summary: 'List Team Members',
      description:
        'Provides a paginated list of members (and their roles) that belong to a given team.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        team_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(TeamMembersResponseSchema),
  postTeamRemoveMember: oc
    .route({
      method: 'POST',
      path: '/team/remove_member',
      tags: ['Team'],
      summary: 'Remove User from Team',
      description:
        'Removes the provided user Account from your Team. If the Account had an outstanding invitation to your Team, the invitation will be expired. If you choose to transfer documents from the removed Account to an Account provided in the `new_owner_email_address` parameter (available only for Enterprise plans), the response status code will be 201, which indicates that your request has been queued but not fully executed.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(TeamRemoveMemberRequestSchema)
    .output(TeamGetResponseSchema),
  getTeamSettings: oc
    .route({
      method: 'GET',
      path: '/team/settings',
      tags: ['Team'],
      summary: 'Get team settings',
      description:
        "team_id is an optional query parameter and defaults to the authenticated account's team. An organization admin can specify a subteam.",
      successDescription: 'successful operation',
    })
    .input(z.object({ team_id: z.string().exactOptional() }))
    .output(TeamSettingsResponseSchema),
  postTeamSettings: oc
    .route({
      method: 'POST',
      path: '/team/settings',
      tags: ['Team'],
      summary: 'Modify team settings',
      description:
        "team_id is an optional query parameter and defaults to the authenticated account's team. An organization admin can specify a subteam.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        team_id: z.string().exactOptional(),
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
            data_residency: DataResidencySchema.meta({
              description: "Region where the team's documents are stored at rest.",
            }).exactOptional(),
            allow_team_delete_document_for_everyone: z
              .boolean()
              .meta({
                description:
                  'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
              })
              .exactOptional(),
            allow_team_download_csv: z
              .boolean()
              .meta({
                description:
                  'Whether the sender, in addition to admins, can download document data as a CSV.',
              })
              .exactOptional(),
            lock_team_template_creation: z
              .boolean()
              .meta({
                description:
                  'When enabled, only admins can create and edit templates and template links.',
              })
              .exactOptional(),
            lock_team_template_gallery: z
              .boolean()
              .meta({
                description: 'When enabled, only admins can access and use the template gallery.',
              })
              .exactOptional(),
            self_sign_message: z
              .string()
              .meta({
                description:
                  'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
              })
              .exactOptional(),
            self_sign_title: z
              .string()
              .meta({
                description:
                  'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
              })
              .exactOptional(),
            signature_request_message: z
              .string()
              .meta({
                description:
                  'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
              })
              .exactOptional(),
            signature_request_title: z
              .string()
              .meta({
                description:
                  'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
              })
              .exactOptional(),
            multifactor_auth_app: z
              .boolean()
              .meta({
                description:
                  'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
              })
              .exactOptional(),
            multifactor_auth_sms: z
              .boolean()
              .meta({
                description:
                  'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
              })
              .exactOptional(),
            qualified_esignature_enabled: z
              .boolean()
              .meta({
                description: 'Whether qualified electronic signatures are enabled for the team.',
              })
              .exactOptional(),
            sms_signature_delivery: z
              .boolean()
              .meta({ description: 'Whether signature requests can be delivered by SMS.' })
              .exactOptional(),
            nom151_enabled: z
              .boolean()
              .meta({ description: 'Whether NOM-151 compliance is enabled for the team.' })
              .exactOptional(),
            should_enable_in_person_signing: z
              .boolean()
              .meta({ description: 'Whether in-person signing is enabled for the team.' })
              .exactOptional(),
            everyone_has_signed_email: z
              .string()
              .meta({ description: 'Email address notified when everyone has signed.' })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ description: "The team's time zone identifier." })
              .exactOptional(),
            notify_cc_recipients_setting: z
              .array(NotifyCCRecipientEventSchema)
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Events for which CC recipients receive notifications.' })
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
                  'data_residency',
                  'allow_team_delete_document_for_everyone',
                  'allow_team_download_csv',
                  'lock_team_template_creation',
                  'lock_team_template_gallery',
                  'self_sign_message',
                  'self_sign_title',
                  'signature_request_message',
                  'signature_request_title',
                  'multifactor_auth_app',
                  'multifactor_auth_sms',
                  'qualified_esignature_enabled',
                  'sms_signature_delivery',
                  'nom151_enabled',
                  'should_enable_in_person_signing',
                  'everyone_has_signed_email',
                  'timezone',
                  'notify_cc_recipients_setting',
                ].includes(key) || z.any().safeParse(value).success,
            ),
          )
          .meta({
            description:
              'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
          })
          .exactOptional(),
        lock: z
          .looseObject({
            company: TeamSettingLockSchema.meta({
              description: 'Company name associated with this account or team.',
            }).exactOptional(),
            custom_signing_redirect_enabled: TeamSettingLockSchema.meta({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            }).exactOptional(),
            custom_signing_redirect_url: TeamSettingLockSchema.meta({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            }).exactOptional(),
            custom_tagline: TeamSettingLockSchema.meta({
              description: 'Company tagline shown with the account or team branding.',
            }).exactOptional(),
            date_format: TeamSettingLockSchema.meta({
              description:
                'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
            }).exactOptional(),
            is_signature_reminders_enabled: TeamSettingLockSchema.meta({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            }).exactOptional(),
            request_email_from: TeamSettingLockSchema.meta({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            }).exactOptional(),
            request_email_signature: TeamSettingLockSchema.meta({
              description: 'Text appended to the end of signature request emails.',
            }).exactOptional(),
            required_signature_types: TeamSettingLockSchema.meta({
              description: 'Signature creation methods a signer is allowed to use.',
            }).exactOptional(),
            should_enable_tamper_proof: TeamSettingLockSchema.meta({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            }).exactOptional(),
            should_include_distinct_pdfs: TeamSettingLockSchema.meta({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            }).exactOptional(),
            should_offer_signer_access_code: TeamSettingLockSchema.meta({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            }).exactOptional(),
            should_offer_signer_sms_authentication: TeamSettingLockSchema.meta({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            }).exactOptional(),
            should_remove_document_id: TeamSettingLockSchema.meta({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            }).exactOptional(),
            data_residency: TeamSettingLockSchema.meta({
              description: "Region where the team's documents are stored at rest.",
            }).exactOptional(),
            allow_team_delete_document_for_everyone: TeamSettingLockSchema.meta({
              description:
                'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
            }).exactOptional(),
            allow_team_download_csv: TeamSettingLockSchema.meta({
              description:
                'Whether the sender, in addition to admins, can download document data as a CSV.',
            }).exactOptional(),
            lock_team_template_creation: TeamSettingLockSchema.meta({
              description:
                'When enabled, only admins can create and edit templates and template links.',
            }).exactOptional(),
            lock_team_template_gallery: TeamSettingLockSchema.meta({
              description: 'When enabled, only admins can access and use the template gallery.',
            }).exactOptional(),
            self_sign_message: TeamSettingLockSchema.meta({
              description:
                'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }).exactOptional(),
            self_sign_title: TeamSettingLockSchema.meta({
              description:
                'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }).exactOptional(),
            signature_request_message: TeamSettingLockSchema.meta({
              description:
                'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }).exactOptional(),
            signature_request_title: TeamSettingLockSchema.meta({
              description:
                'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }).exactOptional(),
            multifactor_auth_app: TeamSettingLockSchema.meta({
              description:
                'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
            }).exactOptional(),
            multifactor_auth_sms: TeamSettingLockSchema.meta({
              description:
                'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
            }).exactOptional(),
            qualified_esignature_enabled: TeamSettingLockSchema.meta({
              description: 'Whether qualified electronic signatures are enabled for the team.',
            }).exactOptional(),
            sms_signature_delivery: TeamSettingLockSchema.meta({
              description: 'Whether signature requests can be delivered by SMS.',
            }).exactOptional(),
            nom151_enabled: TeamSettingLockSchema.meta({
              description: 'Whether NOM-151 compliance is enabled for the team.',
            }).exactOptional(),
            should_enable_in_person_signing: TeamSettingLockSchema.meta({
              description: 'Whether in-person signing is enabled for the team.',
            }).exactOptional(),
            everyone_has_signed_email: TeamSettingLockSchema.meta({
              description: 'Email address notified when everyone has signed.',
            }).exactOptional(),
            timezone: TeamSettingLockSchema.meta({
              description: "The team's time zone identifier.",
            }).exactOptional(),
            notify_cc_recipients_setting: TeamSettingLockSchema.meta({
              description: 'Events for which CC recipients receive notifications.',
            }).exactOptional(),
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
                  'data_residency',
                  'allow_team_delete_document_for_everyone',
                  'allow_team_download_csv',
                  'lock_team_template_creation',
                  'lock_team_template_gallery',
                  'self_sign_message',
                  'self_sign_title',
                  'signature_request_message',
                  'signature_request_title',
                  'multifactor_auth_app',
                  'multifactor_auth_sms',
                  'qualified_esignature_enabled',
                  'sms_signature_delivery',
                  'nom151_enabled',
                  'should_enable_in_person_signing',
                  'everyone_has_signed_email',
                  'timezone',
                  'notify_cc_recipients_setting',
                ].includes(key) || TeamSettingLockSchema.safeParse(value).success,
            ),
          )
          .meta({
            description:
              'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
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
              'data_residency',
              'allow_team_delete_document_for_everyone',
              'allow_team_download_csv',
              'lock_team_template_creation',
              'lock_team_template_gallery',
              'self_sign_message',
              'self_sign_title',
              'signature_request_message',
              'signature_request_title',
              'multifactor_auth_app',
              'multifactor_auth_sms',
              'qualified_esignature_enabled',
              'sms_signature_delivery',
              'nom151_enabled',
              'should_enable_in_person_signing',
              'everyone_has_signed_email',
              'timezone',
              'notify_cc_recipients_setting',
            ]),
          )
          .meta({
            description:
              'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
          })
          .exactOptional(),
      }),
    )
    .output(TeamSettingsResponseSchema),
  getTeamSubTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/team/sub_teams/{team_id}',
      tags: ['Team'],
      summary: 'List Sub Teams',
      description: 'Provides a paginated list of sub teams that belong to a given team.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        team_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(TeamSubTeamsResponseSchema),
  postTemplateAddUserTemplateId: oc
    .route({
      method: 'POST',
      path: '/template/add_user/{template_id}',
      tags: ['Template'],
      summary: 'Add User to Template',
      description:
        'Gives the specified Account access to the specified Template. The specified Account must be a part of your Team.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        template_id: z.string(),
        account_id: z
          .string()
          .meta({
            description:
              'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
          })
          .exactOptional(),
        email_address: z
          .email()
          .meta({
            description:
              'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
          })
          .exactOptional(),
        skip_notification: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(TemplateGetResponseSchema),
  postTemplateCreate: oc
    .route({
      method: 'POST',
      path: '/template/create',
      tags: ['Template'],
      summary: 'Create Template',
      description:
        'Creates a template that can be used in future signature requests.\n\nIf `client_id` is provided, the template will be created as an embedded template. Embedded templates can be used for embedded signature requests and can be edited later by generating a new `edit_url` with [/embedded/edit_url/{template_id}](/api/reference/operation/embeddedEditUrl/).\n\nTemplate creation may complete asynchronously after the initial request is accepted. It is recommended that a callback be implemented to listen for the callback event. A `template_created` event indicates the template is ready to use, while a `template_error` event indicates there was a problem while creating the template. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the API dashboard and retry the request if necessary.',
      successDescription: 'successful operation',
    })
    .input(TemplateCreateRequestSchema)
    .output(TemplateCreateResponseSchema),
  postTemplateCreateEmbeddedDraft: oc
    .route({
      method: 'POST',
      path: '/template/create_embedded_draft',
      tags: ['Template'],
      summary: 'Create Embedded Template Draft',
      description:
        "The first step in an embedded template workflow. Creates a draft template that can then be further set up in the template 'edit' stage.",
      successDescription: 'successful operation',
    })
    .input(TemplateCreateEmbeddedDraftRequestSchema)
    .output(TemplateCreateEmbeddedDraftResponseSchema),
  postTemplateDeleteTemplateId: oc
    .route({
      method: 'POST',
      path: '/template/delete/{template_id}',
      tags: ['Template'],
      summary: 'Delete Template',
      description: 'Completely deletes the template specified from the account.',
      successDescription: 'successful operation',
    })
    .input(z.object({ template_id: z.string() })),
  getTemplateFilesTemplateId: oc
    .route({
      method: 'GET',
      path: '/template/files/{template_id}',
      tags: ['Template'],
      summary: 'Get Template Files',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a PDF or ZIP file.\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({ template_id: z.string(), file_type: z.enum(['pdf', 'zip']).exactOptional() }),
    ),
  getTemplateFilesAsDataUriTemplateId: oc
    .route({
      method: 'GET',
      path: '/template/files_as_data_uri/{template_id}',
      tags: ['Template'],
      summary: 'Get Template Files as Data Uri',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a JSON object with a `data_uri` representing the base64 encoded file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      successDescription: 'successful operation',
    })
    .input(z.object({ template_id: z.string() }))
    .output(FileResponseDataUriSchema),
  getTemplateFilesAsFileUrlTemplateId: oc
    .route({
      method: 'GET',
      path: '/template/files_as_file_url/{template_id}',
      tags: ['Template'],
      summary: 'Get Template Files as File Url',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a JSON object with a url to the file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        template_id: z.string(),
        force_download: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(FileResponseSchema),
  getTemplateTemplateId: oc
    .route({
      method: 'GET',
      path: '/template/{template_id}',
      tags: ['Template'],
      summary: 'Get Template',
      description: 'Returns the Template specified by the `template_id` parameter.',
      successDescription: 'successful operation',
    })
    .input(z.object({ template_id: z.string() }))
    .output(TemplateGetResponseSchema),
  getTemplateList: oc
    .route({
      method: 'GET',
      path: '/template/list',
      tags: ['Template'],
      summary: 'List Templates',
      description:
        'Returns a list of the Templates that are accessible by you.\n\nTake a look at our [search guide](/api/reference/search/) to learn more about querying templates.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(TemplateListResponseSchema),
  postTemplateRemoveUserTemplateId: oc
    .route({
      method: 'POST',
      path: '/template/remove_user/{template_id}',
      tags: ['Template'],
      summary: 'Remove User from Template',
      description: "Removes the specified Account's access to the specified Template.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        template_id: z.string(),
        account_id: z
          .string()
          .meta({
            description:
              'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
          })
          .exactOptional(),
        email_address: z
          .email()
          .meta({
            description:
              'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
          })
          .exactOptional(),
      }),
    )
    .output(TemplateGetResponseSchema),
  postTemplateUpdateFilesTemplateId: oc
    .route({
      method: 'POST',
      path: '/template/update_files/{template_id}',
      tags: ['Template'],
      summary: 'Update Template Files',
      description:
        'Overlays a new file with the overlay of an existing template. The new file(s) must:\n\n1. have the same or higher page count\n2. the same orientation as the file(s) being replaced.\n\nThis will not overwrite or in any way affect the existing template. Both the existing template and new template will be available for use after executing this endpoint. Also note that this will decrement your template quota.\n\nOverlaying new files is asynchronous and a successful call to this endpoint will return 200 OK response if the request passes initial validation checks.\n\nIt is recommended that a callback be implemented to listen for the callback event. A `template_created` event will be sent when the files are updated or a `template_error` event will be sent if there was a problem while updating the files. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the API dashboard and retry the request if necessary.\n\nIf the page orientation or page count is different from the original template document, we will notify you with a `template_error` [callback event](https://app.hellosign.com/api/eventsAndCallbacksWalkthrough).',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        template_id: z.string(),
        client_id: z
          .string()
          .meta({ description: "Client id of the app you're using to update this template." })
          .exactOptional(),
        files: z
          .array(z.file())
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .array(z.string())
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({ description: 'The new default template email message.' })
          .exactOptional(),
        subject: z
          .string()
          .max(100)
          .meta({ description: 'The new default template email subject.' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(TemplateUpdateFilesResponseSchema),
  postUnclaimedDraftCreate: oc
    .route({
      method: 'POST',
      path: '/unclaimed_draft/create',
      tags: ['Unclaimed Draft'],
      summary: 'Create Unclaimed Draft',
      description:
        'Creates a new Draft that can be claimed using the claim URL. The first authenticated user to access the URL will claim the Draft and will be shown either the "Sign and send" or the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a 404.',
      successDescription: 'successful operation',
    })
    .input(UnclaimedDraftCreateRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema),
  postUnclaimedDraftCreateEmbedded: oc
    .route({
      method: 'POST',
      path: '/unclaimed_draft/create_embedded',
      tags: ['Unclaimed Draft'],
      summary: 'Create Embedded Unclaimed Draft',
      description:
        'Creates a new Draft that can be claimed and used in an embedded iFrame. The first authenticated user to access the URL will claim the Draft and will be shown the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a `404`. For this embedded endpoint the `requester_email_address` parameter is required.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.',
      successDescription: 'successful operation',
    })
    .input(UnclaimedDraftCreateEmbeddedRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema),
  postUnclaimedDraftCreateEmbeddedWithTemplate: oc
    .route({
      method: 'POST',
      path: '/unclaimed_draft/create_embedded_with_template',
      tags: ['Unclaimed Draft'],
      summary: 'Create Embedded Unclaimed Draft with Template',
      description:
        'Creates a new Draft with a previously saved template(s) that can be claimed and used in an embedded iFrame. The first authenticated user to access the URL will claim the Draft and will be shown the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a `404`. For this embedded endpoint the `requester_email_address` parameter is required.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.',
      successDescription: 'successful operation',
    })
    .input(UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema),
  postUnclaimedDraftEditAndResendSignatureRequestId: oc
    .route({
      method: 'POST',
      path: '/unclaimed_draft/edit_and_resend/{signature_request_id}',
      tags: ['Unclaimed Draft'],
      summary: 'Edit and Resend Unclaimed Draft',
      description:
        "Creates a new signature request from an embedded request that can be edited prior to being sent to the recipients. Parameter `test_mode` can be edited prior to request. Signers can be edited in embedded editor. Requester's email address will remain unchanged if `requester_email_address` parameter is not set.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        signature_request_id: z.string(),
        client_id: z
          .string()
          .meta({
            description:
              'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
          }),
        editor_options: SubEditorOptionsSchema.exactOptional(),
        is_for_embedded_signing: z
          .boolean()
          .meta({
            description:
              'The request created from this draft will also be signable in embedded mode if set to `true`.',
          })
          .exactOptional(),
        requester_email_address: z
          .email()
          .meta({
            description:
              "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
          })
          .exactOptional(),
        requesting_redirect_url: z
          .string()
          .meta({
            description:
              'The URL you want signers redirected to after they successfully request a signature.',
          })
          .exactOptional(),
        show_progress_stepper: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
          })
          .exactOptional(),
        signing_redirect_url: z
          .string()
          .meta({
            description: 'The URL you want signers redirected to after they successfully sign.',
          })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(UnclaimedDraftCreateResponseSchema),
  postAccountUpdateEventCallback: oc
    .route({
      method: 'POST',
      path: '/accountUpdateEventCallback',
      tags: ['Callbacks and Events'],
      summary: 'Account Callbacks',
      description:
        'This type of callback URL can be set up at the account level (either by setting it through an API request to "/v3/account" or on the Account Settings page on hellosign.com).\n          \nAll signature request events that involve your account are reported to this URL. This includes events such as receiving a signature request, or when a signature request you\'ve sent is signed by someone. Events are reported to the account callback URL for either requests originating on hellosign.com, or on a partner site, via an embedded flow.\n\nYou can set your account callback by using the [account API call](https://app.hellosign.com/api/account/post) or manually on the [settings page](https://app.hellosign.com/home/myAccount#api).',
      successDescription: 'successful operation',
    })
    .input(EventCallbackPayloadSchema),
  postApiAppCreateEventCallback: oc
    .route({
      method: 'POST',
      path: '/apiAppCreateEventCallback',
      tags: ['Callbacks and Events'],
      summary: 'App Callbacks',
      description:
        'This type of callback URL is set up at the API app level. API apps are used to identify a partner integration and configure embedded flows ([embedded signign](https://app.hellosign.com/api/embeddedSigningWalkthrough), [embedded requesting](https://app.hellosign.com/api/embeddedRequestingWalkthrough), and [embedded templates](https://app.hellosign.com/api/embeddedTemplatesWalkthrough)) and [OAuth providers](https://app.hellosign.com/api/oauthWalkthrough)\n        \nAll events that involve signature requests created by an API app are reported to this URL. The event will include a `client_id` field to indicate which app the event is being reported for, which allows multiple API apps to share the same callback URL.\n\nYou can manage your apps and their callbacks from the [settings page](https://app.hellosign.com/home/myAccount#api).',
      successDescription: 'successful operation',
    })
    .input(EventCallbackPayloadSchema),
}
