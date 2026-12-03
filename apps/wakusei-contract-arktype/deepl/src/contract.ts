import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AdminUsageReportSchema,
  ApiKeyIdSchema,
  ApiKeyLabelSchema,
  ApiKeySchema,
  ApiKeyUsageCharactersSchema,
  ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  ApiKeyUsageSpeechToTextMillisecondsSchema,
  ConfiguredRulesSchema,
  ContextSchema,
  CreateGlossaryParametersSchema,
  CreateMultilingualGlossaryParametersSchema,
  CreateSpokenTermsParametersSchema,
  CreateTranslationMemoryExportSchema,
  CustomInstructionSchema,
  CustomTagUsageReportSchema,
  FormalitySchema,
  GlossaryDictionarySchema,
  GlossaryEntriesFormatSchema,
  GlossaryEntriesSchema,
  GlossaryIdSchema,
  GlossarySourceLanguageSchema,
  JobSourceFileRequestSchema,
  ModelTypeSchema,
  MonolingualGlossarySchema,
  MultilingualGlossaryEntriesInformationSchema,
  MultilingualGlossaryEntriesSchema,
  MultilingualGlossarySchema,
  MultilingualGlossaryTargetLanguageSchema,
  OutlineDetectionOptionSchema,
  PreserveFormattingOptionSchema,
  QualityEvaluationDoneSchema,
  QualityEvaluationFailedSchema,
  ShowBilledCharactersSchema,
  SourceLanguageSchema,
  SplitSentencesOptionSchema,
  SpokenTermsEntriesSchema,
  SpokenTermsIdSchema,
  SpokenTermsListInputSchema,
  SpokenTermsListSchema,
  SpokenTermsSchema,
  StyleProfileIdSchema,
  StyleProfileSchema,
  StyleRuleLanguageSchema,
  StyleRuleListSchema,
  StyleRuleNameSchema,
  TagHandlingOptionSchema,
  TagHandlingVersionOptionSchema,
  TargetLanguageSchema,
  TargetLanguageWriteSchema,
  TranslationMemoryIdSchema,
  TranslationMemoryJobSchema,
  TranslationMemorySchema,
  TranslationMemorySegmentSchema,
  TranslationMemoryThresholdSchema,
  UsageResponseSchema,
  VoiceFormalitySchema,
  VoiceMessageFormatSchema,
  VoiceSourceLanguageModeSchema,
  VoiceSourceLanguageSchema,
  VoiceSourceMediaContentTypeSchema,
  VoiceStreamingResponseSchema,
  VoiceTargetLanguagesSchema,
  VoiceTargetMediaContentTypeSchema,
  VoiceTargetMediaLanguagesSchema,
  VoiceTargetMediaVoiceSchema,
  VoiceTranslateCreateJobResponseSchema,
  VoiceTranslateJobParametersRequestSchema,
  VoiceTranslateJobStatusResponseSchema,
  VoiceTranslateJobTargetRequestSchema,
  WritingStyleSchema,
  WritingToneSchema,
} from './components'

export const contract = {
  getV2AdminAnalytics: oc
    .route({
      method: 'GET',
      path: '/v2/admin/analytics',
      tags: ['AdminApi'],
      summary: 'Get usage statistics as an admin',
      description:
        'Retrieve usage statistics for the organization within a specified date range.\nOptionally group the results by API key or by API key and day.',
      successDescription: 'The usage statistics for the specified date range.',
    })
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'group_by?': type("'key' | 'key_and_day'"),
      }),
    )
    .output(AdminUsageReportSchema),
  getV2AdminAnalyticsCustomTags: oc
    .route({
      method: 'GET',
      path: '/v2/admin/analytics/custom-tags',
      tags: ['AdminApi'],
      summary: 'Get custom tag usage statistics as an admin',
      description:
        'Retrieve usage statistics broken down by custom tags within a specified date range.\nOptionally aggregate results by day or over the entire period.\nResults are paginated; use the `page` parameter with the `next_page` value from\na previous response to retrieve subsequent pages.',
      successDescription: 'The custom tag usage statistics for the specified date range.',
    })
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'aggregate_by?': type("'period' | 'day'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomTagUsageReportSchema),
  getV2AdminDeveloperKeys: oc
    .route({
      method: 'GET',
      path: '/v2/admin/developer-keys',
      tags: ['AdminApi'],
      summary: 'Get all developer keys as an admin',
      description:
        'List every developer key in your organization, including labels, creation and\ndeactivation timestamps, and any configured usage limits. Requires an Admin API key.',
      successDescription:
        'The get function returns a JSON representation of all developer API keys in the organization.',
    })
    .output(type(ApiKeySchema).array()),
  postV2AdminDeveloperKeys: oc
    .route({
      method: 'POST',
      path: '/v2/admin/developer-keys',
      tags: ['AdminApi'],
      summary: 'Create a developer key as an admin',
      description:
        'Create a developer key in your organization with the given label and return its\nmetadata, including the `key_id`. Requires an Admin API key.',
      successDescription:
        'The create function returns a JSON representation of the created API key.',
    })
    .input(type({ 'label?': ApiKeyLabelSchema }))
    .output(ApiKeySchema),
  putV2AdminDeveloperKeysDeactivate: oc
    .route({
      method: 'PUT',
      path: '/v2/admin/developer-keys/deactivate',
      tags: ['AdminApi'],
      summary: 'Deactivate a developer key as an admin',
      description:
        'Deactivate a developer key so it can no longer authenticate API requests.\nDeactivation is permanent: create a new key to restore access. Requires an Admin API key.',
      successDescription:
        'The deactivate function returns a JSON representation of the deactivated API key.',
    })
    .input(type({ key_id: ApiKeyIdSchema }))
    .output(ApiKeySchema),
  putV2AdminDeveloperKeysLabel: oc
    .route({
      method: 'PUT',
      path: '/v2/admin/developer-keys/label',
      tags: ['AdminApi'],
      summary: 'Rename a developer key as an admin',
      description:
        "Change the label of a developer key. Labels are for your own bookkeeping and do not\naffect the key's permissions. Requires an Admin API key.",
      successDescription:
        'The set label function returns a JSON representation of the renamed API key.',
    })
    .input(type({ key_id: ApiKeyIdSchema, label: type('string').describe('API key label.') }))
    .output(ApiKeySchema),
  putV2AdminDeveloperKeysLimits: oc
    .route({
      method: 'PUT',
      path: '/v2/admin/developer-keys/limits',
      tags: ['AdminApi'],
      summary: 'Set developer key usage limits as an admin',
      description:
        'Set per-key usage limits for characters, speech-to-text milliseconds, and\nspeech-to-speech milliseconds. Requests made with the key fail with HTTP 456\nonce a limit is reached. Requires an Admin API key.',
      successDescription:
        'The set usage limits function returns a JSON representation of the modified API key.',
    })
    .input(
      type({
        key_id: ApiKeyIdSchema,
        'characters?': ApiKeyUsageCharactersSchema,
        'speech_to_text_milliseconds?': ApiKeyUsageSpeechToTextMillisecondsSchema,
        'speech_to_speech_milliseconds?': ApiKeyUsageSpeechToSpeechMillisecondsSchema,
      }),
    )
    .output(ApiKeySchema),
  postV2Translate: oc
    .route({
      method: 'POST',
      path: '/v2/translate',
      tags: ['TranslateText'],
      summary: 'Request Translation',
      description:
        'Translate one or more text strings into a target language. Send multiple strings in a\nsingle request, within the request size limit, and specify formatting, tag handling,\nand customization options such as glossaries, style rules, and translation memories.',
      successDescription:
        'The translate function returns a JSON representation of the translations in the order the text parameters have been specified.',
    })
    .input(
      type({
        text: type('string[]').describe(
          'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
        ),
        'source_lang?': SourceLanguageSchema,
        target_lang: TargetLanguageSchema,
        'context?': ContextSchema,
        'show_billed_characters?': ShowBilledCharactersSchema,
        'split_sentences?': SplitSentencesOptionSchema,
        'preserve_formatting?': PreserveFormattingOptionSchema,
        'formality?': FormalitySchema,
        'model_type?': ModelTypeSchema,
        'glossary_id?': type('string').describe(
          'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
        ),
        'glossary_ids?': type('string[]')
          .and(type('unknown[] <= 5'))
          .describe(
            "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
          ),
        'style_id?': type('string').describe(
          'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
        ),
        'translation_memory_id?': TranslationMemoryIdSchema,
        'translation_memory_threshold?': TranslationMemoryThresholdSchema,
        'custom_instructions?': type('string[]').describe(
          'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
        ),
        'style_profile_id?': type('string.uuid').describe(
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
        ),
        'tag_handling?': TagHandlingOptionSchema,
        'tag_handling_version?': TagHandlingVersionOptionSchema,
        'outline_detection?': OutlineDetectionOptionSchema,
        'enable_beta_languages?': type('boolean').describe(
          'This parameter is maintained for backward compatibility and has no effect.',
        ),
        'non_splitting_tags?': type('string[]').describe(
          'Comma-separated list of XML tags which never split sentences.',
        ),
        'splitting_tags?': type('string[]').describe(
          'Comma-separated list of XML tags which always cause splits.',
        ),
        'ignore_tags?': type('string[]').describe(
          'Comma-separated list of XML tags that indicate text not to be translated.',
        ),
      }),
    )
    .output(
      type({
        'translations?': type(
          type(
            type({
              'detected_source_language?': type('string').describe(
                'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
              ),
              'text?': type('string').describe('The translated text.'),
              'billed_characters?': type('number.integer').describe(
                'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
              ),
              'model_type_used?': type('string').describe(
                'Indicates the translation model used. Only present if model_type parameter is included in the request.',
              ),
              'tag_handling_version?': type("'v2' | 'v1'").describe(
                "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
  postV2Document: oc
    .route({
      method: 'POST',
      path: '/v2/document',
      tags: ['TranslateDocuments'],
      summary: 'Upload and Translate a Document',
      description:
        'Upload a document for translation and receive a `document_id` and `document_key`. Use\nthem to poll the document status and download the translated file. Translation is\nasynchronous: the upload response confirms the request, not a finished translation.',
      successDescription:
        'The document function returns a JSON object containing the ID and encryption key assigned to the uploaded document. Once received by the server, uploaded documents are immediately encrypted using a uniquely generated encryption key. This key is not persistently stored on the server. Therefore, it must be stored by the client and sent back to the server with every subsequent request that refers to this particular document.',
    })
    .output(
      type({
        'document_id?': type('string').describe(
          'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
        ),
        'document_key?': type('string').describe(
          'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
        ),
        'quality_evaluation_job_id?': type('string').describe(
          '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
        ),
      }),
    ),
  postV2DocumentDocumentId: oc
    .route({
      method: 'POST',
      path: '/v2/document/{document_id}',
      tags: ['TranslateDocuments'],
      summary: 'Check Document Status',
      description:
        'Retrieve the translation status of an uploaded document. Poll this endpoint until the\nstatus is `done`, then download the result. The response includes an estimated\nremaining time while the document is still translating.',
      successDescription:
        'The document status request returns a JSON object containing the document ID that was used in the request as well as string indicating the current status of the translation process. While the translation is running, the estimated number of seconds remaining until the process is done is also included in the response.',
    })
    .input(
      type({
        document_id: type('string'),
        document_key: type('string').describe(
          'The document encryption key that was sent to the client when the document was uploaded to the API.',
        ),
      }),
    )
    .output(
      type({
        document_id: type('string').describe(
          'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
        ),
        status: type("'queued' | 'translating' | 'done' | 'error'").describe(
          'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
        ),
        'seconds_remaining?': type('number.integer').describe(
          'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
        ),
        'billed_characters?': type('number.integer').describe(
          'The number of characters billed to your account. The characters will only be billed after a successful download request.',
        ),
        'error_message?': type('string').describe(
          'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
        ),
      }),
    ),
  postV2DocumentDocumentIdResult: oc
    .route({
      method: 'POST',
      path: '/v2/document/{document_id}/result',
      tags: ['TranslateDocuments'],
      summary: 'Download Translated Document',
      description:
        'Download a translated document. The document must have a status of `done`. Each\ndocument can be downloaded only once: after a successful download DeepL deletes the\nfile and invalidates the `document_id`.',
      successDescription:
        'The document is provided as a download. There is no other data included in the response besides the document data. The content type used in the response corresponds to the document type.',
    })
    .input(
      type({
        document_id: type('string'),
        document_key: type('string').describe(
          'The document encryption key that was sent to the client when the document was uploaded to the API.',
        ),
      }),
    ),
  getV2GlossaryLanguagePairs: oc
    .route({
      method: 'GET',
      path: '/v2/glossary-language-pairs',
      tags: ['ManageGlossaries'],
      summary: 'List Language Pairs Supported by Glossaries',
      description:
        '**Deprecated.** Use `GET /v3/languages?resource=glossary` instead, which returns per-language\navailability including source and target roles.\n\nRetrieve the list of language pairs supported by the glossary feature.',
      deprecated: true,
      successDescription:
        'A JSON object containing the language pairs in its `supported_languages` property.',
    })
    .output(
      type({
        'supported_languages?': type(
          type({
            source_lang: type('string').describe(
              'The language in which the source texts in the glossary are specified.',
            ),
            target_lang: type('string').describe(
              'The language in which the target texts in the glossary are specified.',
            ),
          }),
        )
          .array()
          .describe('The list of supported languages'),
      }),
    ),
  getV3Glossaries: oc
    .route({
      method: 'GET',
      path: '/v3/glossaries',
      tags: ['ManageMultilingualGlossaries'],
      summary: 'List all Glossaries',
      description: 'List all glossaries and their meta-information, but not the glossary entries.',
      successDescription: 'JSON object containing a the glossaries.',
    })
    .output(type({ 'glossaries?': type(MultilingualGlossarySchema).array() })),
  postV3Glossaries: oc
    .route({
      method: 'POST',
      path: '/v3/glossaries',
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Create a Glossary',
      description:
        'Create a glossary containing one or more dictionaries, each holding entries for a\nsingle source and target language pair. Use the returned `glossary_id` with the\ntranslation endpoints to apply your own preferred translations.',
      successStatus: 201,
      successDescription:
        'The function for creating a glossary returns a JSON object containing the ID of the newly created glossary and a boolean flag that indicates if the created glossary can already be used in translate requests.',
    })
    .input(CreateMultilingualGlossaryParametersSchema)
    .output(MultilingualGlossarySchema),
  getV3GlossariesGlossaryId: oc
    .route({
      method: 'GET',
      path: '/v3/glossaries/{glossary_id}',
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Retrieve Glossary Details',
      description:
        'Retrieve meta information for a single glossary, omitting the glossary entries.',
      successDescription: 'JSON object containing the glossary meta-information.',
    })
    .input(type({ glossary_id: type('string') }))
    .output(MultilingualGlossarySchema),
  deleteV3GlossariesGlossaryId: oc
    .route({
      method: 'DELETE',
      path: '/v3/glossaries/{glossary_id}',
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Delete a Glossary',
      description: 'Deletes the specified glossary.',
      successStatus: 204,
      successDescription: 'Returns no content upon success.',
    })
    .input(type({ glossary_id: type('string') })),
  patchV3GlossariesGlossaryId: oc
    .route({
      method: 'PATCH',
      path: '/v3/glossaries/{glossary_id}',
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Edit glossary details',
      description:
        'Edit glossary details, such as name or a dictionary for a source and target language.',
      successDescription: 'JSON object containing the glossary meta-information.',
    })
    .input(
      type({
        glossary_id: type('string'),
        'name?': GlossaryIdSchema,
        'dictionaries?': type(GlossaryDictionarySchema)
          .array()
          .describe(
            'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
          ),
      }),
    )
    .output(MultilingualGlossarySchema),
  getV3GlossariesGlossaryIdEntries: oc
    .route({
      method: 'GET',
      path: '/v3/glossaries/{glossary_id}/entries',
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Retrieve Glossary Entries',
      description: 'List the entries of a single glossary in tsv format.',
      successDescription: 'The entries in tsv, wrapped in a JSON object.',
    })
    .input(
      type({
        glossary_id: type('string'),
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    )
    .output(
      type({
        'dictionaries?': type(MultilingualGlossaryEntriesSchema)
          .array()
          .describe(
            'The dictionaries of the glossary, each with its entries in the requested format.',
          ),
      }),
    ),
  putV3GlossariesGlossaryIdDictionaries: oc
    .route({
      method: 'PUT',
      path: '/v3/glossaries/{glossary_id}/dictionaries',
      tags: ['ManageMultilingualGlossaries'],
      summary: 'Replaces or creates a dictionary in the glossary with the specified entries.',
      description:
        'Replace all entries in the dictionary for a source and target language pair, or create\nthe dictionary if it does not exist yet. Entries not included in the request are removed.',
      successDescription: 'JSON object containing the dictionary meta-information.',
    })
    .input(
      type({
        glossary_id: type('string'),
        'source_lang?': GlossarySourceLanguageSchema,
        'target_lang?': MultilingualGlossaryTargetLanguageSchema,
        'entries?': GlossaryEntriesSchema,
        'entries_format?': GlossaryEntriesFormatSchema,
      }),
    )
    .output(MultilingualGlossaryEntriesInformationSchema),
  deleteV3GlossariesGlossaryIdDictionaries: oc
    .route({
      method: 'DELETE',
      path: '/v3/glossaries/{glossary_id}/dictionaries',
      tags: ['ManageMultilingualGlossaries'],
      summary:
        'Deletes the dictionary associated with the given language pair with the given glossary ID.',
      description:
        'Delete the dictionary for a single source and target language pair from a glossary,\nleaving the glossary and its other dictionaries in place.',
      successStatus: 204,
      successDescription: 'Returns no content upon success.',
    })
    .input(
      type({
        glossary_id: type('string'),
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    ),
  getV2Glossaries: oc
    .route({
      method: 'GET',
      path: '/v2/glossaries',
      tags: ['ManageGlossaries'],
      summary: 'List all Glossaries',
      description: 'List all glossaries and their meta-information, but not the glossary entries.',
      successDescription: 'JSON object containing a the glossaries.',
    })
    .output(type({ 'glossaries?': type(MonolingualGlossarySchema).array() })),
  postV2Glossaries: oc
    .route({
      method: 'POST',
      path: '/v2/glossaries',
      tags: ['ManageGlossaries'],
      summary: 'Create a Glossary',
      description:
        '**For new integrations we recommend `POST /v3/glossaries`**, which supports multiple\nlanguage pairs in a single glossary.\n\nCreate a glossary for one source and target language pair and return its `glossary_id`.',
      successStatus: 201,
      successDescription:
        'The function for creating a glossary returns a JSON object containing the ID of the newly created glossary and a boolean flag that indicates if the created glossary can already be used in translate requests.',
    })
    .input(CreateGlossaryParametersSchema)
    .output(MonolingualGlossarySchema),
  getV2GlossariesGlossaryId: oc
    .route({
      method: 'GET',
      path: '/v2/glossaries/{glossary_id}',
      tags: ['ManageGlossaries'],
      summary: 'Retrieve Glossary Details',
      description:
        'Retrieve meta information for a single glossary, omitting the glossary entries.',
      successDescription: 'JSON object containing the glossary meta-information.',
    })
    .input(type({ glossary_id: type('string') }))
    .output(MonolingualGlossarySchema),
  deleteV2GlossariesGlossaryId: oc
    .route({
      method: 'DELETE',
      path: '/v2/glossaries/{glossary_id}',
      tags: ['ManageGlossaries'],
      summary: 'Delete a Glossary',
      description: 'Deletes the specified glossary.',
      successStatus: 204,
      successDescription: 'Returns no content upon success.',
    })
    .input(type({ glossary_id: type('string') })),
  getV2GlossariesGlossaryIdEntries: oc
    .route({
      method: 'GET',
      path: '/v2/glossaries/{glossary_id}/entries',
      tags: ['ManageGlossaries'],
      summary: 'Retrieve Glossary Entries',
      description:
        'List the entries of a single glossary in the format specified by the `Accept` header.',
      successDescription: 'The entries in the requested format.',
    })
    .input(type({ glossary_id: type('string') })),
  postV2WriteRephrase: oc
    .route({
      method: 'POST',
      path: '/v2/write/rephrase',
      tags: ['RephraseText'],
      summary: 'Improve text',
      description:
        'Rewrite one or more texts to improve fluency and readability, optionally targeting a\nspecific writing style or tone. Use the `correct` endpoint instead when you want a\nminimal spelling and grammar pass rather than broader rewriting.',
      successDescription: 'Successful text improvement.',
    })
    .input(
      type({
        text: type('string[]').describe(
          'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
        ),
        'target_lang?': TargetLanguageWriteSchema,
        'writing_style?': WritingStyleSchema,
        'tone?': WritingToneSchema,
      }),
    )
    .output(
      type({
        'improvements?': type(
          type(
            type({
              'detected_source_language?': type('string').describe(
                'The language detected in the source text.',
              ),
              'target_language?': type('string').describe(
                'The target language specified by the request.',
              ),
              'text?': type('string').describe('The improved text.'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
  postV2WriteCorrect: oc
    .route({
      method: 'POST',
      path: '/v2/write/correct',
      tags: ['CorrectText'],
      summary: 'Correct text',
      description:
        'Fix spelling and grammar errors in one or more texts. Unlike `/v2/write/rephrase`, this endpoint applies\na minimal-change correction pass and does not rewrite the text for style or tone.',
      successDescription: 'Successful text correction.',
    })
    .input(
      type({
        text: type('string[]').describe(
          'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
        ),
        'target_lang?': TargetLanguageWriteSchema,
      }),
    )
    .output(
      type({
        'improvements?': type(
          type(
            type({
              'detected_source_language?': type('string').describe(
                'The language detected in the source text.',
              ),
              'target_language?': type('string').describe(
                'The target language specified by the request.',
              ),
              'text?': type('string').describe('The corrected text.'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
  getV2Usage: oc
    .route({
      method: 'GET',
      path: '/v2/usage',
      tags: ['MetaInformation'],
      summary: 'Check Usage and Limits',
      description:
        'Retrieve character and minute usage for the current billing period together with the\ncorresponding account limits. Poll this endpoint to track consumption and detect when\nan account is approaching its quota.',
      successDescription: "The account's usage and limits.",
    })
    .output(UsageResponseSchema),
  getV2Languages: oc
    .route({
      method: 'GET',
      path: '/v2/languages',
      tags: ['MetaInformation'],
      summary: 'Retrieve Supported Languages',
      description:
        '**Deprecated.** Use `GET /v3/languages?resource=translate_text` (or the appropriate resource)\ninstead. See the [migration guide](https://developers.deepl.com/docs/languages/migrating-from-v2-languages)\nfor details.',
      deprecated: true,
      successDescription: 'JSON array where each item represents a supported language.',
    })
    .input(type({ 'type?': type("'source' | 'target'") }))
    .output(
      type(
        type({
          language: type('string').describe('The language code of the given language.'),
          name: type('string').describe('Name of the language in English.'),
          'supports_formality?': type('boolean').describe(
            'Denotes formality support in case of a target language listing.',
          ),
        }),
      ).array(),
    ),
  getV3SpokenTerms: oc
    .route({
      method: 'GET',
      path: '/v3/spoken-terms',
      tags: ['ManageSpokenTerms'],
      summary: 'List all Spoken Terms collections',
      description:
        'List all Spoken Terms collections and their metadata, but not the actual terms.',
      successDescription: 'JSON object containing all Spoken Terms collections.',
    })
    .output(type({ 'spoken_terms?': type(SpokenTermsSchema).array() })),
  postV3SpokenTerms: oc
    .route({
      method: 'POST',
      path: '/v3/spoken-terms',
      tags: ['ManageSpokenTerms'],
      summary: 'Create Spoken Terms collection',
      description:
        'Create a new Spoken Terms collection with one or more term lists. Each term list contains terms for a single language. The number of collections per account is limited by your plan.',
      successStatus: 201,
      successDescription: 'Successfully created Spoken Terms collection.',
    })
    .input(CreateSpokenTermsParametersSchema)
    .output(SpokenTermsSchema),
  getV3SpokenTermsSpokenTermsId: oc
    .route({
      method: 'GET',
      path: '/v3/spoken-terms/{spoken_terms_id}',
      tags: ['ManageSpokenTerms'],
      summary: 'Retrieve Spoken Terms collection details',
      description:
        'Retrieve metadata for a Spoken Terms collection, including term list information but not the actual terms.',
      successDescription: 'JSON object containing the Spoken Terms metadata.',
    })
    .input(type({ spoken_terms_id: type('string') }))
    .output(SpokenTermsSchema),
  deleteV3SpokenTermsSpokenTermsId: oc
    .route({
      method: 'DELETE',
      path: '/v3/spoken-terms/{spoken_terms_id}',
      tags: ['ManageSpokenTerms'],
      summary: 'Delete Spoken Terms collection',
      description: 'Delete the entire Spoken Terms collection.',
      successStatus: 204,
      successDescription: 'Successfully deleted Spoken Terms collection.',
    })
    .input(type({ spoken_terms_id: type('string') })),
  patchV3SpokenTermsSpokenTermsId: oc
    .route({
      method: 'PATCH',
      path: '/v3/spoken-terms/{spoken_terms_id}',
      tags: ['ManageSpokenTerms'],
      summary: 'Edit Spoken Terms collection details',
      description:
        'Update the name of a Spoken Terms collection or merge new entries into an existing term list.',
      successDescription: 'Successfully updated Spoken Terms collection.',
    })
    .input(
      type({
        spoken_terms_id: type('string'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('New name for the Spoken Terms collection.'),
        'term_lists?': type(SpokenTermsListInputSchema)
          .array()
          .describe('Term lists to merge with existing lists.'),
      }),
    )
    .output(SpokenTermsSchema),
  getV3SpokenTermsSpokenTermsIdEntries: oc
    .route({
      method: 'GET',
      path: '/v3/spoken-terms/{spoken_terms_id}/entries',
      tags: ['ManageSpokenTerms'],
      summary: 'Retrieve Spoken Terms entries',
      description:
        'Retrieve the actual terms for a specific language from a Spoken Terms collection.',
      successDescription: 'JSON object containing the term list entries.',
    })
    .input(type({ spoken_terms_id: type('string'), lang: type('string') }))
    .output(SpokenTermsEntriesSchema),
  putV3SpokenTermsSpokenTermsIdTermLists: oc
    .route({
      method: 'PUT',
      path: '/v3/spoken-terms/{spoken_terms_id}/term-lists',
      tags: ['ManageSpokenTerms'],
      summary: 'Replace or create a term list',
      description:
        "Replace an existing term list for a language, or create a new one if it doesn't exist.",
      successDescription: 'Successfully replaced or created term list.',
    })
    .input(
      type({
        spoken_terms_id: type('string'),
        lang: type('string').describe('Language code (ISO 639-1) for this term list.'),
        entries: type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
          ),
      }),
    )
    .output(SpokenTermsListSchema),
  deleteV3SpokenTermsSpokenTermsIdTermLists: oc
    .route({
      method: 'DELETE',
      path: '/v3/spoken-terms/{spoken_terms_id}/term-lists',
      tags: ['ManageSpokenTerms'],
      summary: 'Delete a term list',
      description: 'Delete a term list for a specific language from the Spoken Terms collection.',
      successStatus: 204,
      successDescription: 'Successfully deleted term list.',
    })
    .input(type({ spoken_terms_id: type('string'), lang: type('string') })),
  getV3LanguagesResources: oc
    .route({
      method: 'GET',
      path: '/v3/languages/resources',
      tags: ['MetaInformation'],
      summary: 'Retrieve Language Resources',
      description:
        "Returns all DeepL API resources and the features they support.\n\nFor each feature, the response indicates which languages must support it for the feature to be\navailable — source only (`needs_source_support`), target only (`needs_target_support`), or both.\nThis allows clients to determine feature availability for a language pair by checking the\nappropriate language's `features` object returned by `GET /v3/languages`.",
      successDescription: 'JSON array where each item represents a DeepL API product.',
    })
    .output(
      type(
        type({
          name: type(
            "'translate_text' | 'translate_document' | 'glossary' | 'voice' | 'write' | 'style_rules' | 'translation_memory'",
          ).describe('The resource identifier.'),
          features: type(
            type({
              name: type(
                "'formality' | 'style_rules' | 'tag_handling' | 'glossary' | 'writing_style' | 'tone' | 'auto_detection' | 'transcription' | 'translated_speech' | 'spoken_terms' | 'translation_memory'",
              ).describe(
                'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
              ),
              'needs_source_support?': type('boolean').describe(
                'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
              ),
              'needs_target_support?': type('boolean').describe(
                'If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent.',
              ),
            }),
          )
            .array()
            .describe(
              'Features supported by this resource. Each feature indicates which languages\nmust support it for the feature to be available — source, target, or both.',
            ),
        }),
      ).array(),
    ),
  getV3Languages: oc
    .route({
      method: 'GET',
      path: '/v3/languages',
      tags: ['MetaInformation'],
      summary: 'Retrieve Languages',
      description:
        'Returns languages supported by the specified DeepL API resource. Each language indicates whether it can\nbe used as a source language, a target language, or both, along with the features it supports for that\nresource.',
      successDescription: 'JSON array where each item represents a supported language.',
    })
    .input(
      type({
        resource: type(
          "'translate_text' | 'translate_document' | 'glossary' | 'voice' | 'write' | 'style_rules' | 'translation_memory'",
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'beta' | 'external'").array(),
        ),
      }),
    )
    .output(
      type(
        type({
          lang: type('string').describe('The language code (BCP 47).'),
          name: type('string').describe('Name of the language in English.'),
          usable_as_source: type('boolean').describe(
            'Whether this language can be used as a source language with the specified resource.',
          ),
          usable_as_target: type('boolean').describe(
            'Whether this language can be used as a target language with the specified resource.',
          ),
          status: type("'stable' | 'beta' | 'early_access'").describe(
            'Availability status of this language.',
          ),
          features: type({
            '[string]': type({
              status: type("'stable' | 'beta' | 'early_access'").describe(
                'Availability status of this feature for this language.',
              ),
            }),
          }).describe(
            'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
          ),
        }),
      ).array(),
    ),
  getV3TranslationMemories: oc
    .route({
      method: 'GET',
      path: '/v3/translation_memories',
      tags: ['TranslationMemories'],
      summary: 'List translation memories',
      description:
        'Retrieve a list of translation memories associated with the authenticated account.',
      successDescription: 'Returns a list of translation memories.',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(
      type({
        'translation_memories?': type(TranslationMemorySchema).array(),
        'total_count?': type('number.integer').describe(
          'The total number of translation memories available.',
        ),
      }),
    ),
  postV3TranslationMemoriesImport: oc
    .route({
      method: 'POST',
      path: '/v3/translation_memories/import',
      tags: ['TranslationMemories'],
      summary: 'Import a translation memory',
      description:
        "Create a translation memory by importing a TMX file.\n\nThis endpoint does not accept the file itself. It returns a short-lived `upload_url`, and you\nupload the TMX file to that URL with a separate `PUT` request. Processing starts automatically\nonce the upload completes, so there is no third call to confirm it.\n\n1. `POST /v3/translation_memories/import` with the file's name and size. The response returns a\n   `job_id`, an `upload_url`, and the `expires_at` time after which the URL stops working.\n2. `PUT` the TMX file to `upload_url`. Do not send your `Authorization` header on this request,\n   because the URL is already signed.\n3. Poll [Retrieve an import or export job](/api-reference/translation-memory/retrieve-a-translation-memory-job)\n   until the status is `completed`. The new `translation_memory_id` is on the job result.\n\nRequires an API key with the `translation_memories:write` scope.",
      successStatus: 202,
      successDescription:
        'The import job was created. Upload the file to `upload_url` before `expires_at`.',
    })
    .input(
      type({
        source_file: type({
          file_name: type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe(
              'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
            ),
          'content_type?': type('string')
            .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
            .describe(
              'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
            ),
          content_length: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
            ),
        }),
        'parameters?': type({
          'display_name?': type('string').describe(
            'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
          ),
        }),
      }),
    )
    .output(
      type({
        job_id: type('string.uuid').describe(
          "The identifier of the import job. Use it to poll the job's status.",
        ),
        upload_url: type('string.url').describe(
          'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
        ),
        expires_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
        ),
      }),
    ),
  getV3TranslationMemoriesJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v3/translation_memories/jobs/{job_id}',
      tags: ['TranslationMemories'],
      summary: 'Retrieve an import or export job',
      description:
        'Retrieve the status of a translation memory import or export job.\n\nPoll this endpoint after creating a job. The `operation` field tells you which kind of job it is,\nand the single entry in `results` carries the status and, once the job finishes, its output: the\nnew `translation_memory_id` for an import, or a `download_url` for an export.\n\nRequires an API key with the `translation_memories:read` scope.',
      successDescription: 'Returns the current state of the job.',
    })
    .input(type({ job_id: type('string.uuid') }))
    .output(TranslationMemoryJobSchema),
  getV3TranslationMemoriesTranslationMemoryId: oc
    .route({
      method: 'GET',
      path: '/v3/translation_memories/{translation_memory_id}',
      tags: ['TranslationMemories'],
      summary: 'Retrieve a translation memory',
      description:
        'Retrieve a single translation memory by its ID, including its languages and segment count.\n\nTo read the stored segments themselves, use\n[List translation memory segments](/api-reference/translation-memory/list-translation-memory-segments).\n\nRequires an API key with the `translation_memories:read` scope.',
      successDescription: 'Returns the translation memory.',
    })
    .input(type({ translation_memory_id: TranslationMemoryIdSchema }))
    .output(TranslationMemorySchema),
  deleteV3TranslationMemoriesTranslationMemoryId: oc
    .route({
      method: 'DELETE',
      path: '/v3/translation_memories/{translation_memory_id}',
      tags: ['TranslationMemories'],
      summary: 'Delete a translation memory',
      description:
        'Delete a translation memory and all of its segments.\n\nDeletion is permanent and cannot be undone. Export the translation memory first if you need a\ncopy of its contents. Translation requests that pass the deleted `translation_memory_id` fail\nafter this call, so update your integration before deleting.\n\nRequires an API key with the `translation_memories:write` scope.',
      successStatus: 204,
      successDescription: 'The translation memory was deleted. The response has no body.',
    })
    .input(type({ translation_memory_id: TranslationMemoryIdSchema })),
  getV3TranslationMemoriesTranslationMemoryIdSegments: oc
    .route({
      method: 'GET',
      path: '/v3/translation_memories/{translation_memory_id}/segments',
      tags: ['TranslationMemories'],
      summary: 'List translation memory segments',
      description:
        'List the segments stored in a translation memory, one page at a time. Each entry is a source\nsegment with its translations in every target language.\n\nThis endpoint uses cursor-based pagination rather than the numbered pages used by\n[List translation memories](/api-reference/translation-memory/list-translation-memories). Omit\n`page_cursor` on your first call, then pass the `next_page_cursor` from each response to get the\nfollowing page. When a response has no `next_page_cursor`, you have reached the last page.\n\nRequires an API key with the `translation_memories:read` scope.',
      successDescription: 'Returns a page of segments.',
    })
    .input(
      type({
        translation_memory_id: TranslationMemoryIdSchema,
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': type('string'),
        'filter_text?': type('string').narrow(
          (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
        ),
        'filter_case_sensitive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        segments: type(TranslationMemorySegmentSchema)
          .array()
          .describe('The segments on this page.'),
        segment_count: type('number.integer').describe(
          'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
        ),
        'next_page_cursor?': type('string').describe(
          'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
        ),
      }),
    ),
  postV3TranslationMemoriesTranslationMemoryIdExport: oc
    .route({
      method: 'POST',
      path: '/v3/translation_memories/{translation_memory_id}/export',
      tags: ['TranslationMemories'],
      summary: 'Export a translation memory',
      description:
        'Export a translation memory as a TMX file.\n\nThe export runs as a background job. Poll\n[Retrieve an import or export job](/api-reference/translation-memory/retrieve-a-translation-memory-job)\nuntil the status is `completed`, then download the file from the `download_url` on the job result.\nThat URL is short-lived, so download the file rather than storing the link.\n\nIf a recent export of the same translation memory is still available, DeepL reuses it and returns\n`200 OK` with that job instead of starting a new one. Handle both `200` and `202` as success. If a\ndifferent export of the same translation memory is still running, the request returns\n`409 Conflict`.\n\nRequires an API key with the `translation_memories:read` scope.',
      successDescription:
        'An existing export was reused. Poll the returned `job_id` for the download URL.',
    })
    .input(type({ translation_memory_id: TranslationMemoryIdSchema }))
    .output(CreateTranslationMemoryExportSchema),
  getV3StyleProfiles: oc
    .route({
      method: 'GET',
      path: '/v3/style_profiles',
      tags: ['ManageStyleProfiles'],
      summary: 'List style profiles',
      description:
        'Retrieve a list of style profiles available to the authenticated account, newest first.\n\nThe list includes style profiles that have been shared with the account.\n\nRequires an API key with the `style_profiles:read` scope.',
      successDescription: 'Returns a list of style profiles.',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'style_profiles?': type(StyleProfileSchema).array(),
        'total_count?': type('number.integer').describe(
          'The total number of style profiles available to the account.',
        ),
      }),
    ),
  postV3StyleProfiles: oc
    .route({
      method: 'POST',
      path: '/v3/style_profiles',
      tags: ['ManageStyleProfiles'],
      summary: 'Create a style profile',
      description:
        'Create a style profile. Only `name` is required.\n\nIf any of the component IDs cannot be used, the request fails and no style profile is created.\n\nRequires an API key with the `style_profiles:write` scope.',
      successStatus: 201,
      successDescription: 'Returns the created style profile.',
    })
    .input(
      type({
        name: type('string').describe(
          'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
        ),
        'description?': type('string').describe(
          'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
        ),
        'industry?': type('string').describe(
          'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
        ),
        'glossary_ids?': type('string.uuid[]').describe(
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
        ),
        'style_rule_ids?': type('string.uuid[]').describe(
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
        ),
        'translation_memory_ids?': type('string.uuid[]').describe(
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
        ),
        'glossary_priority_order_enabled?': type('boolean').describe(
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
        ),
      }),
    )
    .output(StyleProfileSchema),
  getV3StyleProfilesStyleProfileId: oc
    .route({
      method: 'GET',
      path: '/v3/style_profiles/{style_profile_id}',
      tags: ['ManageStyleProfiles'],
      summary: 'Retrieve a style profile',
      description:
        'Retrieve a single style profile by its ID, including the components it links and its timestamps.\n\nRequires an API key with the `style_profiles:read` scope.',
      successDescription: 'Returns the style profile.',
    })
    .input(type({ style_profile_id: StyleProfileIdSchema }))
    .output(StyleProfileSchema),
  deleteV3StyleProfilesStyleProfileId: oc
    .route({
      method: 'DELETE',
      path: '/v3/style_profiles/{style_profile_id}',
      tags: ['ManageStyleProfiles'],
      summary: 'Delete a style profile',
      description:
        'Delete a style profile. Only the account that owns a style profile can delete it. A style profile\nthat was shared with your account returns `404 Not Found`.\n\nThe glossaries, style rule lists and translation memories the style profile links are not deleted.\nTranslation requests that pass the deleted `style_profile_id` fail after this call, so update your\nintegration before deleting.\n\nRequires an API key with the `style_profiles:write` scope.',
      successStatus: 204,
      successDescription: 'The style profile was deleted. The response has no body.',
    })
    .input(type({ style_profile_id: StyleProfileIdSchema })),
  patchV3StyleProfilesStyleProfileId: oc
    .route({
      method: 'PATCH',
      path: '/v3/style_profiles/{style_profile_id}',
      tags: ['ManageStyleProfiles'],
      summary: 'Update a style profile',
      description:
        'Update a style profile you own or that was shared with you for editing. Fields you leave out of the\nrequest body are not changed.\n\nA component list you send replaces the linked list in full. To add a glossary to a style profile\nthat already links two, send all three IDs. To unlink all components in a list, send an empty\nlist.\n\nRequires an API key with the `style_profiles:write` scope.',
      successDescription: 'Returns the updated style profile.',
    })
    .input(
      type({
        style_profile_id: StyleProfileIdSchema,
        'name?': type('string').describe(
          'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
        ),
        'description?': type('string').describe(
          'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
        ),
        'industry?': type('string').describe(
          'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
        ),
        'glossary_ids?': type('string.uuid[]').describe(
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
        ),
        'style_rule_ids?': type('string.uuid[]').describe(
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
        ),
        'translation_memory_ids?': type('string.uuid[]').describe(
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
        ),
        'glossary_priority_order_enabled?': type('boolean').describe(
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
        ),
      }),
    )
    .output(StyleProfileSchema),
  getV3StyleRules: oc
    .route({
      method: 'GET',
      path: '/v3/style_rules',
      summary: 'Retrieve style rule lists',
      description:
        "List the style rule lists in your account. Results are paginated. Set `detailed` to\ninclude each list's configured rules and custom instructions.",
      successDescription: 'JSON object containing the style rule lists.',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 25'),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'style_rules?': type(StyleRuleListSchema).array() })),
  postV3StyleRules: oc
    .route({
      method: 'POST',
      path: '/v3/style_rules',
      summary: 'Create a style rule list',
      description:
        'Create a style rule list for a single language, optionally with its configured rules\nand custom instructions. The `language` can be a root code such as `de` or a variant\ncode such as `de-CH`. Use the returned `style_id` with the translation endpoints\nto apply the list.',
      successStatus: 201,
      successDescription: 'Style rule list created successfully',
    })
    .input(
      type({
        name: StyleRuleNameSchema,
        language: StyleRuleLanguageSchema,
        'configured_rules?': ConfiguredRulesSchema,
        'custom_instructions?': type(
          type(
            type({
              label: type('string').describe('Label for the custom instruction'),
              prompt: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
                )
                .describe('Instruction text'),
              'source_language?': type('string').describe('Optional source language code'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 200'))
          .describe('Array of custom instruction objects'),
      }),
    )
    .output(StyleRuleListSchema),
  getV3StyleRulesStyleId: oc
    .route({
      method: 'GET',
      path: '/v3/style_rules/{style_id}',
      summary: 'Get a style rule list',
      description:
        'Retrieve a single style rule list, including its configured rules and custom instructions.',
      successDescription: 'Style rule list details',
    })
    .input(type({ style_id: type('string') }))
    .output(StyleRuleListSchema),
  deleteV3StyleRulesStyleId: oc
    .route({
      method: 'DELETE',
      path: '/v3/style_rules/{style_id}',
      summary: 'Delete a style rule list',
      description:
        'Delete a style rule list and its custom instructions. Requests that reference the\ndeleted `style_id` fail afterwards.',
      successStatus: 204,
      successDescription: 'Style rule list deleted successfully',
    })
    .input(type({ style_id: type('string') })),
  patchV3StyleRulesStyleId: oc
    .route({
      method: 'PATCH',
      path: '/v3/style_rules/{style_id}',
      summary: "Update a style rule list's name",
      description:
        'Rename a style rule list. This does not change its configured rules or custom instructions.',
      successDescription: 'Style rule list updated successfully',
    })
    .input(type({ style_id: type('string'), 'name?': StyleRuleNameSchema }))
    .output(StyleRuleListSchema),
  putV3StyleRulesStyleIdConfiguredRules: oc
    .route({
      method: 'PUT',
      path: '/v3/style_rules/{style_id}/configured_rules',
      summary: 'Replace configured rules for a style rule list',
      description:
        'Replace the full set of configured rules on a style rule list. Rules not included in\nthe request are removed, so send the complete set you want to keep.',
      successDescription: 'Configured rules updated successfully',
    })
    .input(
      type({
        style_id: type('string'),
        'dates_and_times?': type({
          'calendar_era?': type("'use_bc_and_ad' | 'use_bce_and_ce'").describe(
            'Formatting options for Calendar Era',
          ),
          'centuries?': type(
            "'spell_out' | 'use_arabic_numerals' | 'use_numerals' | 'use_roman_numerals'",
          ).describe('Formatting options for Centuries'),
          'date_format?': type
            .enumerated(
              'use_dd_period_mm_period_yy_with_leading_zeros_for_single_digit_days_and_months',
              'use_dd_period_mm_period_yyyy',
              'use_dd_period_mm_period_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_feb_period_mrz_period_apr_period_mai_jun_period_jul_period_aug_period_sep_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
              'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_febr_period_maerz_apr_period_mai_juni_juli_aug_period_sept_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
              'use_dd_period_space_month_yyyy_without_leading_zeros_for_single_digit_days',
              'use_dd_slash_mm_slash_yyyy',
              'use_dd_slash_mm_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              'use_dd_space_spelled_out_month_space_yyyy',
              'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
              'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_setiembre_for_ninth_month',
              'use_dd_space_spelled_out_month_space_yyyy_without_leading_zeros_for_single_digit_days',
              'use_historical_eras_and_write_numbers_in_chinese_followed_by_chinese_word_公元前_or_公元后_with_arabic_numerals_in_parentheses',
              'use_mm_slash_dd_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              'use_numerals_only_with_leading_zero_for_single_digits',
              'use_numerals_only_without_leading_zero_for_single_digits',
              'use_spelled_out_month_space_dd_comma_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
              'use_spelled_out_month_space_dd_comma_space_yyyy_without_leading_zeros_for_single_digit_days',
              'use_traditional_calendar_system_with_chinese_numbers',
              'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_with_chinese_numbers',
              'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_without_leading_zero_for_single_digit_months_and_days',
              'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zero_for_single_digit_days_and_months',
              'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zeros_for_single_digit_days_and_months',
              'use_yyyy_korean word_년_space_mm_korean word_월_space_dd_korean word_일_without_leading_zero_for_single_digit_days_and_months',
              'use_yyyy_period_mm_period_dd',
              'use_yyyy_period_space_mm_period_space_dd_period_space_without_leading_zero_for_single_digit_days_and_months',
              'use_yyyy_slash_mm_slash_dd',
              'use_yyyy_slash_mm_slash_dd_with_leading_zero_for_single_digit_days_and_months',
            )
            .describe('Formatting options for Date Format'),
          'dates_in_numerical_form?': type(
            "'use_dd_hyphen_mm_hyphen_yyyy' | 'use_dd_period_mm_period_yyyy' | 'use_dd_slash_mm_slash_yyyy'",
          ).describe('Formatting options for Dates In Numerical Form'),
          'decades?': type(
            "'spell_out' | 'use_apostrophe_yy' | 'use_yy_for_20th_century_but_yyyy_for_other_centuries' | 'use_yy_without_apostrophe' | 'use_yyyy'",
          ).describe('Formatting options for Decades'),
          'hours_minutes_seconds_separator?': type("'use_colon' | 'use_period'").describe(
            'Formatting options for Hours Minutes Seconds Separator',
          ),
          'hours_minutes_separator?': type(
            "'use_colon_without_spaces' | 'use_letter_h_with_regular_space_on_either_side' | 'use_letter_h_without_spaces'",
          ).describe('Formatting options for Hours Minutes Separator'),
          'midnight_in_numerals?': type("'use_00_00' | 'use_24_00'").describe(
            'Formatting options for Midnight In Numerals',
          ),
          'single_digit_days_and_months?': type(
            "'do_not_use_leading_zero' | 'use_leading_zero'",
          ).describe('Formatting options for Single Digit Days And Months'),
          'single_digit_hours?': type("'do_not_use_leading_zero' | 'use_leading_zero'").describe(
            'Formatting options for Single Digit Hours',
          ),
          'time_format?': type
            .enumerated(
              'spell_out_time_in_words',
              'use_12_hour_clock_and_do_not_specify_morning_or_evening',
              'use_12_hour_clock_and_lowercase_am_or_pm_with_periods',
              'use_12_hour_clock_and_lowercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              'use_12_hour_clock_and_lowercase_am_or_pm_without_periods',
              'use_12_hour_clock_and_lowercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              'use_12_hour_clock_and_specify_morning_or_evening',
              'use_12_hour_clock_and_uppercase_am_or_pm_with_periods',
              'use_12_hour_clock_and_uppercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              'use_12_hour_clock_and_uppercase_am_or_pm_without_periods',
              'use_12_hour_clock_and_uppercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals',
              'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_word_点_for_hours',
              'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_words_时_and_分_for_hours_and_minutes',
              'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_chinese_numbers_with_chinese_words_时_and_分_for_hours_and_minutes',
              'use_12_hour_clock_with_arabic_numerals_and_colon',
              'use_12_hour_clock_with_korean_words_시_and_분',
              'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_lowercase_am_or_pm_without_periods',
              'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_uppercase_am_or_pm_without_periods',
              'use_12_hour_clock_without_leading_zero_use_period_as_separator_and_lowercase_am_or_pm_with_periods_and_spaces',
              'use_24_hour_clock',
              'use_24_hour_clock_with_arabic_numerals_and_colon',
              'use_24_hour_clock_with_colon_as_separator',
              'use_24_hour_clock_with_korean_words_시_and_분',
              'use_24_hour_clock_with_period_as_separator',
              'use_hh_colon_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
              'use_hh_colon_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
              'use_hh_period_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
              'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
              'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours_and_for_full_hours_state_hour_only',
            )
            .describe('Formatting options for Time Format'),
          'writing_dates?': type(
            "'use_dd_space_spelled_out_month_space_yyyy' | 'use_numerals'",
          ).describe('Formatting options for Writing Dates'),
          'years?': type(
            "'use_apostrophe_yy' | 'use_common_era' | 'use_japanese_imperial_era' | 'use_yyyy'",
          ).describe('Formatting options for Years'),
        }),
        'formatting?': type({
          'email_address_format?': type(
            "'place_domain_in_parentheses' | 'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets' | 'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side' | 'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side' | 'replace_at_symbol_with_english_word_at_with_space_on_either_side' | 'use_standard_format'",
          ).describe('Formatting options for Email Address Format'),
          'phone_number_country_code_format?': type(
            "'use_00_before_country_code' | 'use_plus_sign_before_country_code'",
          ).describe('Formatting options for Phone Number Country Code Format'),
          'phone_number_format?': type(
            "'do_not_use_spaces' | 'do_not_use_spaces_or_special_characters_between_digits_of_phone_number' | 'keep_original_format' | 'place_area_code_in_parentheses_followed_by_space' | 'separate_area_code_and_phone_number_with_slash' | 'separate_area_code_and_phone_number_with_space' | 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_hyphens' | 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_periods' | 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_spaces' | 'use_north_american_numbering_plan_format' | 'use_space_after_country_code'",
          ).describe('Formatting options for Phone Number Format'),
          'space_between_arabic_numerals_and_unit?': type("'do_not_use'").describe(
            'Formatting options for Space Between Arabic Numerals And Unit',
          ),
          'space_between_chinese_and_english?': type("'do_not_use'").describe(
            'Formatting options for Space Between Chinese And English',
          ),
          'space_between_chinese_characters_and_arabic_numerals?': type("'do_not_use'").describe(
            'Formatting options for Space Between Chinese Characters And Arabic Numerals',
          ),
        }),
        'numbers?': type({
          'approximate_numbers?': type("'use_kanji_numbers'").describe(
            'Formatting options for Approximate Numbers',
          ),
          'currency_format?': type
            .enumerated(
              'spell_out',
              'spell_out_currency_name_followed_by_amount_in_arabic_numerals_without_space',
              'spell_out_currency_name_followed_by_amount_in_chinese',
              'use_amount_followed_by_currency_symbol_without_space',
              'use_amount_followed_by_space_then_currency_symbol',
              'use_amount_followed_by_space_then_iso_code',
              'use_amount_followed_by_space_then_spell_out_currency_name',
              'use_amount_followed_by_space_then_spell_out_currency_name_in_lowercase',
              'use_amount_followed_by_spelled_out_currency_name_in_japanese_without_space',
              'use_amount_followed_by_spelled_out_currency_name_without_space',
              'use_currency_symbol_but_spell_out_if_no_symbol_exists',
              'use_currency_symbol_but_use_iso_code_if_no_symbol_exists',
              'use_currency_symbol_followed_by_amount_in_arabic_numerals_without_space',
              'use_currency_symbol_followed_by_amount_without_space',
              'use_currency_symbol_followed_by_space_then_amount',
              'use_currency_symbol_followed_by_space_then_amount_in_arabic_numerals',
              'use_full_width_currency_symbol_followed_by_amount_without_space',
              'use_half_width_currency_symbol_followed_by_amount_without_space',
              'use_half_width_currency_symbol_followed_by_space_then_amount',
              'use_iso_code',
              'use_iso_code_followed_by_space_then_amount',
              'use_iso_code_followed_by_space_then_amount_in_arabic_numerals',
            )
            .describe('Formatting options for Currency Format'),
          'decimal_numbers_less_than_one?': type(
            "'always_use_0_before_decimal_separator'",
          ).describe('Formatting options for Decimal Numbers Less Than One'),
          'decimal_separator?': type(
            "'use_comma_and_do_not_use_thousands_separator' | 'use_comma_as_decimal_separator' | 'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations' | 'use_period_and_do_not_use_thousands_separator' | 'use_period_as_decimal_separator'",
          ).describe('Formatting options for Decimal Separator'),
          'dimensions_separator?': type(
            "'use_multiplication_sign_between_dimensions_with_space_on_either_side' | 'use_multiplication_sign_between_dimensions_without_space_on_either_side' | 'use_x_between_dimensions_with_space_on_either_side' | 'use_x_between_dimensions_without_space_on_either_side'",
          ).describe('Formatting options for Dimensions Separator'),
          'equation_formula_reference?': type(
            "'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text'",
          ).describe('Formatting options for Equation Formula Reference'),
          'kanji_numbers?': type(
            "'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings'",
          ).describe('Formatting options for Kanji Numbers'),
          'large_number_format?': type(
            "'always_use_arabic_numerals' | 'spell_out_large_numbers' | 'use_abbreviations_for_large_numbers' | 'use_chinese_characters_for_ten_thousands_and_hundred_millions' | 'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years' | 'use_kanji_for_trillions_hundred_millions_and_ten_thousands' | 'use_korean_words_만_억_조_with_space' | 'use_korean_words_만_억_조_without_space'",
          ).describe('Formatting options for Large Number Format'),
          'large_sums_of_money?': type(
            "'spell_out_italian_words_milione_and_miliardo' | 'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo'",
          ).describe('Formatting options for Large Sums Of Money'),
          'large_sums_of_money_format?': type(
            "'use_amount_followed_by_abbreviation_for_million_or_billion_without_space' | 'use_amount_followed_by_space_then_abbreviation_for_million_or_billion' | 'use_amount_followed_by_space_then_english_word_million_or_billion'",
          ).describe('Formatting options for Large Sums Of Money Format'),
          'list_of_measurements_with_units?': type(
            "'repeat_unit_for_each_measurement_in_list'",
          ).describe('Formatting options for List Of Measurements With Units'),
          'mathematical_expression_spacing?': type(
            "'use_space_between_elements_of_mathematical_expression_or_equation'",
          ).describe('Formatting options for Mathematical Expression Spacing'),
          'number_format?': type(
            "'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator'",
          ).describe('Formatting options for Number Format'),
          'number_separator?': type(
            "'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value' | 'use_chinese_comma_to_separate_numbers_in_abbreviations'",
          ).describe('Formatting options for Number Separator'),
          'numbers_of_5_digits_or_more?': type(
            "'use_comma_as_decimal_separator_and_period_as_thousands_separator' | 'use_comma_as_decimal_separator_and_space_as_thousands_separator' | 'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations' | 'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations' | 'use_period_as_decimal_separator_and_comma_as_thousands_separator' | 'use_period_as_decimal_separator_and_space_as_thousands_separator'",
          ).describe('Formatting options for Numbers Of 5 Digits Or More'),
          'numbers_up_to_4_digits?': type(
            "'use_comma_as_decimal_separator_and_period_as_thousands_separator' | 'use_comma_as_decimal_separator_and_space_as_thousands_separator' | 'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations' | 'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations' | 'use_period_as_decimal_separator_and_comma_as_thousands_separator' | 'use_period_as_decimal_separator_and_space_as_thousands_separator'",
          ).describe('Formatting options for Numbers Up To 4 Digits'),
          'percentage_format?': type(
            "'use_arabic_numerals_followed_by_percent_symbol_without_space' | 'use_chinese_numbers_followed_by_chinese_word_百分之' | 'use_numerals_followed_by_full_width_percent_symbol_without_space' | 'use_numerals_followed_by_japanese_word_パーセント_without_space' | 'use_numerals_followed_by_korean_word_퍼센트' | 'use_numerals_followed_by_percent_symbol' | 'use_numerals_followed_by_space_then_german_word_prozent' | 'use_numerals_followed_by_space_then_half_width_percent_symbol' | 'use_numerals_followed_by_space_then_italian_word_per_cento' | 'use_numerals_followed_by_space_then_italian_word_percento' | 'use_numerals_followed_by_space_then_korean_word_퍼센트' | 'use_numerals_followed_by_space_then_percent_symbol' | 'use_numerals_followed_by_space_then_spell_out_per_cent' | 'use_numerals_followed_by_space_then_spell_out_percent' | 'use_spanish_word_por_cien' | 'use_spanish_word_por_ciento'",
          ).describe('Formatting options for Percentage Format'),
          'reference_to_symbol?': type(
            "'spell_out_symbol_name_followed_by_symbol_in_parentheses'",
          ).describe('Formatting options for Reference To Symbol'),
          'spelling_out_units?': type(
            "'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral' | 'always_abbreviate_units_of_measure' | 'always_spell_out_units_of_measure' | 'spell_out_units_in_korean' | 'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral' | 'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji' | 'use_si_symbols' | 'use_unit_symbols'",
          ).describe('Formatting options for Spelling Out Units'),
          'temperature_format?': type(
            "'spell_out_unit' | 'spell_out_unit_followed_by_numerals_then_korean_word_도' | 'use_arabic_numerals_followed_by_space_then_spell_out_unit' | 'use_arabic_numerals_followed_by_unit_symbol_without_space' | 'use_arabic_numerals_then_spell_out_unit' | 'use_chinese_numbers_then_spell_out_unit' | 'use_italian_word_grado_and_do_not_specify_temperature_scale' | 'use_numerals_followed_by_japanese_word_度_without_space' | 'use_numerals_followed_by_korean_word_도' | 'use_numerals_followed_by_space_then_spell_out_unit' | 'use_numerals_followed_by_space_then_unit_symbol' | 'use_numerals_followed_by_unit_symbol_without_space' | 'use_spanish_word_grado_and_do_not_specify_temperature_scale'",
          ).describe('Formatting options for Temperature Format'),
          'thousands_separator?': type(
            "'do_not_use' | 'do_not_use_thousands_separator' | 'use_comma' | 'use_comma_to_separate_large_numbers_into_units_of_three' | 'use_period' | 'use_period_as_thousands_separator' | 'use_space' | 'use_space_as_thousands_separator' | 'use_space_to_separate_large_numbers_into_units_of_three' | 'use_straight_apostrophe_as_thousands_separator'",
          ).describe('Formatting options for Thousands Separator'),
          'units_of_measure_spacing?': type(
            "'do_not_use_space_between_numeral_and_unit_of_measure' | 'use_space_between_numeral_and_unit_of_measure'",
          ).describe('Formatting options for Units Of Measure Spacing'),
          'use_of_hiragana_and_kanji?': type(
            "'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers'",
          ).describe('Formatting options for Use Of Hiragana And Kanji'),
          'writing_numbers?': type(
            "'always_use_kanji_numbers' | 'use_arabic_numerals' | 'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural' | 'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural'",
          ).describe('Formatting options for Writing Numbers'),
          'zero_format?': type(
            "'use_chinese_word_〇_for_numbering' | 'use_chinese_word_零_for_measurement'",
          ).describe('Formatting options for Zero Format'),
        }),
        'punctuation?': type({
          'abbreviations?': type(
            "'do_not_separate_abbreviated_words' | 'separate_each_abbreviated_word_with_period_and_space' | 'separate_each_abbreviated_word_with_period_without_space' | 'separate_each_abbreviated_word_with_space_without_period'",
          ).describe('Formatting options for Abbreviations'),
          'acronyms?': type("'do_not_use_periods'").describe('Formatting options for Acronyms'),
          'ampersand_abbreviation_spacing?': type(
            "'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation' | 'use_spaces_before_and_after_ampersand_as_part_of_abbreviation'",
          ).describe('Formatting options for Ampersand Abbreviation Spacing'),
          'ampersand_usage?': type(
            "'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations' | 'use_full_width_ampersand' | 'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations' | 'use_half_width_ampersand'",
          ).describe('Formatting options for Ampersand Usage'),
          'apostrophe?': type("'use_curly_apostrophes' | 'use_straight_apostrophes'").describe(
            'Formatting options for Apostrophe',
          ),
          'bracket?': type(
            "'use_hexagonal_brackets' | 'use_lenticular_brackets' | 'use_parentheses' | 'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period'",
          ).describe('Formatting options for Bracket'),
          'chinese_mixed_with_english?': type(
            "'do_not_place_english_in_quotation_marks' | 'place_english_in_quotation_marks'",
          ).describe('Formatting options for Chinese Mixed With English'),
          'colon?': type("'use_full_width_colon' | 'use_half_width_colon'").describe(
            'Formatting options for Colon',
          ),
          'colon_between_hours_and_minutes_or_chapters_and_verses?': type(
            "'do_not_use_space_before_or_after_colon'",
          ).describe(
            'Formatting options for Colon Between Hours And Minutes Or Chapters And Verses',
          ),
          'colon_in_heading?': type("'use_space_after_colon_not_before'").describe(
            'Formatting options for Colon In Heading',
          ),
          'colon_to_replace_versus_or_to?': type(
            "'do_not_use_space_before_or_after_colon'",
          ).describe('Formatting options for Colon To Replace Versus Or To'),
          'comma_after_conjunctive_adverbs?': type("'do_not_use' | 'use'").describe(
            'Formatting options for Comma After Conjunctive Adverbs',
          ),
          'comma_after_i_e_and_e_g?': type("'do_not_use' | 'use'").describe(
            'Formatting options for Comma After I E And E G',
          ),
          'comma_after_short_introductory_phrase?': type("'do_not_use' | 'use'").describe(
            'Formatting options for Comma After Short Introductory Phrase',
          ),
          'comma_and_semicolon?': type(
            "'use_comma_between_clauses' | 'use_semicolon_between_clauses'",
          ).describe('Formatting options for Comma And Semicolon'),
          'corner_bracket_and_periods?': type(
            "'add_period_after_closing_corner_bracket_at_end_of_sentence'",
          ).describe('Formatting options for Corner Bracket And Periods'),
          'corner_brackets_and_periods?': type(
            "'do_not_add_period_before_closing_corner_bracket_when_sentence_continues'",
          ).describe('Formatting options for Corner Brackets And Periods'),
          'dash?': type("'use_em_dash' | 'use_hyphen' | 'use_tilde'").describe(
            'Formatting options for Dash',
          ),
          'ellipsis?': type(
            "'use_ellipsis_character' | 'use_one_ellipsis_character' | 'use_six_dots_at_the_bottom' | 'use_six_dots_in_the_center' | 'use_three_dots_at_the_bottom' | 'use_three_dots_in_the_center' | 'use_three_ellipsis_characters' | 'use_three_periods' | 'use_three_periods_without_spaces' | 'use_three_spaced_periods' | 'use_two_ellipsis_characters'",
          ).describe('Formatting options for Ellipsis'),
          'em_dash?': type("'use_double_em_dash'").describe('Formatting options for Em Dash'),
          'emphasis?': type("'use_double_corner_brackets'").describe(
            'Formatting options for Emphasis',
          ),
          'exclamation_marks?': type("'do_not_use'").describe(
            'Formatting options for Exclamation Marks',
          ),
          'explanatory_note_indicator?': type("'use_double_em_dash' | 'use_parentheses'").describe(
            'Formatting options for Explanatory Note Indicator',
          ),
          'full_sentence_in_round_brackets?': type(
            "'add_period_before_closing_round_bracket'",
          ).describe('Formatting options for Full Sentence In Round Brackets'),
          'highlighting_specific_expressions?': type(
            "'use_single_curly_quotation_marks' | 'use_single_straight_quotation_marks'",
          ).describe('Formatting options for Highlighting Specific Expressions'),
          'japanese_reference_materials?': type("'use_double_corner_brackets'").describe(
            'Formatting options for Japanese Reference Materials',
          ),
          'parentheses_for_supplementary_information?': type(
            "'use_parentheses_without_space_on_either_side'",
          ).describe('Formatting options for Parentheses For Supplementary Information'),
          'passage_of_time_and_movement_between_locations?': type("'use_double_em_dash'").describe(
            'Formatting options for Passage Of Time And Movement Between Locations',
          ),
          'periods_and_commas?': type(
            "'use_full_width_japanese_periods_and_full_width_japanese_commas' | 'use_full_width_japanese_periods_and_full_width_non_japanese_commas' | 'use_full_width_non_japanese_periods_and_full_width_japanese_commas' | 'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas'",
          ).describe('Formatting options for Periods And Commas'),
          'periods_in_academic_degrees?': type("'do_not_use' | 'use'").describe(
            'Formatting options for Periods In Academic Degrees',
          ),
          'periods_in_direct_quotes?': type("'do_not_use' | 'use'").describe(
            'Formatting options for Periods In Direct Quotes',
          ),
          'periods_in_uppercase_initialisms_and_acronyms?': type("'do_not_use'").describe(
            'Formatting options for Periods In Uppercase Initialisms And Acronyms',
          ),
          'plus_sign_usage?': type(
            "'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun'",
          ).describe('Formatting options for Plus Sign Usage'),
          'possessives_of_proper_names_ending_in_s_style?': type(
            "'add_apostrophe_only' | 'add_apostrophe_s'",
          ).describe('Formatting options for Possessives Of Proper Names Ending In S Style'),
          'quotation_mark?': type(
            "'use_curly_quotation_marks' | 'use_double_curly_quotation_marks' | 'use_double_straight_quotation_marks' | 'use_guillemets' | 'use_straight_quotation_marks'",
          ).describe('Formatting options for Quotation Mark'),
          'quotation_mark_and_apostrophe?': type(
            "'use_curly_quotation_marks_and_apostrophes' | 'use_double_and_single_curly_quotation_marks_and_curly_apostrophes' | 'use_double_and_single_straight_quotation_marks_and_straight_apostrophes' | 'use_guillemets_and_curly_apostrophes' | 'use_guillemets_and_straight_apostrophes' | 'use_straight_quotation_marks_and_apostrophes'",
          ).describe('Formatting options for Quotation Mark And Apostrophe'),
          'quotation_style?': type(
            "'use_corner_brackets_for_primary_quotations_and_double_corner_brackets_for_secondary_quotations' | 'use_double_curly_quotation_marks_for_primary_quotations_and_single_curly_quotation_marks_for_secondary_quotations' | 'use_double_curly_quotation_marks_for_primary_quotations_then_alternate_with_single_curly_quotation_marks_for_nested_quotations' | 'use_double_german_quotation_marks_for_primary_quotations_and_single_german_quotation_marks_for_secondary_quotations' | 'use_double_quotation_marks_for_primary_quotations_and_single_quotation_marks_for_secondary_quotations' | 'use_double_straight_quotation_marks_for_primary_quotations_and_single_straight_quotation_marks_for_secondary_quotations' | 'use_double_straight_quotation_marks_for_primary_quotations_then_alternate_with_single_straight_quotation_marks_for_nested_quotations' | 'use_guillemets_for_primary_quotations_and_double_curly_quotation_marks_for_secondary_quotations' | 'use_guillemets_for_primary_quotations_and_double_straight_quotation_marks_for_secondary_quotations' | 'use_guillemets_for_primary_quotations_and_single_guillemets_for_secondary_quotations' | 'use_guillemets_for_primary_quotations_double_curly_quotation_marks_for_secondary_quotations_and_single_curly_quotation_marks_for_further_nested_quotations' | 'use_reversed_guillemets_for_primary_quotations_and_single_reversed_guillemets_for_secondary_quotations' | 'use_single_quotation_marks_for_primary_quotations_and_double_quotation_marks_for_secondary_quotations'",
          ).describe('Formatting options for Quotation Style'),
          'range_indicator?': type
            .enumerated(
              'use_en_dash_with_spaces',
              'use_en_dash_without_space_on_either_side',
              'use_en_dash_without_spaces',
              'use_english_word_to',
              'use_full_width_dash',
              'use_full_width_wave_dash',
              'use_german_word_bis',
              'use_half_width_dash',
              'use_hyphen',
              'use_hyphen_with_space_on_either_side',
              'use_hyphen_with_spaces',
              'use_hyphen_without_space_on_either_side',
              'use_hyphen_without_spaces',
              'use_italian_words_da_a',
              'use_japanese_word_から',
              'use_korean_words_부터_까지',
              'use_spanish_words_de_a',
              'use_tilde',
            )
            .describe('Formatting options for Range Indicator'),
          'related_phrases_indicator?': type(
            "'use_comma' | 'use_hyphen' | 'use_middle_dot'",
          ).describe('Formatting options for Related Phrases Indicator'),
          'round_brackets?': type(
            "'use_full_width_round_brackets' | 'use_half_width_round_brackets'",
          ).describe('Formatting options for Round Brackets'),
          'salutation?': type(
            "'do_not_use_comma_after_salutation_capitalize_following_word' | 'use_colon_after_salutation' | 'use_comma_after_salutation' | 'use_exclamation_mark_after_salutation'",
          ).describe('Formatting options for Salutation'),
          'sentence_break_indicator?': type(
            "'use_em_dash_with_space_on_either_side' | 'use_em_dash_without_space_on_either_side' | 'use_en_dash_with_space_on_either_side'",
          ).describe('Formatting options for Sentence Break Indicator'),
          'serial_comma?': type(
            "'do_not_use' | 'do_not_use_serial_comma_when_using_chinese_comma' | 'use' | 'use_serial_comma_when_using_comma'",
          ).describe('Formatting options for Serial Comma'),
          'setting_off_non_quoted_phrases?': type(
            "'use_full_width_quotation_marks' | 'use_half_width_quotation_marks'",
          ).describe('Formatting options for Setting Off Non Quoted Phrases'),
          'slash?': type(
            "'do_not_use_spaces_before_and_after_slashes' | 'use_spaces_before_and_after_slashes' | 'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash' | 'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash'",
          ).describe('Formatting options for Slash'),
          'slash_usage?': type("'do_not_use_slash_to_symbolize_english_word_or'").describe(
            'Formatting options for Slash Usage',
          ),
          'spacing_and_punctuation?': type("'do_not_use_space' | 'use_regular_space'").describe(
            'Formatting options for Spacing And Punctuation',
          ),
          'text_in_round_brackets_referring_to_previous_sentence?': type(
            "'add_period_after_closing_round_bracket' | 'add_period_before_closing_round_bracket'",
          ).describe(
            'Formatting options for Text In Round Brackets Referring To Previous Sentence',
          ),
          'text_in_round_brackets_supplementing_preceding_text?': type(
            "'add_period_after_closing_round_bracket'",
          ).describe('Formatting options for Text In Round Brackets Supplementing Preceding Text'),
          'titles_of_books_and_newspapers?': type(
            "'use_double_angle_brackets' | 'use_double_corner_brackets' | 'use_double_straight_quotation_marks'",
          ).describe('Formatting options for Titles Of Books And Newspapers'),
          'titles_of_creative_works_trade_names_laws_and_regulations?': type(
            "'use_single_angle_brackets' | 'use_single_corner_brackets' | 'use_single_straight_quotation_marks'",
          ).describe(
            'Formatting options for Titles Of Creative Works Trade Names Laws And Regulations',
          ),
          'uppercase_acronyms?': type("'do_not_use_spaces' | 'use_spaces'").describe(
            'Formatting options for Uppercase Acronyms',
          ),
        }),
        'spelling_and_grammar?': type({
          'abbreviating_french_word_numero?': type(
            "'abbreviate_as_n_then_degree_symbol' | 'abbreviate_as_n_then_o_in_superscript' | 'abbreviate_as_no'",
          ).describe('Formatting options for Abbreviating French Word Numero'),
          'abbreviation_usage?': type(
            "'do_not_use_abbreviations' | 'do_not_use_abbreviations_unless_necessary' | 'use_abbreviations' | 'use_abbreviations_as_needed'",
          ).describe('Formatting options for Abbreviation Usage'),
          'accents_and_cedillas?': type(
            "'do_not_use_on_capital_letters' | 'never_use' | 'use_even_on_capital_letters'",
          ).describe('Formatting options for Accents And Cedillas'),
          'accents_in_verbs_conjugated_like_french_word_céder?': type(
            "'use_acute_accent' | 'use_grave_accent'",
          ).describe('Formatting options for Accents In Verbs Conjugated Like French Word Céder'),
          'accents_with_subject_verb_inversion?': type(
            "'use_acute_accent' | 'use_grave_accent'",
          ).describe('Formatting options for Accents With Subject Verb Inversion'),
          'active_passive_voice?': type(
            "'use_active_voice_if_subject_is_prominent_and_agent_is_clear' | 'use_active_voice_to_describe_operations_with_user_as_subject' | 'use_active_voice_unless_agent_is_unknown_or_irrelevant' | 'use_passive_voice_as_needed' | 'use_passive_voice_for_automatic_operations_from_user_perspective' | 'use_passive_voice_if_agent_is_unknown_or_irrelevant'",
          ).describe('Formatting options for Active Passive Voice'),
          'all_caps?': type(
            "'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns' | 'do_not_use_all_caps_except_for_acronyms_or_brand_names'",
          ).describe('Formatting options for All Caps'),
          'complete_sentences?': type("'always_write_complete_sentences'").describe(
            'Formatting options for Complete Sentences',
          ),
          'compound_nouns?': type("'write_as_one_word' | 'write_with_hyphen'").describe(
            'Formatting options for Compound Nouns',
          ),
          'conjunctions?': type("'never_start_sentence_with_coordinating_conjunction'").describe(
            'Formatting options for Conjunctions',
          ),
          'contractions?': type(
            "'do_not_use_contractions' | 'use_contractions' | 'use_contractions_but_avoid_negative_contractions'",
          ).describe('Formatting options for Contractions'),
          'established_loanwords?': type(
            "'use_as_is' | 'use_native_or_sino_korean_equivalents'",
          ).describe('Formatting options for Established Loanwords'),
          'eszett?': type("'replace_eszett_with_ss'").describe('Formatting options for Eszett'),
          'foreign_word_translation?': type(
            "'use_equivalent_expressions_in_chinese' | 'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names' | 'use_literal_translation' | 'use_localized_names_for_brands_with_official_chinese_translations' | 'use_mixture_of_transliteration_and_translation' | 'use_transliteration'",
          ).describe('Formatting options for Foreign Word Translation'),
          'french_verbs_ending_in_eler_and_eter?': type(
            "'transcribe_open_e_sound_by_doubling_next_consonant' | 'transcribe_open_e_sound_with_grave_accent'",
          ).describe('Formatting options for French Verbs Ending In Eler And Eter'),
          'i_and_u_with_circumflex_accents?': type(
            "'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones' | 'use_circumflex_accents'",
          ).describe('Formatting options for I And U With Circumflex Accents'),
          'informal_address_pronouns?': type(
            "'capitalize_informal_address_pronouns' | 'do_not_capitalize_informal_address_pronouns'",
          ).describe('Formatting options for Informal Address Pronouns'),
          'latin_abbreviations?': type("'do_not_use_latin_abbreviations'").describe(
            'Formatting options for Latin Abbreviations',
          ),
          'passive_voice?': type("'avoid_passive_voice_when_agent_is_known'").describe(
            'Formatting options for Passive Voice',
          ),
          'past_participle_of_french_word_laisser_followed_by_infinitive?': type(
            "'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb' | 'use_invariable_form_french_word_laissé'",
          ).describe(
            'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
          ),
          'personal_titles?': type("'abbreviate' | 'do_not_abbreviate'").describe(
            'Formatting options for Personal Titles',
          ),
          'pluralizing_foreign_words?': type(
            "'use_french_spelling_rules' | 'use_original_language_spelling'",
          ).describe('Formatting options for Pluralizing Foreign Words'),
          'quotation_modification?': type(
            "'do_not_modify_text_in_quotation_marks' | 'modify_text_in_quotation_marks_according_to_custom_rules'",
          ).describe('Formatting options for Quotation Modification'),
          'spanish_word_solo?': type(
            "'never_use_acute_accent' | 'use_acute_accent_when_used_as_adverb'",
          ).describe('Formatting options for Spanish Word Solo'),
          'special_characters?': type("'never_use_symbols'").describe(
            'Formatting options for Special Characters',
          ),
          'spelled_out_numbers?': type(
            "'use_hyphens' | 'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et'",
          ).describe('Formatting options for Spelled Out Numbers'),
          'umlauts?': type("'replace_umlauts_with_ae_oe_ue'").describe(
            'Formatting options for Umlauts',
          ),
          'unestablished_loanwords?': type(
            "'paraphrase_in_korean' | 'use_as_is' | 'use_as_is_with_explanation_in_parentheses'",
          ).describe('Formatting options for Unestablished Loanwords'),
        }),
        'style_and_tone?': type({
          'abbreviations?': type(
            "'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily' | 'use_abbreviations_and_symbols'",
          ).describe('Formatting options for Abbreviations'),
          'addressing_non_binary_people?': type(
            "'use_spanish_word_elle' | 'use_spanish_word_ellx'",
          ).describe('Formatting options for Addressing Non Binary People'),
          'addressing_the_reader?': type(
            "'use_formal_french_word_vous' | 'use_formal_italian_word_lei' | 'use_informal_french_word_tu' | 'use_informal_italian_word_tu'",
          ).describe('Formatting options for Addressing The Reader'),
          'anglicisms?': type("'avoid_anglicisms_when_there_is_a_french_equivalent'").describe(
            'Formatting options for Anglicisms',
          ),
          'binary_representation_of_gender?': type(
            "'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used' | 'replace_binary_representations_of_gender_with_gender_neutral_language' | 'use_neutral_pronouns'",
          ).describe('Formatting options for Binary Representation Of Gender'),
          'complex_sentences?': type("'avoid_unnecessarily_complex_sentences'").describe(
            'Formatting options for Complex Sentences',
          ),
          'country_names?': type("'use_long_form' | 'use_short_form'").describe(
            'Formatting options for Country Names',
          ),
          'declarative_endings?': type(
            "'mix_hapsho_and_haeyo_styles' | 'use_hae_style' | 'use_haeyo_style' | 'use_hapsho_style' | 'use_hara_style'",
          ).describe('Formatting options for Declarative Endings'),
          'default_first_person_pronoun?': type(
            "'do_not_use_first_person_pronouns' | 'omit_first_person_subject_when_clear_from_context' | 'use_first_person_pronouns'",
          ).describe('Formatting options for Default First Person Pronoun'),
          'default_second_person_pronoun?': type(
            "'do_not_use_second_person_pronouns' | 'use_second_person_pronouns'",
          ).describe('Formatting options for Default Second Person Pronoun'),
          'directional_language?': type("'do_not_use_directional_language'").describe(
            'Formatting options for Directional Language',
          ),
          'double_negatives?': type(
            "'do_not_use_double_negatives' | 'use_double_negatives'",
          ).describe('Formatting options for Double Negatives'),
          'formality?': type("'use_casual_tone' | 'use_formal_tone'").describe(
            'Formatting options for Formality',
          ),
          'gender_neutral_language_readability?': type(
            "'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability'",
          ).describe('Formatting options for Gender Neutral Language Readability'),
          'gender_unspecified?': type(
            "'use_both_masculine_and_feminine_forms' | 'use_gender_neutral_terms' | 'use_masculine_form_only' | 'use_middle_dots' | 'use_parentheses' | 'use_periods'",
          ).describe('Formatting options for Gender Unspecified'),
          'gender_unspecified_or_mixed?': type(
            "'use_both_feminine_and_masculine_forms' | 'use_feminine_form_only' | 'use_inclusive_nouns_and_adjectives' | 'use_masculine_form_only' | 'use_neutral_nouns_and_adjectives'",
          ).describe('Formatting options for Gender Unspecified Or Mixed'),
          'idioms_colloquialisms_and_culture_specific_references?': type("'do_not_use'").describe(
            'Formatting options for Idioms Colloquialisms And Culture Specific References',
          ),
          'inflected_words_masculine_noun_agreement?': type(
            "'place_masculine_nouns_closest_to_inflected_words'",
          ).describe('Formatting options for Inflected Words Masculine Noun Agreement'),
          'instructions_style?': type(
            "'use_imperative' | 'use_indicative' | 'use_infinitive' | 'use_modal_verbs' | 'use_passive_voice'",
          ).describe('Formatting options for Instructions Style'),
          'mixing_styles?': type("'do_not_mix_desu_masu_style_and_dearu_style'").describe(
            'Formatting options for Mixing Styles',
          ),
          'modal_verbs?': type("'avoid_modal_verbs'").describe(
            'Formatting options for Modal Verbs',
          ),
          'personal_vs_impersonal_style?': type(
            "'use_impersonal_style' | 'use_personal_style'",
          ).describe('Formatting options for Personal Vs Impersonal Style'),
          'positive_vs_negative_language?': type("'use_positive_language'").describe(
            'Formatting options for Positive Vs Negative Language',
          ),
          'proximity_agreement?': type("'use'").describe(
            'Formatting options for Proximity Agreement',
          ),
          'reader_action_required?': type(
            "'use_you_must_when_action_is_required_from_reader'",
          ).describe('Formatting options for Reader Action Required'),
          'redundant_introductory_phrases?': type(
            "'avoid_redundant_introductory_phrases' | 'do_not_use_redundant_phrases_that_refer_to_current_text'",
          ).describe('Formatting options for Redundant Introductory Phrases'),
          'redundant_phrases?': type(
            "'avoid_relativizing_and_redundant_phrases' | 'do_not_use_redundant_phrases'",
          ).describe('Formatting options for Redundant Phrases'),
          'referring_to_non_binary_people?': type("'use_the_singular_and_plural_schwa'").describe(
            'Formatting options for Referring To Non Binary People',
          ),
          'short_vs_long_words?': type("'use_short_words'").describe(
            'Formatting options for Short Vs Long Words',
          ),
          'simple_words_and_sentences?': type(
            "'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech'",
          ).describe('Formatting options for Simple Words And Sentences'),
          'text_position_references?': type(
            "'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead'",
          ).describe('Formatting options for Text Position References'),
          'tone?': type(
            "'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability' | 'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression'",
          ).describe('Formatting options for Tone'),
          'verbal_vs_nominal_style?': type("'use_nominal_style' | 'use_verbal_style'").describe(
            'Formatting options for Verbal Vs Nominal Style',
          ),
        }),
        'vocabulary?': type({
          'abbreviations?': type(
            "'write_original_term_then_abbreviation_and_explanation'",
          ).describe('Formatting options for Abbreviations'),
          'loanwords?': type(
            "'add_explanation_to_loanword_if_difficult_to_rephrase' | 'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible' | 'rephrase_loanword_with_another_expression_if_not_established' | 'use_loanword_as_is_if_well_established'",
          ).describe('Formatting options for Loanwords'),
        }),
      }),
    )
    .output(StyleRuleListSchema),
  postV3StyleRulesStyleIdCustomInstructions: oc
    .route({
      method: 'POST',
      path: '/v3/style_rules/{style_id}/custom_instructions',
      summary: 'Create a custom instruction',
      description:
        'Add a custom instruction to a style rule list to express a style preference that the\npredefined rules do not cover. Instructions apply to text in the given source language.',
      successStatus: 201,
      successDescription: 'Custom instruction created successfully',
    })
    .input(
      type({
        style_id: type('string'),
        label: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Label for the custom instruction'),
        prompt: type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Instruction text'),
        'source_language?': type('string').describe('Optional source language code'),
      }),
    )
    .output(CustomInstructionSchema),
  getV3StyleRulesStyleIdCustomInstructionsInstructionId: oc
    .route({
      method: 'GET',
      path: '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}',
      summary: 'Get a custom instruction',
      description: 'Retrieve a single custom instruction from a style rule list.',
      successDescription: 'Custom instruction details',
    })
    .input(type({ style_id: type('string'), instruction_id: type('string') }))
    .output(CustomInstructionSchema),
  putV3StyleRulesStyleIdCustomInstructionsInstructionId: oc
    .route({
      method: 'PUT',
      path: '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}',
      summary: 'Replace a custom instruction',
      description:
        'Replace a custom instruction. Send every field you want to keep, because omitted\nfields are overwritten.',
      successDescription: 'Custom instruction updated successfully',
    })
    .input(
      type({
        style_id: type('string'),
        instruction_id: type('string'),
        label: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Updated label for the custom instruction'),
        prompt: type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Updated instruction text'),
        'source_language?': type('string').describe('Optional source language code'),
      }),
    )
    .output(CustomInstructionSchema),
  deleteV3StyleRulesStyleIdCustomInstructionsInstructionId: oc
    .route({
      method: 'DELETE',
      path: '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}',
      summary: 'Delete a custom instruction',
      description:
        'Delete a custom instruction from a style rule list. The rest of the list is unchanged.',
      successStatus: 204,
      successDescription: 'Custom instruction deleted successfully',
    })
    .input(type({ style_id: type('string'), instruction_id: type('string') })),
  getV3VoiceRealtime: oc
    .route({
      method: 'GET',
      path: '/v3/voice/realtime',
      tags: ['VoiceAPI'],
      summary: 'Request Reconnection',
      description:
        'Exchange a session token for a fresh WebSocket URL and token so a client can rejoin a\nvoice session after the connection drops. Session options are carried over from the\noriginal session.',
      successDescription: 'Successfully obtained streaming URL and reconnection token.',
    })
    .input(type({ token: type('string') }))
    .output(VoiceStreamingResponseSchema),
  postV3VoiceRealtime: oc
    .route({
      method: 'POST',
      path: '/v3/voice/realtime',
      tags: ['VoiceAPI'],
      summary: 'Get Streaming URL',
      description:
        'Create a real-time voice session and return the WebSocket URL and ephemeral token used\nto stream audio. Session options such as languages, message format, and media types are\nfixed at creation time. Invalid options are rejected with HTTP 400 before a session is\ncreated.',
      successDescription: 'Successfully obtained streaming URL and token.',
    })
    .input(
      type({
        'message_format?': VoiceMessageFormatSchema,
        source_media_content_type: VoiceSourceMediaContentTypeSchema,
        'source_language?': VoiceSourceLanguageSchema,
        'source_language_mode?': VoiceSourceLanguageModeSchema,
        'target_languages?': VoiceTargetLanguagesSchema,
        'target_media_languages?': VoiceTargetMediaLanguagesSchema,
        'target_media_content_type?': VoiceTargetMediaContentTypeSchema,
        'target_media_voice?': VoiceTargetMediaVoiceSchema,
        'spoken_terms_id?': SpokenTermsIdSchema,
        'glossary_id?': type('string').describe(
          'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
        ),
        'glossary_ids?': type('string[]').describe(
          "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
        ),
        'formality?': VoiceFormalitySchema,
      }),
    )
    .output(VoiceStreamingResponseSchema),
  postV1JobsVoiceTranslate: oc
    .route({
      method: 'POST',
      path: '/v1/jobs/voice/translate',
      tags: ['VoiceTranslateJob'],
      summary: 'Create a voice translation job',
      description:
        'Creates an async voice translation job. The response includes an upload URL for the source audio file.',
      successStatus: 201,
      successDescription: 'Job created successfully.',
    })
    .input(
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'signed_url'[]"),
        source_file: JobSourceFileRequestSchema,
        'parameters?': VoiceTranslateJobParametersRequestSchema,
        targets: type(type(VoiceTranslateJobTargetRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('One or more translation targets. Each target produces a separate result.'),
      }),
    )
    .output(VoiceTranslateCreateJobResponseSchema),
  getV1JobsVoiceTranslateJobId: oc
    .route({
      method: 'GET',
      path: '/v1/jobs/voice/translate/{job_id}',
      tags: ['VoiceTranslateJob'],
      summary: 'Get voice translation job status',
      description:
        "Returns the current status of a voice translation job, including per-target result statuses.\n\nWhen a target's status is `complete`, the response includes a `download_url` and `signature` for that target. Results are returned in the same order as the targets in the create request.",
      successDescription: 'Job status retrieved successfully.',
    })
    .input(
      type({
        job_id: type('string.uuid'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'signed_url'[]"),
      }),
    )
    .output(VoiceTranslateJobStatusResponseSchema),
  getV1QualityEvaluationsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/quality-evaluations/{job_id}',
      tags: ['QualityEvaluation'],
      summary: 'Poll for the evaluation result',
      description:
        'Returns the current state of a quality evaluation. While the evaluation is in progress the response carries only status information; once it completes, the response carries the full report.\n\nEvaluations are requested with `enable_quality_evaluation` on [`POST /v2/document`](/api-reference/document/upload-and-translate-a-document). There is no public endpoint for starting one.',
      successDescription:
        'Polling result. The response shape depends on the `status` field. `done` carries the full report; `error` carries error details.',
    })
    .input(type({ job_id: type('string') }))
    .output(type(QualityEvaluationDoneSchema).or(QualityEvaluationFailedSchema)),
}
