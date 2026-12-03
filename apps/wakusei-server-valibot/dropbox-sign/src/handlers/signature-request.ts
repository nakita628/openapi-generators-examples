import { os } from '@orpc/server'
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

export const postSignatureRequestBulkCreateEmbeddedWithTemplate = os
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
  .output(BulkSendJobSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestBulkSendWithTemplate = os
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
  .output(BulkSendJobSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestCancelSignatureRequestId = os
  .route({
    method: 'POST',
    path: '/signature_request/cancel/{signature_request_id}',
    tags: ['Signature Request'],
    summary: 'Cancel Incomplete Signature Request',
    description:
      'Cancels an incomplete signature request. This action is **not reversible**.\n\nThe request will be canceled and signers will no longer be able to sign. If they try to access the signature request they will receive a HTTP 410 status code indicating that the resource has been deleted. Cancelation is asynchronous and a successful call to this endpoint will return an empty 200 OK response if the signature request is eligible to be canceled and has been successfully queued.\n\nThis 200 OK response does not indicate a successful cancelation of the signature request itself. The cancelation is confirmed via the `signature_request_canceled` event. It is recommended that a [callback handler](/api/reference/tag/Callbacks-and-Events) be implemented to listen for the `signature_request_canceled` event. This callback will be sent only when the cancelation has completed successfully. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the [API Dashboard](https://app.hellosign.com/apidashboard) and retry the cancelation if necessary.\n\nTo be eligible for cancelation, a signature request must have been sent successfully, must not yet have been signed by all signers, and you must either be the sender or own the API app under which it was sent. A partially signed signature request can be canceled.\n\n**NOTE:** To remove your access to a completed signature request, use the endpoint: `POST /signature_request/remove/[:signature_request_id]`.',
    successDescription: 'successful operation',
  })
  .input(v.object({ signature_request_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestCreateEmbedded = os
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
  .output(SignatureRequestGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestCreateEmbeddedWithTemplate = os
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
  .output(SignatureRequestGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSignatureRequestEditSignatureRequestId = os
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
      allow_decline: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          ),
        ),
      ),
      allow_reassign: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
          ),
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
      hide_text_tags: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          ),
        ),
      ),
      is_eid: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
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
      test_mode: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title you want to assign to the SignatureRequest.'),
        ),
      ),
      use_text_tags: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          ),
        ),
      ),
      ignore_text_tags_extraction_errors: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSignatureRequestEditEmbeddedSignatureRequestId = os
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
      allow_decline: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          ),
        ),
      ),
      allow_reassign: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
          ),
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
      hide_text_tags: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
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
      signing_options: v.optional(SubSigningOptionsSchema),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The subject in the email that will be sent to the signers.'),
        ),
      ),
      test_mode: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title you want to assign to the SignatureRequest.'),
        ),
      ),
      use_text_tags: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          ),
        ),
      ),
      ignore_text_tags_extraction_errors: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          ),
        ),
      ),
      populate_auto_fill_fields: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSignatureRequestEditEmbeddedWithTemplateSignatureRequestId = os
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
    v.object({
      signature_request_id: v.string(),
      template_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      ),
      allow_decline: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          ),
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
      test_mode: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title you want to assign to the SignatureRequest.'),
        ),
      ),
      populate_auto_fill_fields: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          ),
        ),
      ),
    }),
  )
  .output(SignatureRequestGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSignatureRequestEditWithTemplateSignatureRequestId = os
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
    v.object({
      signature_request_id: v.string(),
      template_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      ),
      allow_decline: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          ),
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
      is_eid: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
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
      test_mode: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignatureRequestFilesSignatureRequestId = os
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
    v.object({
      signature_request_id: v.string(),
      file_type: v.optional(v.optional(v.picklist(['pdf', 'zip']), 'pdf')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignatureRequestFilesAsDataUriSignatureRequestId = os
  .route({
    method: 'GET',
    path: '/signature_request/files_as_data_uri/{signature_request_id}',
    tags: ['Signature Request'],
    summary: 'Download Files as Data Uri',
    description:
      'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a JSON object with a `data_uri` representing the base64 encoded file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
    successDescription: 'successful operation',
  })
  .input(v.object({ signature_request_id: v.string() }))
  .output(FileResponseDataUriSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignatureRequestFilesAsFileUrlSignatureRequestId = os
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
    v.object({
      signature_request_id: v.string(),
      force_download: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(FileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignatureRequestSignatureRequestId = os
  .route({
    method: 'GET',
    path: '/signature_request/{signature_request_id}',
    tags: ['Signature Request'],
    summary: 'Get Signature Request',
    description:
      'Returns the status of the SignatureRequest specified by the `signature_request_id` parameter.',
    successDescription: 'successful operation',
  })
  .input(v.object({ signature_request_id: v.string() }))
  .output(SignatureRequestGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignatureRequestList = os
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
    v.object({
      account_id: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      query: v.optional(v.string()),
    }),
  )
  .output(SignatureRequestListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestReleaseHoldSignatureRequestId = os
  .route({
    method: 'POST',
    path: '/signature_request/release_hold/{signature_request_id}',
    tags: ['Signature Request'],
    summary: 'Release On-Hold Signature Request',
    description:
      'Releases a held SignatureRequest that was claimed and prepared from an [UnclaimedDraft](/api/reference/tag/Unclaimed-Draft). The owner of the Draft must indicate at Draft creation that the SignatureRequest created from the Draft should be held. Releasing the SignatureRequest will send requests to all signers.',
    successDescription: 'successful operation',
  })
  .input(v.object({ signature_request_id: v.string() }))
  .output(SignatureRequestGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestRemindSignatureRequestId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestRemoveSignatureRequestId = os
  .route({
    method: 'POST',
    path: '/signature_request/remove/{signature_request_id}',
    tags: ['Signature Request'],
    summary: 'Remove Signature Request Access',
    description:
      'Removes your access to a completed signature request. This action is **not reversible**.\n\nThe signature request must be fully executed by all parties (signed or declined to sign). Other parties will continue to maintain access to the completed signature request document(s).\n\nUnlike /signature_request/cancel, this endpoint is synchronous and your access will be immediately removed. Upon successful removal, this endpoint will return a 200 OK response.',
    successDescription: 'successful operation',
  })
  .input(v.object({ signature_request_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestSend = os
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
  .output(SignatureRequestGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestSendWithTemplate = os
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
  .output(SignatureRequestGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignatureRequestUpdateSignatureRequestId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
