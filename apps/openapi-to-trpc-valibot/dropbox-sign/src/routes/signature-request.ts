import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ signature_request_id: v.string() }))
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
      v.object({
        signature_request_id: v.string(),
        files: v.optional(
          v.pipe(
            v.array(v.file()),
            v.description(
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        file_urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        signers: v.optional(
          v.pipe(
            v.array(SubSignatureRequestSignerSchema),
            v.description(
              'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
            ),
          ),
        ),
        grouped_signers: v.optional(
          v.pipe(
            v.array(SubSignatureRequestGroupedSignersSchema),
            v.description(
              'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
            ),
          ),
        ),
        allow_decline: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          ),
        ),
        allow_reassign: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
          ),
        ),
        attachments: v.optional(
          v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
        ),
        cc_email_addresses: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description('The email addresses that should be CCed.'),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
            ),
          ),
        ),
        custom_fields: v.optional(
          v.pipe(
            v.array(SubCustomFieldSchema),
            v.description(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ),
        ),
        field_options: v.optional(SubFieldOptionsSchema),
        form_field_groups: v.optional(
          v.pipe(
            v.array(SubFormFieldGroupSchema),
            v.description(
              'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            ),
          ),
        ),
        form_field_rules: v.optional(
          v.pipe(
            v.array(SubFormFieldRuleSchema),
            v.description(
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
            ),
          ),
        ),
        form_fields_per_document: v.optional(
          v.pipe(
            v.array(SubFormFieldsPerDocumentBaseSchema),
            v.description(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ),
        ),
        hide_text_tags: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          ),
        ),
        is_eid: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
          ),
        ),
        message: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(5000)),
            v.description('The custom message in the email that will be sent to the signers.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            ),
          ),
        ),
        signing_options: v.optional(SubSigningOptionsSchema),
        signing_redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL you want signers redirected to after they successfully sign.'),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The subject in the email that will be sent to the signers.'),
          ),
        ),
        test_mode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The title you want to assign to the SignatureRequest.'),
          ),
        ),
        use_text_tags: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          ),
        ),
        ignore_text_tags_extraction_errors: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
            ),
          ),
        ),
      }),
    )
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditEmbeddedSignatureRequestId: t.procedure
    .input(
      v.object({
        signature_request_id: v.string(),
        files: v.optional(
          v.pipe(
            v.array(v.file()),
            v.description(
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        file_urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        signers: v.optional(
          v.pipe(
            v.array(SubSignatureRequestSignerSchema),
            v.description(
              'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
            ),
          ),
        ),
        grouped_signers: v.optional(
          v.pipe(
            v.array(SubSignatureRequestGroupedSignersSchema),
            v.description(
              'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
            ),
          ),
        ),
        allow_decline: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          ),
        ),
        allow_reassign: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
          ),
        ),
        attachments: v.optional(
          v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
        ),
        cc_email_addresses: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description('The email addresses that should be CCed.'),
          ),
        ),
        client_id: v.pipe(
          v.string(),
          v.description(
            "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          ),
        ),
        custom_fields: v.optional(
          v.pipe(
            v.array(SubCustomFieldSchema),
            v.description(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ),
        ),
        field_options: v.optional(SubFieldOptionsSchema),
        form_field_groups: v.optional(
          v.pipe(
            v.array(SubFormFieldGroupSchema),
            v.description(
              'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            ),
          ),
        ),
        form_field_rules: v.optional(
          v.pipe(
            v.array(SubFormFieldRuleSchema),
            v.description(
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
            ),
          ),
        ),
        form_fields_per_document: v.optional(
          v.pipe(
            v.array(SubFormFieldsPerDocumentBaseSchema),
            v.description(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ),
        ),
        hide_text_tags: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          ),
        ),
        message: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(5000)),
            v.description('The custom message in the email that will be sent to the signers.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            ),
          ),
        ),
        signing_options: v.optional(SubSigningOptionsSchema),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The subject in the email that will be sent to the signers.'),
          ),
        ),
        test_mode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The title you want to assign to the SignatureRequest.'),
          ),
        ),
        use_text_tags: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          ),
        ),
        ignore_text_tags_extraction_errors: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          ),
        ),
        populate_auto_fill_fields: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
            ),
          ),
        ),
      }),
    )
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditEmbeddedWithTemplateSignatureRequestId: t.procedure
    .input(
      v.object({
        signature_request_id: v.string(),
        template_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          ),
        ),
        allow_decline: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          ),
        ),
        ccs: v.optional(
          v.pipe(
            v.array(SubCCSchema),
            v.description(
              'Add CC email recipients. Required when a CC role exists for the Template.',
            ),
          ),
        ),
        client_id: v.pipe(
          v.string(),
          v.description(
            "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          ),
        ),
        custom_fields: v.optional(
          v.pipe(
            v.array(SubCustomFieldSchema),
            v.description(
              'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
            ),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.array(v.file()),
            v.description(
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        file_urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(5000)),
            v.description('The custom message in the email that will be sent to the signers.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            ),
          ),
        ),
        signers: v.pipe(
          v.array(SubSignatureRequestTemplateSignerSchema),
          v.description('Add Signers to your Templated-based Signature Request.'),
        ),
        signing_options: v.optional(SubSigningOptionsSchema),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The subject in the email that will be sent to the signers.'),
          ),
        ),
        test_mode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The title you want to assign to the SignatureRequest.'),
          ),
        ),
        populate_auto_fill_fields: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          ),
        ),
      }),
    )
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditWithTemplateSignatureRequestId: t.procedure
    .input(
      v.object({
        signature_request_id: v.string(),
        template_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          ),
        ),
        allow_decline: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          ),
        ),
        ccs: v.optional(
          v.pipe(
            v.array(SubCCSchema),
            v.description(
              'Add CC email recipients. Required when a CC role exists for the Template.',
            ),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
            ),
          ),
        ),
        custom_fields: v.optional(
          v.pipe(
            v.array(SubCustomFieldSchema),
            v.description(
              'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
            ),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.array(v.file()),
            v.description(
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        file_urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        is_eid: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
          ),
        ),
        message: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(5000)),
            v.description('The custom message in the email that will be sent to the signers.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            ),
          ),
        ),
        signers: v.pipe(
          v.array(SubSignatureRequestTemplateSignerSchema),
          v.description('Add Signers to your Templated-based Signature Request.'),
        ),
        signing_options: v.optional(SubSigningOptionsSchema),
        signing_redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL you want signers redirected to after they successfully sign.'),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The subject in the email that will be sent to the signers.'),
          ),
        ),
        test_mode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The title you want to assign to the SignatureRequest.'),
          ),
        ),
      }),
    )
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesSignatureRequestId: t.procedure
    .input(
      v.object({
        signature_request_id: v.string(),
        file_type: v.optional(v.picklist(['pdf', 'zip']), 'pdf'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesAsDataUriSignatureRequestId: t.procedure
    .input(v.object({ signature_request_id: v.string() }))
    .output(FileResponseDataUriSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesAsFileUrlSignatureRequestId: t.procedure
    .input(
      v.object({
        signature_request_id: v.string(),
        force_download: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(FileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestSignatureRequestId: t.procedure
    .input(v.object({ signature_request_id: v.string() }))
    .output(SignatureRequestGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestList: t.procedure
    .input(
      v.object({
        account_id: v.optional(v.string()),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 20),
        query: v.optional(v.string()),
      }),
    )
    .output(SignatureRequestListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestReleaseHoldSignatureRequestId: t.procedure
    .input(v.object({ signature_request_id: v.string() }))
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestRemindSignatureRequestId: t.procedure
    .input(
      v.object({
        signature_request_id: v.string(),
        email_address: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the signer to send a reminder to.'),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
            ),
          ),
        ),
      }),
    )
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestRemoveSignatureRequestId: t.procedure
    .input(v.object({ signature_request_id: v.string() }))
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
      v.object({
        signature_request_id: v.string(),
        email_address: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
            ),
          ),
        ),
        signature_id: v.pipe(v.string(), v.description('The signature ID for the recipient.')),
        expires_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
            ),
          ),
        ),
      }),
    )
    .output(SignatureRequestGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
