import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BulkSendJobSendResponseSchema,
  FileResponseDataUriSchema,
  FileResponseSchema,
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
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubFormFieldRuleSchema,
  SubFormFieldsPerDocumentBaseSchema,
  SubSignatureRequestGroupedSignersSchema,
  SubSignatureRequestSignerSchema,
  SubSignatureRequestTemplateSignerSchema,
  SubSigningOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const signatureRequestRouter = t.router({
  postSignatureRequestBulkCreateEmbeddedWithTemplate: t.procedure
    .input(SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema)
    .output(BulkSendJobSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestBulkSendWithTemplate: t.procedure
    .input(SignatureRequestBulkSendWithTemplateRequestSchema)
    .output(BulkSendJobSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestCancelSignatureRequestId: t.procedure
    .input(z.object({ signature_request_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestCreateEmbedded: t.procedure
    .input(SignatureRequestCreateEmbeddedRequestSchema)
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestCreateEmbeddedWithTemplate: t.procedure
    .input(SignatureRequestCreateEmbeddedWithTemplateRequestSchema)
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditSignatureRequestId: t.procedure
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
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditEmbeddedSignatureRequestId: t.procedure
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
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditEmbeddedWithTemplateSignatureRequestId: t.procedure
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
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditWithTemplateSignatureRequestId: t.procedure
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
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesSignatureRequestId: t.procedure
    .input(
      z.object({
        signature_request_id: z.string(),
        file_type: z.enum(['pdf', 'zip']).default('pdf').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesAsDataUriSignatureRequestId: t.procedure
    .input(z.object({ signature_request_id: z.string() }))
    .output(FileResponseDataUriSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesAsFileUrlSignatureRequestId: t.procedure
    .input(
      z.object({
        signature_request_id: z.string(),
        force_download: z.int().default(1).exactOptional(),
      }),
    )
    .output(FileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestSignatureRequestId: t.procedure
    .input(z.object({ signature_request_id: z.string() }))
    .output(SignatureRequestGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestList: t.procedure
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z.int().default(20).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(SignatureRequestListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestReleaseHoldSignatureRequestId: t.procedure
    .input(z.object({ signature_request_id: z.string() }))
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestRemindSignatureRequestId: t.procedure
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
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestRemoveSignatureRequestId: t.procedure
    .input(z.object({ signature_request_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestSend: t.procedure
    .input(SignatureRequestSendRequestSchema)
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestSendWithTemplate: t.procedure
    .input(SignatureRequestSendWithTemplateRequestSchema)
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestUpdateSignatureRequestId: t.procedure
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
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
