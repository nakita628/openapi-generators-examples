import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdminUsageReportSchema,
  ApiKeyIdSchema,
  ApiKeyLabelSchema,
  ApiKeySchema,
  ApiKeyUsageCharactersSchema,
  ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  ApiKeyUsageSpeechToTextMillisecondsSchema,
  ContextSchema,
  CreateGlossaryParametersSchema,
  CustomTagUsageReportSchema,
  FormalitySchema,
  ModelTypeSchema,
  MonolingualGlossarySchema,
  OutlineDetectionOptionSchema,
  PreserveFormattingOptionSchema,
  ShowBilledCharactersSchema,
  SourceLanguageSchema,
  SplitSentencesOptionSchema,
  TagHandlingOptionSchema,
  TagHandlingVersionOptionSchema,
  TargetLanguageSchema,
  TargetLanguageWriteSchema,
  TranslationMemoryIdSchema,
  TranslationMemoryThresholdSchema,
  UsageResponseSchema,
  WritingStyleSchema,
  WritingToneSchema,
} from '../components'

export const getV2AdminAnalytics = os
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
  .output(AdminUsageReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AdminAnalyticsCustomTags = os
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
  .output(CustomTagUsageReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AdminDeveloperKeys = os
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
  .output(type(ApiKeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AdminDeveloperKeys = os
  .route({
    method: 'POST',
    path: '/v2/admin/developer-keys',
    tags: ['AdminApi'],
    summary: 'Create a developer key as an admin',
    description:
      'Create a developer key in your organization with the given label and return its\nmetadata, including the `key_id`. Requires an Admin API key.',
    successDescription: 'The create function returns a JSON representation of the created API key.',
  })
  .input(type({ 'label?': ApiKeyLabelSchema }))
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2AdminDeveloperKeysDeactivate = os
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
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2AdminDeveloperKeysLabel = os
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
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2AdminDeveloperKeysLimits = os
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
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Translate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Document = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DocumentDocumentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DocumentDocumentIdResult = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2GlossaryLanguagePairs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Glossaries = os
  .route({
    method: 'GET',
    path: '/v2/glossaries',
    tags: ['ManageGlossaries'],
    summary: 'List all Glossaries',
    description: 'List all glossaries and their meta-information, but not the glossary entries.',
    successDescription: 'JSON object containing a the glossaries.',
  })
  .output(type({ 'glossaries?': type(MonolingualGlossarySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Glossaries = os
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
  .output(MonolingualGlossarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2GlossariesGlossaryId = os
  .route({
    method: 'GET',
    path: '/v2/glossaries/{glossary_id}',
    tags: ['ManageGlossaries'],
    summary: 'Retrieve Glossary Details',
    description: 'Retrieve meta information for a single glossary, omitting the glossary entries.',
    successDescription: 'JSON object containing the glossary meta-information.',
  })
  .input(type({ glossary_id: type('string') }))
  .output(MonolingualGlossarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2GlossariesGlossaryId = os
  .route({
    method: 'DELETE',
    path: '/v2/glossaries/{glossary_id}',
    tags: ['ManageGlossaries'],
    summary: 'Delete a Glossary',
    description: 'Deletes the specified glossary.',
    successStatus: 204,
    successDescription: 'Returns no content upon success.',
  })
  .input(type({ glossary_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2GlossariesGlossaryIdEntries = os
  .route({
    method: 'GET',
    path: '/v2/glossaries/{glossary_id}/entries',
    tags: ['ManageGlossaries'],
    summary: 'Retrieve Glossary Entries',
    description:
      'List the entries of a single glossary in the format specified by the `Accept` header.',
    successDescription: 'The entries in the requested format.',
  })
  .input(type({ glossary_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WriteRephrase = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WriteCorrect = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Usage = os
  .route({
    method: 'GET',
    path: '/v2/usage',
    tags: ['MetaInformation'],
    summary: 'Check Usage and Limits',
    description:
      'Retrieve character and minute usage for the current billing period together with the\ncorresponding account limits. Poll this endpoint to track consumption and detect when\nan account is approaching its quota.',
    successDescription: "The account's usage and limits.",
  })
  .output(UsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Languages = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
