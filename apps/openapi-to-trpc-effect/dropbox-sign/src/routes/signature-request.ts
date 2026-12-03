import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkSendJobSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestBulkSendWithTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(SignatureRequestBulkSendWithTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkSendJobSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestCancelSignatureRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ signature_request_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestCreateEmbedded: t.procedure
    .input(Schema.toStandardSchemaV1(SignatureRequestCreateEmbeddedRequestSchema))
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestCreateEmbeddedWithTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(SignatureRequestCreateEmbeddedWithTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          files: Schema.optionalKey(
            Schema.Array(Schema.instanceOf(File)).annotate({
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          signers: Schema.optionalKey(
            Schema.Array(SubSignatureRequestSignerSchema).annotate({
              description:
                'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
            }),
          ),
          grouped_signers: Schema.optionalKey(
            Schema.Array(SubSignatureRequestGroupedSignersSchema).annotate({
              description:
                'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
            }),
          ),
          allow_decline: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          }),
          allow_reassign: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
          }),
          attachments: Schema.optionalKey(
            Schema.Array(SubAttachmentSchema).annotate({
              description: 'A list describing the attachments',
            }),
          ),
          cc_email_addresses: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({ description: 'The email addresses that should be CCed.' }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
            }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(SubCustomFieldSchema).annotate({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
          ),
          field_options: Schema.optionalKey(SubFieldOptionsSchema),
          form_field_groups: Schema.optionalKey(
            Schema.Array(SubFormFieldGroupSchema).annotate({
              description:
                'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            }),
          ),
          form_field_rules: Schema.optionalKey(
            Schema.Array(SubFormFieldRuleSchema).annotate({
              description:
                'Conditional Logic rules for fields defined in `form_fields_per_document`.',
            }),
          ),
          form_fields_per_document: Schema.optionalKey(
            Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
          ),
          hide_text_tags: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          }),
          is_eid: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
          }),
          message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5000, {
                expected: 'a string of at most 5000 characters',
              }),
            ).annotate({
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signing_options: Schema.optionalKey(SubSigningOptionsSchema),
          signing_redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL you want signers redirected to after they successfully sign.',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          }),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
          ),
          use_text_tags: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          }),
          ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          }),
          expires_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditEmbeddedSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          files: Schema.optionalKey(
            Schema.Array(Schema.instanceOf(File)).annotate({
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          signers: Schema.optionalKey(
            Schema.Array(SubSignatureRequestSignerSchema).annotate({
              description:
                'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
            }),
          ),
          grouped_signers: Schema.optionalKey(
            Schema.Array(SubSignatureRequestGroupedSignersSchema).annotate({
              description:
                'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
            }),
          ),
          allow_decline: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          }),
          allow_reassign: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
          }),
          attachments: Schema.optionalKey(
            Schema.Array(SubAttachmentSchema).annotate({
              description: 'A list describing the attachments',
            }),
          ),
          cc_email_addresses: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({ description: 'The email addresses that should be CCed.' }),
          ),
          client_id: Schema.String.annotate({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
          custom_fields: Schema.optionalKey(
            Schema.Array(SubCustomFieldSchema).annotate({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
          ),
          field_options: Schema.optionalKey(SubFieldOptionsSchema),
          form_field_groups: Schema.optionalKey(
            Schema.Array(SubFormFieldGroupSchema).annotate({
              description:
                'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            }),
          ),
          form_field_rules: Schema.optionalKey(
            Schema.Array(SubFormFieldRuleSchema).annotate({
              description:
                'Conditional Logic rules for fields defined in `form_fields_per_document`.',
            }),
          ),
          form_fields_per_document: Schema.optionalKey(
            Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
          ),
          hide_text_tags: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          }),
          message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5000, {
                expected: 'a string of at most 5000 characters',
              }),
            ).annotate({
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signing_options: Schema.optionalKey(SubSigningOptionsSchema),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          }),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
          ),
          use_text_tags: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          }),
          ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          }),
          populate_auto_fill_fields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          }),
          expires_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditEmbeddedWithTemplateSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          template_ids: Schema.Array(Schema.String).annotate({
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
          allow_decline: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          }),
          ccs: Schema.optionalKey(
            Schema.Array(SubCCSchema).annotate({
              description:
                'Add CC email recipients. Required when a CC role exists for the Template.',
            }),
          ),
          client_id: Schema.String.annotate({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
          custom_fields: Schema.optionalKey(
            Schema.Array(SubCustomFieldSchema).annotate({
              description:
                'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
            }),
          ),
          files: Schema.optionalKey(
            Schema.Array(Schema.instanceOf(File)).annotate({
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5000, {
                expected: 'a string of at most 5000 characters',
              }),
            ).annotate({
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signers: Schema.Array(SubSignatureRequestTemplateSignerSchema).annotate({
            description: 'Add Signers to your Templated-based Signature Request.',
          }),
          signing_options: Schema.optionalKey(SubSigningOptionsSchema),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          }),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
          ),
          populate_auto_fill_fields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSignatureRequestEditWithTemplateSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          template_ids: Schema.Array(Schema.String).annotate({
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
          allow_decline: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          }),
          ccs: Schema.optionalKey(
            Schema.Array(SubCCSchema).annotate({
              description:
                'Add CC email recipients. Required when a CC role exists for the Template.',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
            }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(SubCustomFieldSchema).annotate({
              description:
                'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
            }),
          ),
          files: Schema.optionalKey(
            Schema.Array(Schema.instanceOf(File)).annotate({
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          is_eid: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
          }),
          message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5000, {
                expected: 'a string of at most 5000 characters',
              }),
            ).annotate({
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signers: Schema.Array(SubSignatureRequestTemplateSignerSchema).annotate({
            description: 'Add Signers to your Templated-based Signature Request.',
          }),
          signing_options: Schema.optionalKey(SubSigningOptionsSchema),
          signing_redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL you want signers redirected to after they successfully sign.',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          }),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          file_type: Schema.Literals(['pdf', 'zip']).pipe(
            Schema.withDecodingDefault(Effect.succeed('pdf')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesAsDataUriSignatureRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ signature_request_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileResponseDataUriSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestFilesAsFileUrlSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          force_download: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestSignatureRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ signature_request_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignatureRequestList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignatureRequestListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestReleaseHoldSignatureRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ signature_request_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestRemindSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          email_address: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address of the signer to send a reminder to.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestRemoveSignatureRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ signature_request_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestSend: t.procedure
    .input(Schema.toStandardSchemaV1(SignatureRequestSendRequestSchema))
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestSendWithTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(SignatureRequestSendWithTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatureRequestUpdateSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          email_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
            }),
          ),
          signature_id: Schema.String.annotate({
            description: 'The signature ID for the recipient.',
          }),
          expires_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignatureRequestGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
