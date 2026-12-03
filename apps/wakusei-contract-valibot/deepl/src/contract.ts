import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        group_by: v.optional(v.picklist(['key', 'key_and_day'])),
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
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        aggregate_by: v.optional(v.optional(v.picklist(['period', 'day']), 'period')),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .output(v.array(ApiKeySchema)),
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
    .input(v.partial(v.object({ label: ApiKeyLabelSchema })))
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
    .input(v.object({ key_id: ApiKeyIdSchema }))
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
    .input(
      v.object({
        key_id: ApiKeyIdSchema,
        label: v.pipe(
          v.string(),
          v.description('API key label.'),
          v.metadata({ examples: ['developer key prod'] }),
        ),
      }),
    )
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
      v.object({
        key_id: ApiKeyIdSchema,
        characters: v.optional(ApiKeyUsageCharactersSchema),
        speech_to_text_milliseconds: v.optional(ApiKeyUsageSpeechToTextMillisecondsSchema),
        speech_to_speech_milliseconds: v.optional(ApiKeyUsageSpeechToSpeechMillisecondsSchema),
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
      v.object({
        text: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['Hello, World!'] }))),
          v.description(
            'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
          ),
        ),
        source_lang: v.optional(SourceLanguageSchema),
        target_lang: TargetLanguageSchema,
        context: v.optional(ContextSchema),
        show_billed_characters: v.optional(ShowBilledCharactersSchema),
        split_sentences: v.optional(SplitSentencesOptionSchema),
        preserve_formatting: v.optional(PreserveFormattingOptionSchema),
        formality: v.optional(FormalitySchema),
        model_type: v.optional(ModelTypeSchema),
        glossary_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
            ),
            v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
          ),
        ),
        glossary_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
            ),
          ),
        ),
        style_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
            ),
            v.metadata({ examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'] }),
          ),
        ),
        translation_memory_id: v.optional(TranslationMemoryIdSchema),
        translation_memory_threshold: v.optional(TranslationMemoryThresholdSchema),
        custom_instructions: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.string(), v.metadata({ examples: ['Use a friendly, diplomatic tone'] })),
            ),
            v.description(
              'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
            ),
          ),
        ),
        style_profile_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
            ),
            v.metadata({ examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'] }),
          ),
        ),
        tag_handling: v.optional(TagHandlingOptionSchema),
        tag_handling_version: v.optional(TagHandlingVersionOptionSchema),
        outline_detection: v.optional(OutlineDetectionOptionSchema),
        enable_beta_languages: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This parameter is maintained for backward compatibility and has no effect.',
          ),
          v.metadata({ deprecated: true }),
        ),
        non_splitting_tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['non_splitting_tag'] }))),
            v.description('Comma-separated list of XML tags which never split sentences.'),
          ),
        ),
        splitting_tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['splitting_tag'] }))),
            v.description('Comma-separated list of XML tags which always cause splits.'),
          ),
        ),
        ignore_tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['ignore_tag'] }))),
            v.description(
              'Comma-separated list of XML tags that indicate text not to be translated.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          translations: v.pipe(
            v.array(
              v.partial(
                v.object({
                  detected_source_language: v.pipe(
                    v.string(),
                    v.description(
                      'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
                    ),
                    v.metadata({ examples: ['EN'] }),
                  ),
                  text: v.pipe(
                    v.string(),
                    v.description('The translated text.'),
                    v.metadata({ examples: ['Hallo, Welt!'] }),
                  ),
                  billed_characters: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
                    ),
                    v.metadata({ examples: [42] }),
                  ),
                  model_type_used: v.pipe(
                    v.string(),
                    v.description(
                      'Indicates the translation model used. Only present if model_type parameter is included in the request.',
                    ),
                    v.metadata({ examples: ['quality_optimized'] }),
                  ),
                  tag_handling_version: v.pipe(
                    v.picklist(['v2', 'v1']),
                    v.description(
                      "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
                    ),
                    v.metadata({ examples: ['v2'] }),
                  ),
                }),
              ),
            ),
            v.minLength(1),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          document_id: v.pipe(
            v.string(),
            v.description(
              'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
            ),
            v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
          ),
          document_key: v.pipe(
            v.string(),
            v.description(
              'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
            ),
            v.metadata({
              examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
            }),
          ),
          quality_evaluation_job_id: v.pipe(
            v.string(),
            v.description(
              '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
            ),
            v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
          ),
        }),
      ),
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
      v.object({
        document_id: v.string(),
        document_key: v.pipe(
          v.string(),
          v.description(
            'The document encryption key that was sent to the client when the document was uploaded to the API.',
          ),
          v.metadata({
            examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
          }),
        ),
      }),
    )
    .output(
      v.object({
        document_id: v.pipe(
          v.string(),
          v.description(
            'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
          ),
          v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
        ),
        status: v.pipe(
          v.picklist(['queued', 'translating', 'done', 'error']),
          v.description(
            'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
          ),
          v.metadata({ examples: ['done'] }),
        ),
        seconds_remaining: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
            ),
          ),
        ),
        billed_characters: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of characters billed to your account. The characters will only be billed after a successful download request.',
            ),
            v.metadata({ examples: [1337] }),
          ),
        ),
        error_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
            ),
            v.metadata({ examples: ['Only available if document status is error'] }),
          ),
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
      v.object({
        document_id: v.string(),
        document_key: v.pipe(
          v.string(),
          v.description(
            'The document encryption key that was sent to the client when the document was uploaded to the API.',
          ),
          v.metadata({
            examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
          }),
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
      v.partial(
        v.object({
          supported_languages: v.pipe(
            v.array(
              v.object({
                source_lang: v.pipe(
                  v.string(),
                  v.description(
                    'The language in which the source texts in the glossary are specified.',
                  ),
                  v.metadata({ examples: ['en'] }),
                ),
                target_lang: v.pipe(
                  v.string(),
                  v.description(
                    'The language in which the target texts in the glossary are specified.',
                  ),
                  v.metadata({ examples: ['de'] }),
                ),
              }),
            ),
            v.description('The list of supported languages'),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ glossaries: v.array(MultilingualGlossarySchema) }))),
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
    .input(v.object({ glossary_id: v.string() }))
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
    .input(v.object({ glossary_id: v.string() })),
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
      v.object({
        glossary_id: v.string(),
        name: v.optional(GlossaryIdSchema),
        dictionaries: v.optional(
          v.pipe(
            v.array(GlossaryDictionarySchema),
            v.description(
              'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
            ),
          ),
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
      v.object({
        glossary_id: v.string(),
        source_lang: GlossarySourceLanguageSchema,
        target_lang: MultilingualGlossaryTargetLanguageSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          dictionaries: v.pipe(
            v.array(MultilingualGlossaryEntriesSchema),
            v.description(
              'The dictionaries of the glossary, each with its entries in the requested format.',
            ),
          ),
        }),
      ),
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
      v.object({
        glossary_id: v.string(),
        source_lang: v.optional(GlossarySourceLanguageSchema),
        target_lang: v.optional(MultilingualGlossaryTargetLanguageSchema),
        entries: v.optional(GlossaryEntriesSchema),
        entries_format: v.optional(GlossaryEntriesFormatSchema),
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
      v.object({
        glossary_id: v.string(),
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
    .output(v.partial(v.object({ glossaries: v.array(MonolingualGlossarySchema) }))),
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
    .input(v.object({ glossary_id: v.string() }))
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
    .input(v.object({ glossary_id: v.string() })),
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
    .input(v.object({ glossary_id: v.string() })),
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
      v.object({
        text: v.pipe(
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['this is a example sentence to imprve'] })),
          ),
          v.description(
            'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          ),
        ),
        target_lang: v.optional(TargetLanguageWriteSchema),
        writing_style: v.optional(WritingStyleSchema),
        tone: v.optional(WritingToneSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          improvements: v.pipe(
            v.array(
              v.partial(
                v.object({
                  detected_source_language: v.pipe(
                    v.string(),
                    v.description('The language detected in the source text.'),
                    v.metadata({ examples: ['en'] }),
                  ),
                  target_language: v.pipe(
                    v.string(),
                    v.description('The target language specified by the request.'),
                    v.metadata({ examples: ['en-US'] }),
                  ),
                  text: v.pipe(
                    v.string(),
                    v.description('The improved text.'),
                    v.metadata({ examples: ['This is a sample sentence to improve.'] }),
                  ),
                }),
              ),
            ),
            v.minLength(1),
          ),
        }),
      ),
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
      v.object({
        text: v.pipe(
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['this is a example sentence to imprve'] })),
          ),
          v.description(
            'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          ),
        ),
        target_lang: v.optional(TargetLanguageWriteSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          improvements: v.pipe(
            v.array(
              v.partial(
                v.object({
                  detected_source_language: v.pipe(
                    v.string(),
                    v.description('The language detected in the source text.'),
                    v.metadata({ examples: ['en'] }),
                  ),
                  target_language: v.pipe(
                    v.string(),
                    v.description('The target language specified by the request.'),
                    v.metadata({ examples: ['en-US'] }),
                  ),
                  text: v.pipe(
                    v.string(),
                    v.description('The corrected text.'),
                    v.metadata({ examples: ['This is a sample sentence to improve.'] }),
                  ),
                }),
              ),
            ),
            v.minLength(1),
          ),
        }),
      ),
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
    .input(v.object({ type: v.optional(v.optional(v.picklist(['source', 'target']), 'source')) }))
    .output(
      v.array(
        v.object({
          language: v.pipe(
            v.string(),
            v.description('The language code of the given language.'),
            v.metadata({ examples: ['DE'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the language in English.'),
            v.metadata({ examples: ['German'] }),
          ),
          supports_formality: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Denotes formality support in case of a target language listing.'),
              v.metadata({ examples: [true] }),
            ),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ spoken_terms: v.array(SpokenTermsSchema) }))),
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
    .input(v.object({ spoken_terms_id: v.string() }))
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
    .input(v.object({ spoken_terms_id: v.string() })),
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
      v.object({
        spoken_terms_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('New name for the Spoken Terms collection.'),
            v.metadata({ examples: ['Updated Technical Terms'] }),
          ),
        ),
        term_lists: v.optional(
          v.pipe(
            v.array(SpokenTermsListInputSchema),
            v.description('Term lists to merge with existing lists.'),
          ),
        ),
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
    .input(
      v.object({
        spoken_terms_id: v.string(),
        lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
      }),
    )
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
      v.object({
        spoken_terms_id: v.string(),
        lang: v.pipe(
          v.string(),
          v.description('Language code (ISO 639-1) for this term list.'),
          v.metadata({ examples: ['en'] }),
        ),
        entries: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
          ),
          v.metadata({ examples: ['DeepL\nAPI\nwebhook\nintegration'] }),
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
    .input(
      v.object({
        spoken_terms_id: v.string(),
        lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
      }),
    ),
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
      v.array(
        v.object({
          name: v.pipe(
            v.picklist([
              'translate_text',
              'translate_document',
              'glossary',
              'voice',
              'write',
              'style_rules',
              'translation_memory',
            ]),
            v.description('The resource identifier.'),
            v.metadata({ examples: ['translate_text'] }),
          ),
          features: v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.picklist([
                    'formality',
                    'style_rules',
                    'tag_handling',
                    'glossary',
                    'writing_style',
                    'tone',
                    'auto_detection',
                    'transcription',
                    'translated_speech',
                    'spoken_terms',
                    'translation_memory',
                  ]),
                  v.description(
                    'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
                  ),
                ),
                needs_source_support: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
                    ),
                  ),
                ),
                needs_target_support: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent.',
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              'Features supported by this resource. Each feature indicates which languages\nmust support it for the feature to be available — source, target, or both.',
            ),
          ),
        }),
      ),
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
      v.object({
        resource: v.picklist([
          'translate_text',
          'translate_document',
          'glossary',
          'voice',
          'write',
          'style_rules',
          'translation_memory',
        ]),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['beta', 'external'])),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          lang: v.pipe(
            v.string(),
            v.description('The language code (BCP 47).'),
            v.metadata({ examples: ['de'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the language in English.'),
            v.metadata({ examples: ['German'] }),
          ),
          usable_as_source: v.pipe(
            v.boolean(),
            v.description(
              'Whether this language can be used as a source language with the specified resource.',
            ),
          ),
          usable_as_target: v.pipe(
            v.boolean(),
            v.description(
              'Whether this language can be used as a target language with the specified resource.',
            ),
          ),
          status: v.pipe(
            v.picklist(['stable', 'beta', 'early_access']),
            v.description('Availability status of this language.'),
            v.metadata({ examples: ['stable'] }),
          ),
          features: v.pipe(
            v.record(
              v.string(),
              v.object({
                status: v.pipe(
                  v.picklist(['stable', 'beta', 'early_access']),
                  v.description('Availability status of this feature for this language.'),
                ),
              }),
            ),
            v.description(
              'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
            ),
            v.metadata({
              examples: [
                {
                  formality: { status: 'stable' },
                  tag_handling: { status: 'stable' },
                  glossary: { status: 'stable' },
                },
              ],
            }),
          ),
        }),
      ),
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
      v.object({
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          translation_memories: v.array(TranslationMemorySchema),
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of translation memories available.'),
            v.metadata({ examples: [2] }),
          ),
        }),
      ),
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
      v.object({
        source_file: v.object({
          file_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
            ),
            v.metadata({ examples: ['legal.tmx'] }),
          ),
          content_type: v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(127)), 'application/xml'),
            v.description(
              'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
            ),
            v.metadata({ examples: ['application/xml'] }),
          ),
          content_length: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description(
              'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
            ),
            v.metadata({ examples: [1024] }),
          ),
        }),
        parameters: v.optional(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.string(),
                v.description(
                  'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
                ),
                v.metadata({ examples: ['Legal'] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        job_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("The identifier of the import job. Use it to poll the job's status."),
          v.metadata({ examples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'] }),
        ),
        upload_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
          ),
          v.metadata({
            examples: ['https://assets.deepl.com/upload/0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
          }),
        ),
        expires_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
          ),
          v.metadata({ examples: ['2026-08-06T15:34:25.223Z'] }),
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
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(v.object({ translation_memory_id: TranslationMemoryIdSchema }))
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
    .input(v.object({ translation_memory_id: TranslationMemoryIdSchema })),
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
      v.object({
        translation_memory_id: TranslationMemoryIdSchema,
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page_cursor: v.optional(v.string()),
        filter_text: v.optional(v.pipe(v.string(), v.minCodePoints(2))),
        filter_case_sensitive: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.object({
        segments: v.pipe(
          v.array(TranslationMemorySegmentSchema),
          v.description('The segments on this page.'),
        ),
        segment_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
          ),
          v.metadata({ examples: [3542] }),
        ),
        next_page_cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
            ),
            v.metadata({ examples: ['eyJvZmZzZXQiOjUwfQ'] }),
          ),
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
    .input(v.object({ translation_memory_id: TranslationMemoryIdSchema }))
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
      v.object({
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
              '0',
            ),
            v.metadata({ default: 0 }),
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
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          style_profiles: v.array(StyleProfileSchema),
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of style profiles available to the account.'),
            v.metadata({ examples: [2] }),
          ),
        }),
      ),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
          ),
          v.metadata({ examples: ['Legal, German'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
            ),
            v.metadata({ examples: ['Contract wording for the German market.'] }),
          ),
        ),
        industry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
            ),
            v.metadata({ examples: ['Legal'] }),
          ),
        ),
        glossary_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
            ),
            v.metadata({ examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']] }),
          ),
        ),
        style_rule_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
            ),
            v.metadata({ examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']] }),
          ),
        ),
        translation_memory_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
            ),
            v.metadata({ examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']] }),
          ),
        ),
        glossary_priority_order_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
          ),
          v.metadata({ examples: [true] }),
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
    .input(v.object({ style_profile_id: StyleProfileIdSchema }))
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
    .input(v.object({ style_profile_id: StyleProfileIdSchema })),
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
      v.object({
        style_profile_id: StyleProfileIdSchema,
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
            ),
            v.metadata({ examples: ['Legal, German (2026)'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
            ),
            v.metadata({ examples: ['Contract wording for the German market, 2026 revision.'] }),
          ),
        ),
        industry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
            ),
            v.metadata({ examples: ['Legal'] }),
          ),
        ),
        glossary_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
            ),
            v.metadata({ examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']] }),
          ),
        ),
        style_rule_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
            ),
            v.metadata({ examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']] }),
          ),
        ),
        translation_memory_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
            ),
            v.metadata({ examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']] }),
          ),
        ),
        glossary_priority_order_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
            ),
            v.metadata({ examples: [true] }),
          ),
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
      v.object({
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(25),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        detailed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ style_rules: v.array(StyleRuleListSchema) }))),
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
      v.object({
        name: StyleRuleNameSchema,
        language: StyleRuleLanguageSchema,
        configured_rules: v.optional(ConfiguredRulesSchema),
        custom_instructions: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  label: v.pipe(v.string(), v.description('Label for the custom instruction')),
                  prompt: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(300)),
                    v.description('Instruction text'),
                  ),
                  source_language: v.optional(
                    v.pipe(v.string(), v.description('Optional source language code')),
                  ),
                }),
              ),
              v.maxLength(200),
            ),
            v.description('Array of custom instruction objects'),
          ),
        ),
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
    .input(v.object({ style_id: v.string() }))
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
    .input(v.object({ style_id: v.string() })),
  patchV3StyleRulesStyleId: oc
    .route({
      method: 'PATCH',
      path: '/v3/style_rules/{style_id}',
      summary: "Update a style rule list's name",
      description:
        'Rename a style rule list. This does not change its configured rules or custom instructions.',
      successDescription: 'Style rule list updated successfully',
    })
    .input(v.object({ style_id: v.string(), name: v.optional(StyleRuleNameSchema) }))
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
      v.object({
        style_id: v.string(),
        dates_and_times: v.optional(
          v.partial(
            v.object({
              calendar_era: v.pipe(
                v.picklist(['use_bc_and_ad', 'use_bce_and_ce']),
                v.description('Formatting options for Calendar Era'),
              ),
              centuries: v.pipe(
                v.picklist([
                  'spell_out',
                  'use_arabic_numerals',
                  'use_numerals',
                  'use_roman_numerals',
                ]),
                v.description('Formatting options for Centuries'),
              ),
              date_format: v.pipe(
                v.picklist([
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
                ]),
                v.description('Formatting options for Date Format'),
              ),
              dates_in_numerical_form: v.pipe(
                v.picklist([
                  'use_dd_hyphen_mm_hyphen_yyyy',
                  'use_dd_period_mm_period_yyyy',
                  'use_dd_slash_mm_slash_yyyy',
                ]),
                v.description('Formatting options for Dates In Numerical Form'),
              ),
              decades: v.pipe(
                v.picklist([
                  'spell_out',
                  'use_apostrophe_yy',
                  'use_yy_for_20th_century_but_yyyy_for_other_centuries',
                  'use_yy_without_apostrophe',
                  'use_yyyy',
                ]),
                v.description('Formatting options for Decades'),
              ),
              hours_minutes_seconds_separator: v.pipe(
                v.picklist(['use_colon', 'use_period']),
                v.description('Formatting options for Hours Minutes Seconds Separator'),
              ),
              hours_minutes_separator: v.pipe(
                v.picklist([
                  'use_colon_without_spaces',
                  'use_letter_h_with_regular_space_on_either_side',
                  'use_letter_h_without_spaces',
                ]),
                v.description('Formatting options for Hours Minutes Separator'),
              ),
              midnight_in_numerals: v.pipe(
                v.picklist(['use_00_00', 'use_24_00']),
                v.description('Formatting options for Midnight In Numerals'),
              ),
              single_digit_days_and_months: v.pipe(
                v.picklist(['do_not_use_leading_zero', 'use_leading_zero']),
                v.description('Formatting options for Single Digit Days And Months'),
              ),
              single_digit_hours: v.pipe(
                v.picklist(['do_not_use_leading_zero', 'use_leading_zero']),
                v.description('Formatting options for Single Digit Hours'),
              ),
              time_format: v.pipe(
                v.picklist([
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
                ]),
                v.description('Formatting options for Time Format'),
              ),
              writing_dates: v.pipe(
                v.picklist(['use_dd_space_spelled_out_month_space_yyyy', 'use_numerals']),
                v.description('Formatting options for Writing Dates'),
              ),
              years: v.pipe(
                v.picklist([
                  'use_apostrophe_yy',
                  'use_common_era',
                  'use_japanese_imperial_era',
                  'use_yyyy',
                ]),
                v.description('Formatting options for Years'),
              ),
            }),
          ),
        ),
        formatting: v.optional(
          v.partial(
            v.object({
              email_address_format: v.pipe(
                v.picklist([
                  'place_domain_in_parentheses',
                  'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets',
                  'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side',
                  'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side',
                  'replace_at_symbol_with_english_word_at_with_space_on_either_side',
                  'use_standard_format',
                ]),
                v.description('Formatting options for Email Address Format'),
              ),
              phone_number_country_code_format: v.pipe(
                v.picklist(['use_00_before_country_code', 'use_plus_sign_before_country_code']),
                v.description('Formatting options for Phone Number Country Code Format'),
              ),
              phone_number_format: v.pipe(
                v.picklist([
                  'do_not_use_spaces',
                  'do_not_use_spaces_or_special_characters_between_digits_of_phone_number',
                  'keep_original_format',
                  'place_area_code_in_parentheses_followed_by_space',
                  'separate_area_code_and_phone_number_with_slash',
                  'separate_area_code_and_phone_number_with_space',
                  'separate_country_code_area_code_local_prefix_and_last_four_digits_with_hyphens',
                  'separate_country_code_area_code_local_prefix_and_last_four_digits_with_periods',
                  'separate_country_code_area_code_local_prefix_and_last_four_digits_with_spaces',
                  'use_north_american_numbering_plan_format',
                  'use_space_after_country_code',
                ]),
                v.description('Formatting options for Phone Number Format'),
              ),
              space_between_arabic_numerals_and_unit: v.pipe(
                v.literal('do_not_use'),
                v.description('Formatting options for Space Between Arabic Numerals And Unit'),
              ),
              space_between_chinese_and_english: v.pipe(
                v.literal('do_not_use'),
                v.description('Formatting options for Space Between Chinese And English'),
              ),
              space_between_chinese_characters_and_arabic_numerals: v.pipe(
                v.literal('do_not_use'),
                v.description(
                  'Formatting options for Space Between Chinese Characters And Arabic Numerals',
                ),
              ),
            }),
          ),
        ),
        numbers: v.optional(
          v.partial(
            v.object({
              approximate_numbers: v.pipe(
                v.literal('use_kanji_numbers'),
                v.description('Formatting options for Approximate Numbers'),
              ),
              currency_format: v.pipe(
                v.picklist([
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
                ]),
                v.description('Formatting options for Currency Format'),
              ),
              decimal_numbers_less_than_one: v.pipe(
                v.literal('always_use_0_before_decimal_separator'),
                v.description('Formatting options for Decimal Numbers Less Than One'),
              ),
              decimal_separator: v.pipe(
                v.picklist([
                  'use_comma_and_do_not_use_thousands_separator',
                  'use_comma_as_decimal_separator',
                  'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations',
                  'use_period_and_do_not_use_thousands_separator',
                  'use_period_as_decimal_separator',
                ]),
                v.description('Formatting options for Decimal Separator'),
              ),
              dimensions_separator: v.pipe(
                v.picklist([
                  'use_multiplication_sign_between_dimensions_with_space_on_either_side',
                  'use_multiplication_sign_between_dimensions_without_space_on_either_side',
                  'use_x_between_dimensions_with_space_on_either_side',
                  'use_x_between_dimensions_without_space_on_either_side',
                ]),
                v.description('Formatting options for Dimensions Separator'),
              ),
              equation_formula_reference: v.pipe(
                v.literal(
                  'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text',
                ),
                v.description('Formatting options for Equation Formula Reference'),
              ),
              kanji_numbers: v.pipe(
                v.literal(
                  'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings',
                ),
                v.description('Formatting options for Kanji Numbers'),
              ),
              large_number_format: v.pipe(
                v.picklist([
                  'always_use_arabic_numerals',
                  'spell_out_large_numbers',
                  'use_abbreviations_for_large_numbers',
                  'use_chinese_characters_for_ten_thousands_and_hundred_millions',
                  'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years',
                  'use_kanji_for_trillions_hundred_millions_and_ten_thousands',
                  'use_korean_words_만_억_조_with_space',
                  'use_korean_words_만_억_조_without_space',
                ]),
                v.description('Formatting options for Large Number Format'),
              ),
              large_sums_of_money: v.pipe(
                v.picklist([
                  'spell_out_italian_words_milione_and_miliardo',
                  'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo',
                ]),
                v.description('Formatting options for Large Sums Of Money'),
              ),
              large_sums_of_money_format: v.pipe(
                v.picklist([
                  'use_amount_followed_by_abbreviation_for_million_or_billion_without_space',
                  'use_amount_followed_by_space_then_abbreviation_for_million_or_billion',
                  'use_amount_followed_by_space_then_english_word_million_or_billion',
                ]),
                v.description('Formatting options for Large Sums Of Money Format'),
              ),
              list_of_measurements_with_units: v.pipe(
                v.literal('repeat_unit_for_each_measurement_in_list'),
                v.description('Formatting options for List Of Measurements With Units'),
              ),
              mathematical_expression_spacing: v.pipe(
                v.literal('use_space_between_elements_of_mathematical_expression_or_equation'),
                v.description('Formatting options for Mathematical Expression Spacing'),
              ),
              number_format: v.pipe(
                v.literal(
                  'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator',
                ),
                v.description('Formatting options for Number Format'),
              ),
              number_separator: v.pipe(
                v.picklist([
                  'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value',
                  'use_chinese_comma_to_separate_numbers_in_abbreviations',
                ]),
                v.description('Formatting options for Number Separator'),
              ),
              numbers_of_5_digits_or_more: v.pipe(
                v.picklist([
                  'use_comma_as_decimal_separator_and_period_as_thousands_separator',
                  'use_comma_as_decimal_separator_and_space_as_thousands_separator',
                  'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
                  'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
                  'use_period_as_decimal_separator_and_comma_as_thousands_separator',
                  'use_period_as_decimal_separator_and_space_as_thousands_separator',
                ]),
                v.description('Formatting options for Numbers Of 5 Digits Or More'),
              ),
              numbers_up_to_4_digits: v.pipe(
                v.picklist([
                  'use_comma_as_decimal_separator_and_period_as_thousands_separator',
                  'use_comma_as_decimal_separator_and_space_as_thousands_separator',
                  'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
                  'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
                  'use_period_as_decimal_separator_and_comma_as_thousands_separator',
                  'use_period_as_decimal_separator_and_space_as_thousands_separator',
                ]),
                v.description('Formatting options for Numbers Up To 4 Digits'),
              ),
              percentage_format: v.pipe(
                v.picklist([
                  'use_arabic_numerals_followed_by_percent_symbol_without_space',
                  'use_chinese_numbers_followed_by_chinese_word_百分之',
                  'use_numerals_followed_by_full_width_percent_symbol_without_space',
                  'use_numerals_followed_by_japanese_word_パーセント_without_space',
                  'use_numerals_followed_by_korean_word_퍼센트',
                  'use_numerals_followed_by_percent_symbol',
                  'use_numerals_followed_by_space_then_german_word_prozent',
                  'use_numerals_followed_by_space_then_half_width_percent_symbol',
                  'use_numerals_followed_by_space_then_italian_word_per_cento',
                  'use_numerals_followed_by_space_then_italian_word_percento',
                  'use_numerals_followed_by_space_then_korean_word_퍼센트',
                  'use_numerals_followed_by_space_then_percent_symbol',
                  'use_numerals_followed_by_space_then_spell_out_per_cent',
                  'use_numerals_followed_by_space_then_spell_out_percent',
                  'use_spanish_word_por_cien',
                  'use_spanish_word_por_ciento',
                ]),
                v.description('Formatting options for Percentage Format'),
              ),
              reference_to_symbol: v.pipe(
                v.literal('spell_out_symbol_name_followed_by_symbol_in_parentheses'),
                v.description('Formatting options for Reference To Symbol'),
              ),
              spelling_out_units: v.pipe(
                v.picklist([
                  'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral',
                  'always_abbreviate_units_of_measure',
                  'always_spell_out_units_of_measure',
                  'spell_out_units_in_korean',
                  'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral',
                  'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji',
                  'use_si_symbols',
                  'use_unit_symbols',
                ]),
                v.description('Formatting options for Spelling Out Units'),
              ),
              temperature_format: v.pipe(
                v.picklist([
                  'spell_out_unit',
                  'spell_out_unit_followed_by_numerals_then_korean_word_도',
                  'use_arabic_numerals_followed_by_space_then_spell_out_unit',
                  'use_arabic_numerals_followed_by_unit_symbol_without_space',
                  'use_arabic_numerals_then_spell_out_unit',
                  'use_chinese_numbers_then_spell_out_unit',
                  'use_italian_word_grado_and_do_not_specify_temperature_scale',
                  'use_numerals_followed_by_japanese_word_度_without_space',
                  'use_numerals_followed_by_korean_word_도',
                  'use_numerals_followed_by_space_then_spell_out_unit',
                  'use_numerals_followed_by_space_then_unit_symbol',
                  'use_numerals_followed_by_unit_symbol_without_space',
                  'use_spanish_word_grado_and_do_not_specify_temperature_scale',
                ]),
                v.description('Formatting options for Temperature Format'),
              ),
              thousands_separator: v.pipe(
                v.picklist([
                  'do_not_use',
                  'do_not_use_thousands_separator',
                  'use_comma',
                  'use_comma_to_separate_large_numbers_into_units_of_three',
                  'use_period',
                  'use_period_as_thousands_separator',
                  'use_space',
                  'use_space_as_thousands_separator',
                  'use_space_to_separate_large_numbers_into_units_of_three',
                  'use_straight_apostrophe_as_thousands_separator',
                ]),
                v.description('Formatting options for Thousands Separator'),
              ),
              units_of_measure_spacing: v.pipe(
                v.picklist([
                  'do_not_use_space_between_numeral_and_unit_of_measure',
                  'use_space_between_numeral_and_unit_of_measure',
                ]),
                v.description('Formatting options for Units Of Measure Spacing'),
              ),
              use_of_hiragana_and_kanji: v.pipe(
                v.literal(
                  'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers',
                ),
                v.description('Formatting options for Use Of Hiragana And Kanji'),
              ),
              writing_numbers: v.pipe(
                v.picklist([
                  'always_use_kanji_numbers',
                  'use_arabic_numerals',
                  'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
                  'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
                ]),
                v.description('Formatting options for Writing Numbers'),
              ),
              zero_format: v.pipe(
                v.picklist([
                  'use_chinese_word_〇_for_numbering',
                  'use_chinese_word_零_for_measurement',
                ]),
                v.description('Formatting options for Zero Format'),
              ),
            }),
          ),
        ),
        punctuation: v.optional(
          v.partial(
            v.object({
              abbreviations: v.pipe(
                v.picklist([
                  'do_not_separate_abbreviated_words',
                  'separate_each_abbreviated_word_with_period_and_space',
                  'separate_each_abbreviated_word_with_period_without_space',
                  'separate_each_abbreviated_word_with_space_without_period',
                ]),
                v.description('Formatting options for Abbreviations'),
              ),
              acronyms: v.pipe(
                v.literal('do_not_use_periods'),
                v.description('Formatting options for Acronyms'),
              ),
              ampersand_abbreviation_spacing: v.pipe(
                v.picklist([
                  'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
                  'use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
                ]),
                v.description('Formatting options for Ampersand Abbreviation Spacing'),
              ),
              ampersand_usage: v.pipe(
                v.picklist([
                  'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
                  'use_full_width_ampersand',
                  'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
                  'use_half_width_ampersand',
                ]),
                v.description('Formatting options for Ampersand Usage'),
              ),
              apostrophe: v.pipe(
                v.picklist(['use_curly_apostrophes', 'use_straight_apostrophes']),
                v.description('Formatting options for Apostrophe'),
              ),
              bracket: v.pipe(
                v.picklist([
                  'use_hexagonal_brackets',
                  'use_lenticular_brackets',
                  'use_parentheses',
                  'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period',
                ]),
                v.description('Formatting options for Bracket'),
              ),
              chinese_mixed_with_english: v.pipe(
                v.picklist([
                  'do_not_place_english_in_quotation_marks',
                  'place_english_in_quotation_marks',
                ]),
                v.description('Formatting options for Chinese Mixed With English'),
              ),
              colon: v.pipe(
                v.picklist(['use_full_width_colon', 'use_half_width_colon']),
                v.description('Formatting options for Colon'),
              ),
              colon_between_hours_and_minutes_or_chapters_and_verses: v.pipe(
                v.literal('do_not_use_space_before_or_after_colon'),
                v.description(
                  'Formatting options for Colon Between Hours And Minutes Or Chapters And Verses',
                ),
              ),
              colon_in_heading: v.pipe(
                v.literal('use_space_after_colon_not_before'),
                v.description('Formatting options for Colon In Heading'),
              ),
              colon_to_replace_versus_or_to: v.pipe(
                v.literal('do_not_use_space_before_or_after_colon'),
                v.description('Formatting options for Colon To Replace Versus Or To'),
              ),
              comma_after_conjunctive_adverbs: v.pipe(
                v.picklist(['do_not_use', 'use']),
                v.description('Formatting options for Comma After Conjunctive Adverbs'),
              ),
              comma_after_i_e_and_e_g: v.pipe(
                v.picklist(['do_not_use', 'use']),
                v.description('Formatting options for Comma After I E And E G'),
              ),
              comma_after_short_introductory_phrase: v.pipe(
                v.picklist(['do_not_use', 'use']),
                v.description('Formatting options for Comma After Short Introductory Phrase'),
              ),
              comma_and_semicolon: v.pipe(
                v.picklist(['use_comma_between_clauses', 'use_semicolon_between_clauses']),
                v.description('Formatting options for Comma And Semicolon'),
              ),
              corner_bracket_and_periods: v.pipe(
                v.literal('add_period_after_closing_corner_bracket_at_end_of_sentence'),
                v.description('Formatting options for Corner Bracket And Periods'),
              ),
              corner_brackets_and_periods: v.pipe(
                v.literal(
                  'do_not_add_period_before_closing_corner_bracket_when_sentence_continues',
                ),
                v.description('Formatting options for Corner Brackets And Periods'),
              ),
              dash: v.pipe(
                v.picklist(['use_em_dash', 'use_hyphen', 'use_tilde']),
                v.description('Formatting options for Dash'),
              ),
              ellipsis: v.pipe(
                v.picklist([
                  'use_ellipsis_character',
                  'use_one_ellipsis_character',
                  'use_six_dots_at_the_bottom',
                  'use_six_dots_in_the_center',
                  'use_three_dots_at_the_bottom',
                  'use_three_dots_in_the_center',
                  'use_three_ellipsis_characters',
                  'use_three_periods',
                  'use_three_periods_without_spaces',
                  'use_three_spaced_periods',
                  'use_two_ellipsis_characters',
                ]),
                v.description('Formatting options for Ellipsis'),
              ),
              em_dash: v.pipe(
                v.literal('use_double_em_dash'),
                v.description('Formatting options for Em Dash'),
              ),
              emphasis: v.pipe(
                v.literal('use_double_corner_brackets'),
                v.description('Formatting options for Emphasis'),
              ),
              exclamation_marks: v.pipe(
                v.literal('do_not_use'),
                v.description('Formatting options for Exclamation Marks'),
              ),
              explanatory_note_indicator: v.pipe(
                v.picklist(['use_double_em_dash', 'use_parentheses']),
                v.description('Formatting options for Explanatory Note Indicator'),
              ),
              full_sentence_in_round_brackets: v.pipe(
                v.literal('add_period_before_closing_round_bracket'),
                v.description('Formatting options for Full Sentence In Round Brackets'),
              ),
              highlighting_specific_expressions: v.pipe(
                v.picklist([
                  'use_single_curly_quotation_marks',
                  'use_single_straight_quotation_marks',
                ]),
                v.description('Formatting options for Highlighting Specific Expressions'),
              ),
              japanese_reference_materials: v.pipe(
                v.literal('use_double_corner_brackets'),
                v.description('Formatting options for Japanese Reference Materials'),
              ),
              parentheses_for_supplementary_information: v.pipe(
                v.literal('use_parentheses_without_space_on_either_side'),
                v.description('Formatting options for Parentheses For Supplementary Information'),
              ),
              passage_of_time_and_movement_between_locations: v.pipe(
                v.literal('use_double_em_dash'),
                v.description(
                  'Formatting options for Passage Of Time And Movement Between Locations',
                ),
              ),
              periods_and_commas: v.pipe(
                v.picklist([
                  'use_full_width_japanese_periods_and_full_width_japanese_commas',
                  'use_full_width_japanese_periods_and_full_width_non_japanese_commas',
                  'use_full_width_non_japanese_periods_and_full_width_japanese_commas',
                  'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas',
                ]),
                v.description('Formatting options for Periods And Commas'),
              ),
              periods_in_academic_degrees: v.pipe(
                v.picklist(['do_not_use', 'use']),
                v.description('Formatting options for Periods In Academic Degrees'),
              ),
              periods_in_direct_quotes: v.pipe(
                v.picklist(['do_not_use', 'use']),
                v.description('Formatting options for Periods In Direct Quotes'),
              ),
              periods_in_uppercase_initialisms_and_acronyms: v.pipe(
                v.literal('do_not_use'),
                v.description(
                  'Formatting options for Periods In Uppercase Initialisms And Acronyms',
                ),
              ),
              plus_sign_usage: v.pipe(
                v.literal(
                  'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun',
                ),
                v.description('Formatting options for Plus Sign Usage'),
              ),
              possessives_of_proper_names_ending_in_s_style: v.pipe(
                v.picklist(['add_apostrophe_only', 'add_apostrophe_s']),
                v.description(
                  'Formatting options for Possessives Of Proper Names Ending In S Style',
                ),
              ),
              quotation_mark: v.pipe(
                v.picklist([
                  'use_curly_quotation_marks',
                  'use_double_curly_quotation_marks',
                  'use_double_straight_quotation_marks',
                  'use_guillemets',
                  'use_straight_quotation_marks',
                ]),
                v.description('Formatting options for Quotation Mark'),
              ),
              quotation_mark_and_apostrophe: v.pipe(
                v.picklist([
                  'use_curly_quotation_marks_and_apostrophes',
                  'use_double_and_single_curly_quotation_marks_and_curly_apostrophes',
                  'use_double_and_single_straight_quotation_marks_and_straight_apostrophes',
                  'use_guillemets_and_curly_apostrophes',
                  'use_guillemets_and_straight_apostrophes',
                  'use_straight_quotation_marks_and_apostrophes',
                ]),
                v.description('Formatting options for Quotation Mark And Apostrophe'),
              ),
              quotation_style: v.pipe(
                v.picklist([
                  'use_corner_brackets_for_primary_quotations_and_double_corner_brackets_for_secondary_quotations',
                  'use_double_curly_quotation_marks_for_primary_quotations_and_single_curly_quotation_marks_for_secondary_quotations',
                  'use_double_curly_quotation_marks_for_primary_quotations_then_alternate_with_single_curly_quotation_marks_for_nested_quotations',
                  'use_double_german_quotation_marks_for_primary_quotations_and_single_german_quotation_marks_for_secondary_quotations',
                  'use_double_quotation_marks_for_primary_quotations_and_single_quotation_marks_for_secondary_quotations',
                  'use_double_straight_quotation_marks_for_primary_quotations_and_single_straight_quotation_marks_for_secondary_quotations',
                  'use_double_straight_quotation_marks_for_primary_quotations_then_alternate_with_single_straight_quotation_marks_for_nested_quotations',
                  'use_guillemets_for_primary_quotations_and_double_curly_quotation_marks_for_secondary_quotations',
                  'use_guillemets_for_primary_quotations_and_double_straight_quotation_marks_for_secondary_quotations',
                  'use_guillemets_for_primary_quotations_and_single_guillemets_for_secondary_quotations',
                  'use_guillemets_for_primary_quotations_double_curly_quotation_marks_for_secondary_quotations_and_single_curly_quotation_marks_for_further_nested_quotations',
                  'use_reversed_guillemets_for_primary_quotations_and_single_reversed_guillemets_for_secondary_quotations',
                  'use_single_quotation_marks_for_primary_quotations_and_double_quotation_marks_for_secondary_quotations',
                ]),
                v.description('Formatting options for Quotation Style'),
              ),
              range_indicator: v.pipe(
                v.picklist([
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
                ]),
                v.description('Formatting options for Range Indicator'),
              ),
              related_phrases_indicator: v.pipe(
                v.picklist(['use_comma', 'use_hyphen', 'use_middle_dot']),
                v.description('Formatting options for Related Phrases Indicator'),
              ),
              round_brackets: v.pipe(
                v.picklist(['use_full_width_round_brackets', 'use_half_width_round_brackets']),
                v.description('Formatting options for Round Brackets'),
              ),
              salutation: v.pipe(
                v.picklist([
                  'do_not_use_comma_after_salutation_capitalize_following_word',
                  'use_colon_after_salutation',
                  'use_comma_after_salutation',
                  'use_exclamation_mark_after_salutation',
                ]),
                v.description('Formatting options for Salutation'),
              ),
              sentence_break_indicator: v.pipe(
                v.picklist([
                  'use_em_dash_with_space_on_either_side',
                  'use_em_dash_without_space_on_either_side',
                  'use_en_dash_with_space_on_either_side',
                ]),
                v.description('Formatting options for Sentence Break Indicator'),
              ),
              serial_comma: v.pipe(
                v.picklist([
                  'do_not_use',
                  'do_not_use_serial_comma_when_using_chinese_comma',
                  'use',
                  'use_serial_comma_when_using_comma',
                ]),
                v.description('Formatting options for Serial Comma'),
              ),
              setting_off_non_quoted_phrases: v.pipe(
                v.picklist(['use_full_width_quotation_marks', 'use_half_width_quotation_marks']),
                v.description('Formatting options for Setting Off Non Quoted Phrases'),
              ),
              slash: v.pipe(
                v.picklist([
                  'do_not_use_spaces_before_and_after_slashes',
                  'use_spaces_before_and_after_slashes',
                  'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash',
                  'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash',
                ]),
                v.description('Formatting options for Slash'),
              ),
              slash_usage: v.pipe(
                v.literal('do_not_use_slash_to_symbolize_english_word_or'),
                v.description('Formatting options for Slash Usage'),
              ),
              spacing_and_punctuation: v.pipe(
                v.picklist(['do_not_use_space', 'use_regular_space']),
                v.description('Formatting options for Spacing And Punctuation'),
              ),
              text_in_round_brackets_referring_to_previous_sentence: v.pipe(
                v.picklist([
                  'add_period_after_closing_round_bracket',
                  'add_period_before_closing_round_bracket',
                ]),
                v.description(
                  'Formatting options for Text In Round Brackets Referring To Previous Sentence',
                ),
              ),
              text_in_round_brackets_supplementing_preceding_text: v.pipe(
                v.literal('add_period_after_closing_round_bracket'),
                v.description(
                  'Formatting options for Text In Round Brackets Supplementing Preceding Text',
                ),
              ),
              titles_of_books_and_newspapers: v.pipe(
                v.picklist([
                  'use_double_angle_brackets',
                  'use_double_corner_brackets',
                  'use_double_straight_quotation_marks',
                ]),
                v.description('Formatting options for Titles Of Books And Newspapers'),
              ),
              titles_of_creative_works_trade_names_laws_and_regulations: v.pipe(
                v.picklist([
                  'use_single_angle_brackets',
                  'use_single_corner_brackets',
                  'use_single_straight_quotation_marks',
                ]),
                v.description(
                  'Formatting options for Titles Of Creative Works Trade Names Laws And Regulations',
                ),
              ),
              uppercase_acronyms: v.pipe(
                v.picklist(['do_not_use_spaces', 'use_spaces']),
                v.description('Formatting options for Uppercase Acronyms'),
              ),
            }),
          ),
        ),
        spelling_and_grammar: v.optional(
          v.partial(
            v.object({
              abbreviating_french_word_numero: v.pipe(
                v.picklist([
                  'abbreviate_as_n_then_degree_symbol',
                  'abbreviate_as_n_then_o_in_superscript',
                  'abbreviate_as_no',
                ]),
                v.description('Formatting options for Abbreviating French Word Numero'),
              ),
              abbreviation_usage: v.pipe(
                v.picklist([
                  'do_not_use_abbreviations',
                  'do_not_use_abbreviations_unless_necessary',
                  'use_abbreviations',
                  'use_abbreviations_as_needed',
                ]),
                v.description('Formatting options for Abbreviation Usage'),
              ),
              accents_and_cedillas: v.pipe(
                v.picklist([
                  'do_not_use_on_capital_letters',
                  'never_use',
                  'use_even_on_capital_letters',
                ]),
                v.description('Formatting options for Accents And Cedillas'),
              ),
              accents_in_verbs_conjugated_like_french_word_céder: v.pipe(
                v.picklist(['use_acute_accent', 'use_grave_accent']),
                v.description(
                  'Formatting options for Accents In Verbs Conjugated Like French Word Céder',
                ),
              ),
              accents_with_subject_verb_inversion: v.pipe(
                v.picklist(['use_acute_accent', 'use_grave_accent']),
                v.description('Formatting options for Accents With Subject Verb Inversion'),
              ),
              active_passive_voice: v.pipe(
                v.picklist([
                  'use_active_voice_if_subject_is_prominent_and_agent_is_clear',
                  'use_active_voice_to_describe_operations_with_user_as_subject',
                  'use_active_voice_unless_agent_is_unknown_or_irrelevant',
                  'use_passive_voice_as_needed',
                  'use_passive_voice_for_automatic_operations_from_user_perspective',
                  'use_passive_voice_if_agent_is_unknown_or_irrelevant',
                ]),
                v.description('Formatting options for Active Passive Voice'),
              ),
              all_caps: v.pipe(
                v.picklist([
                  'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns',
                  'do_not_use_all_caps_except_for_acronyms_or_brand_names',
                ]),
                v.description('Formatting options for All Caps'),
              ),
              complete_sentences: v.pipe(
                v.literal('always_write_complete_sentences'),
                v.description('Formatting options for Complete Sentences'),
              ),
              compound_nouns: v.pipe(
                v.picklist(['write_as_one_word', 'write_with_hyphen']),
                v.description('Formatting options for Compound Nouns'),
              ),
              conjunctions: v.pipe(
                v.literal('never_start_sentence_with_coordinating_conjunction'),
                v.description('Formatting options for Conjunctions'),
              ),
              contractions: v.pipe(
                v.picklist([
                  'do_not_use_contractions',
                  'use_contractions',
                  'use_contractions_but_avoid_negative_contractions',
                ]),
                v.description('Formatting options for Contractions'),
              ),
              established_loanwords: v.pipe(
                v.picklist(['use_as_is', 'use_native_or_sino_korean_equivalents']),
                v.description('Formatting options for Established Loanwords'),
              ),
              eszett: v.pipe(
                v.literal('replace_eszett_with_ss'),
                v.description('Formatting options for Eszett'),
              ),
              foreign_word_translation: v.pipe(
                v.picklist([
                  'use_equivalent_expressions_in_chinese',
                  'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names',
                  'use_literal_translation',
                  'use_localized_names_for_brands_with_official_chinese_translations',
                  'use_mixture_of_transliteration_and_translation',
                  'use_transliteration',
                ]),
                v.description('Formatting options for Foreign Word Translation'),
              ),
              french_verbs_ending_in_eler_and_eter: v.pipe(
                v.picklist([
                  'transcribe_open_e_sound_by_doubling_next_consonant',
                  'transcribe_open_e_sound_with_grave_accent',
                ]),
                v.description('Formatting options for French Verbs Ending In Eler And Eter'),
              ),
              i_and_u_with_circumflex_accents: v.pipe(
                v.picklist([
                  'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones',
                  'use_circumflex_accents',
                ]),
                v.description('Formatting options for I And U With Circumflex Accents'),
              ),
              informal_address_pronouns: v.pipe(
                v.picklist([
                  'capitalize_informal_address_pronouns',
                  'do_not_capitalize_informal_address_pronouns',
                ]),
                v.description('Formatting options for Informal Address Pronouns'),
              ),
              latin_abbreviations: v.pipe(
                v.literal('do_not_use_latin_abbreviations'),
                v.description('Formatting options for Latin Abbreviations'),
              ),
              passive_voice: v.pipe(
                v.literal('avoid_passive_voice_when_agent_is_known'),
                v.description('Formatting options for Passive Voice'),
              ),
              past_participle_of_french_word_laisser_followed_by_infinitive: v.pipe(
                v.picklist([
                  'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb',
                  'use_invariable_form_french_word_laissé',
                ]),
                v.description(
                  'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
                ),
              ),
              personal_titles: v.pipe(
                v.picklist(['abbreviate', 'do_not_abbreviate']),
                v.description('Formatting options for Personal Titles'),
              ),
              pluralizing_foreign_words: v.pipe(
                v.picklist(['use_french_spelling_rules', 'use_original_language_spelling']),
                v.description('Formatting options for Pluralizing Foreign Words'),
              ),
              quotation_modification: v.pipe(
                v.picklist([
                  'do_not_modify_text_in_quotation_marks',
                  'modify_text_in_quotation_marks_according_to_custom_rules',
                ]),
                v.description('Formatting options for Quotation Modification'),
              ),
              spanish_word_solo: v.pipe(
                v.picklist(['never_use_acute_accent', 'use_acute_accent_when_used_as_adverb']),
                v.description('Formatting options for Spanish Word Solo'),
              ),
              special_characters: v.pipe(
                v.literal('never_use_symbols'),
                v.description('Formatting options for Special Characters'),
              ),
              spelled_out_numbers: v.pipe(
                v.picklist([
                  'use_hyphens',
                  'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et',
                ]),
                v.description('Formatting options for Spelled Out Numbers'),
              ),
              umlauts: v.pipe(
                v.literal('replace_umlauts_with_ae_oe_ue'),
                v.description('Formatting options for Umlauts'),
              ),
              unestablished_loanwords: v.pipe(
                v.picklist([
                  'paraphrase_in_korean',
                  'use_as_is',
                  'use_as_is_with_explanation_in_parentheses',
                ]),
                v.description('Formatting options for Unestablished Loanwords'),
              ),
            }),
          ),
        ),
        style_and_tone: v.optional(
          v.partial(
            v.object({
              abbreviations: v.pipe(
                v.picklist([
                  'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily',
                  'use_abbreviations_and_symbols',
                ]),
                v.description('Formatting options for Abbreviations'),
              ),
              addressing_non_binary_people: v.pipe(
                v.picklist(['use_spanish_word_elle', 'use_spanish_word_ellx']),
                v.description('Formatting options for Addressing Non Binary People'),
              ),
              addressing_the_reader: v.pipe(
                v.picklist([
                  'use_formal_french_word_vous',
                  'use_formal_italian_word_lei',
                  'use_informal_french_word_tu',
                  'use_informal_italian_word_tu',
                ]),
                v.description('Formatting options for Addressing The Reader'),
              ),
              anglicisms: v.pipe(
                v.literal('avoid_anglicisms_when_there_is_a_french_equivalent'),
                v.description('Formatting options for Anglicisms'),
              ),
              binary_representation_of_gender: v.pipe(
                v.picklist([
                  'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used',
                  'replace_binary_representations_of_gender_with_gender_neutral_language',
                  'use_neutral_pronouns',
                ]),
                v.description('Formatting options for Binary Representation Of Gender'),
              ),
              complex_sentences: v.pipe(
                v.literal('avoid_unnecessarily_complex_sentences'),
                v.description('Formatting options for Complex Sentences'),
              ),
              country_names: v.pipe(
                v.picklist(['use_long_form', 'use_short_form']),
                v.description('Formatting options for Country Names'),
              ),
              declarative_endings: v.pipe(
                v.picklist([
                  'mix_hapsho_and_haeyo_styles',
                  'use_hae_style',
                  'use_haeyo_style',
                  'use_hapsho_style',
                  'use_hara_style',
                ]),
                v.description('Formatting options for Declarative Endings'),
              ),
              default_first_person_pronoun: v.pipe(
                v.picklist([
                  'do_not_use_first_person_pronouns',
                  'omit_first_person_subject_when_clear_from_context',
                  'use_first_person_pronouns',
                ]),
                v.description('Formatting options for Default First Person Pronoun'),
              ),
              default_second_person_pronoun: v.pipe(
                v.picklist(['do_not_use_second_person_pronouns', 'use_second_person_pronouns']),
                v.description('Formatting options for Default Second Person Pronoun'),
              ),
              directional_language: v.pipe(
                v.literal('do_not_use_directional_language'),
                v.description('Formatting options for Directional Language'),
              ),
              double_negatives: v.pipe(
                v.picklist(['do_not_use_double_negatives', 'use_double_negatives']),
                v.description('Formatting options for Double Negatives'),
              ),
              formality: v.pipe(
                v.picklist(['use_casual_tone', 'use_formal_tone']),
                v.description('Formatting options for Formality'),
              ),
              gender_neutral_language_readability: v.pipe(
                v.literal(
                  'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability',
                ),
                v.description('Formatting options for Gender Neutral Language Readability'),
              ),
              gender_unspecified: v.pipe(
                v.picklist([
                  'use_both_masculine_and_feminine_forms',
                  'use_gender_neutral_terms',
                  'use_masculine_form_only',
                  'use_middle_dots',
                  'use_parentheses',
                  'use_periods',
                ]),
                v.description('Formatting options for Gender Unspecified'),
              ),
              gender_unspecified_or_mixed: v.pipe(
                v.picklist([
                  'use_both_feminine_and_masculine_forms',
                  'use_feminine_form_only',
                  'use_inclusive_nouns_and_adjectives',
                  'use_masculine_form_only',
                  'use_neutral_nouns_and_adjectives',
                ]),
                v.description('Formatting options for Gender Unspecified Or Mixed'),
              ),
              idioms_colloquialisms_and_culture_specific_references: v.pipe(
                v.literal('do_not_use'),
                v.description(
                  'Formatting options for Idioms Colloquialisms And Culture Specific References',
                ),
              ),
              inflected_words_masculine_noun_agreement: v.pipe(
                v.literal('place_masculine_nouns_closest_to_inflected_words'),
                v.description('Formatting options for Inflected Words Masculine Noun Agreement'),
              ),
              instructions_style: v.pipe(
                v.picklist([
                  'use_imperative',
                  'use_indicative',
                  'use_infinitive',
                  'use_modal_verbs',
                  'use_passive_voice',
                ]),
                v.description('Formatting options for Instructions Style'),
              ),
              mixing_styles: v.pipe(
                v.literal('do_not_mix_desu_masu_style_and_dearu_style'),
                v.description('Formatting options for Mixing Styles'),
              ),
              modal_verbs: v.pipe(
                v.literal('avoid_modal_verbs'),
                v.description('Formatting options for Modal Verbs'),
              ),
              personal_vs_impersonal_style: v.pipe(
                v.picklist(['use_impersonal_style', 'use_personal_style']),
                v.description('Formatting options for Personal Vs Impersonal Style'),
              ),
              positive_vs_negative_language: v.pipe(
                v.literal('use_positive_language'),
                v.description('Formatting options for Positive Vs Negative Language'),
              ),
              proximity_agreement: v.pipe(
                v.literal('use'),
                v.description('Formatting options for Proximity Agreement'),
              ),
              reader_action_required: v.pipe(
                v.literal('use_you_must_when_action_is_required_from_reader'),
                v.description('Formatting options for Reader Action Required'),
              ),
              redundant_introductory_phrases: v.pipe(
                v.picklist([
                  'avoid_redundant_introductory_phrases',
                  'do_not_use_redundant_phrases_that_refer_to_current_text',
                ]),
                v.description('Formatting options for Redundant Introductory Phrases'),
              ),
              redundant_phrases: v.pipe(
                v.picklist([
                  'avoid_relativizing_and_redundant_phrases',
                  'do_not_use_redundant_phrases',
                ]),
                v.description('Formatting options for Redundant Phrases'),
              ),
              referring_to_non_binary_people: v.pipe(
                v.literal('use_the_singular_and_plural_schwa'),
                v.description('Formatting options for Referring To Non Binary People'),
              ),
              short_vs_long_words: v.pipe(
                v.literal('use_short_words'),
                v.description('Formatting options for Short Vs Long Words'),
              ),
              simple_words_and_sentences: v.pipe(
                v.literal(
                  'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech',
                ),
                v.description('Formatting options for Simple Words And Sentences'),
              ),
              text_position_references: v.pipe(
                v.literal(
                  'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead',
                ),
                v.description('Formatting options for Text Position References'),
              ),
              tone: v.pipe(
                v.picklist([
                  'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability',
                  'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression',
                ]),
                v.description('Formatting options for Tone'),
              ),
              verbal_vs_nominal_style: v.pipe(
                v.picklist(['use_nominal_style', 'use_verbal_style']),
                v.description('Formatting options for Verbal Vs Nominal Style'),
              ),
            }),
          ),
        ),
        vocabulary: v.optional(
          v.partial(
            v.object({
              abbreviations: v.pipe(
                v.literal('write_original_term_then_abbreviation_and_explanation'),
                v.description('Formatting options for Abbreviations'),
              ),
              loanwords: v.pipe(
                v.picklist([
                  'add_explanation_to_loanword_if_difficult_to_rephrase',
                  'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible',
                  'rephrase_loanword_with_another_expression_if_not_established',
                  'use_loanword_as_is_if_well_established',
                ]),
                v.description('Formatting options for Loanwords'),
              ),
            }),
          ),
        ),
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
      v.object({
        style_id: v.string(),
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Label for the custom instruction'),
        ),
        prompt: v.pipe(v.pipe(v.string(), v.maxCodePoints(300)), v.description('Instruction text')),
        source_language: v.optional(
          v.pipe(v.string(), v.description('Optional source language code')),
        ),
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
    .input(v.object({ style_id: v.string(), instruction_id: v.string() }))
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
      v.object({
        style_id: v.string(),
        instruction_id: v.string(),
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Updated label for the custom instruction'),
        ),
        prompt: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('Updated instruction text'),
        ),
        source_language: v.optional(
          v.pipe(v.string(), v.description('Optional source language code')),
        ),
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
    .input(v.object({ style_id: v.string(), instruction_id: v.string() })),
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
    .input(v.object({ token: v.string() }))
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
      v.object({
        message_format: v.optional(VoiceMessageFormatSchema),
        source_media_content_type: VoiceSourceMediaContentTypeSchema,
        source_language: v.optional(VoiceSourceLanguageSchema),
        source_language_mode: v.optional(VoiceSourceLanguageModeSchema),
        target_languages: v.optional(VoiceTargetLanguagesSchema),
        target_media_languages: v.optional(VoiceTargetMediaLanguagesSchema),
        target_media_content_type: v.optional(VoiceTargetMediaContentTypeSchema),
        target_media_voice: v.optional(VoiceTargetMediaVoiceSchema),
        spoken_terms_id: v.optional(SpokenTermsIdSchema),
        glossary_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
            ),
            v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
          ),
        ),
        glossary_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
              ),
            ),
            v.description(
              "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
            ),
          ),
        ),
        formality: v.optional(VoiceFormalitySchema),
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
      v.object({
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('signed_url')),
          ),
        ),
        source_file: JobSourceFileRequestSchema,
        parameters: v.optional(VoiceTranslateJobParametersRequestSchema),
        targets: v.pipe(
          v.pipe(v.array(VoiceTranslateJobTargetRequestSchema), v.minLength(1)),
          v.description('One or more translation targets. Each target produces a separate result.'),
        ),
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
      v.object({
        job_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('signed_url')),
          ),
        ),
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
    .input(
      v.object({
        job_id: v.pipe(v.string(), v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] })),
      }),
    )
    .output(v.union([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema])),
}
