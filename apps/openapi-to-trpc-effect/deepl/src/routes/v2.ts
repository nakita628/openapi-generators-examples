import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2AdminAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          group_by: Schema.optionalKey(Schema.Literals(['key', 'key_and_day'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminUsageReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdminAnalyticsCustomTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          aggregate_by: Schema.Literals(['period', 'day']).pipe(
            Schema.withDecodingDefault(Effect.succeed('period')),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomTagUsageReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdminDeveloperKeys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdminDeveloperKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ label: Schema.optionalKey(ApiKeyLabelSchema) })),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key_id: ApiKeyIdSchema })))
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: ApiKeyIdSchema,
          label: Schema.String.annotate({
            description: 'API key label.',
            jsonSchemaExamples: ['developer key prod'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: ApiKeyIdSchema,
          characters: Schema.optionalKey(ApiKeyUsageCharactersSchema),
          speech_to_text_milliseconds: Schema.optionalKey(
            ApiKeyUsageSpeechToTextMillisecondsSchema,
          ),
          speech_to_speech_milliseconds: Schema.optionalKey(
            ApiKeyUsageSpeechToSpeechMillisecondsSchema,
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Translate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['Hello, World!'] }),
          ).annotate({
            description:
              'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
          }),
          source_lang: Schema.optionalKey(SourceLanguageSchema),
          target_lang: TargetLanguageSchema,
          context: Schema.optionalKey(ContextSchema),
          show_billed_characters: Schema.optionalKey(ShowBilledCharactersSchema),
          split_sentences: Schema.optionalKey(SplitSentencesOptionSchema),
          preserve_formatting: Schema.optionalKey(PreserveFormattingOptionSchema),
          formality: Schema.optionalKey(FormalitySchema),
          model_type: Schema.optionalKey(ModelTypeSchema),
          glossary_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
              jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
              }),
            )
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
              }),
          ),
          style_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
              jsonSchemaExamples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
            }),
          ),
          translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
          translation_memory_threshold: Schema.optionalKey(TranslationMemoryThresholdSchema),
          custom_instructions: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['Use a friendly, diplomatic tone'] }),
            ).annotate({
              description:
                'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
            }),
          ),
          style_profile_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
              jsonSchemaExamples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
            }),
          ),
          tag_handling: Schema.optionalKey(TagHandlingOptionSchema),
          tag_handling_version: Schema.optionalKey(TagHandlingVersionOptionSchema),
          outline_detection: Schema.optionalKey(OutlineDetectionOptionSchema),
          enable_beta_languages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'This parameter is maintained for backward compatibility and has no effect.',
            jsonSchemaDeprecated: true,
          }),
          non_splitting_tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['non_splitting_tag'] }),
            ).annotate({
              description: 'Comma-separated list of XML tags which never split sentences.',
            }),
          ),
          splitting_tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['splitting_tag'] }),
            ).annotate({
              description: 'Comma-separated list of XML tags which always cause splits.',
            }),
          ),
          ignore_tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ignore_tag'] })).annotate({
              description:
                'Comma-separated list of XML tags that indicate text not to be translated.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          translations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                detected_source_language: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
                    jsonSchemaExamples: ['EN'],
                  }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The translated text.',
                    jsonSchemaExamples: ['Hallo, Welt!'],
                  }),
                ),
                billed_characters: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
                    jsonSchemaExamples: [42],
                  }),
                ),
                model_type_used: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Indicates the translation model used. Only present if model_type parameter is included in the request.',
                    jsonSchemaExamples: ['quality_optimized'],
                  }),
                ),
                tag_handling_version: Schema.optionalKey(
                  Schema.Literals(['v2', 'v1']).annotate({
                    description:
                      "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
                    jsonSchemaExamples: ['v2'],
                  }),
                ),
              }),
            ).check(Schema.isMinLength(1)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Document: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
              jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
            }),
          ),
          document_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
              jsonSchemaExamples: [
                '0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A',
              ],
            }),
          ),
          quality_evaluation_job_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
              jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DocumentDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          document_key: Schema.String.annotate({
            description:
              'The document encryption key that was sent to the client when the document was uploaded to the API.',
            jsonSchemaExamples: [
              '0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A',
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String.annotate({
            description:
              'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
            jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
          }),
          status: Schema.Literals(['queued', 'translating', 'done', 'error']).annotate({
            description:
              'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
            jsonSchemaExamples: ['done'],
          }),
          seconds_remaining: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
            }),
          ),
          billed_characters: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of characters billed to your account. The characters will only be billed after a successful download request.',
              jsonSchemaExamples: [1337],
            }),
          ),
          error_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
              jsonSchemaExamples: ['Only available if document status is error'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DocumentDocumentIdResult: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          document_key: Schema.String.annotate({
            description:
              'The document encryption key that was sent to the client when the document was uploaded to the API.',
            jsonSchemaExamples: [
              '0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossaryLanguagePairs: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          supported_languages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                source_lang: Schema.String.annotate({
                  description:
                    'The language in which the source texts in the glossary are specified.',
                  jsonSchemaExamples: ['en'],
                }),
                target_lang: Schema.String.annotate({
                  description:
                    'The language in which the target texts in the glossary are specified.',
                  jsonSchemaExamples: ['de'],
                }),
              }),
            ).annotate({ description: 'The list of supported languages' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Glossaries: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ glossaries: Schema.optionalKey(Schema.Array(MonolingualGlossarySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Glossaries: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGlossaryParametersSchema))
    .output(Schema.toStandardSchemaV1(MonolingualGlossarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossariesGlossaryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonolingualGlossarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2GlossariesGlossaryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossariesGlossaryIdEntries: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WriteRephrase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['this is a example sentence to imprve'],
            }),
          ).annotate({
            description:
              'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          }),
          target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
          writing_style: Schema.optionalKey(WritingStyleSchema),
          tone: Schema.optionalKey(WritingToneSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          improvements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                detected_source_language: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The language detected in the source text.',
                    jsonSchemaExamples: ['en'],
                  }),
                ),
                target_language: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The target language specified by the request.',
                    jsonSchemaExamples: ['en-US'],
                  }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The improved text.',
                    jsonSchemaExamples: ['This is a sample sentence to improve.'],
                  }),
                ),
              }),
            ).check(Schema.isMinLength(1)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WriteCorrect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['this is a example sentence to imprve'],
            }),
          ).annotate({
            description:
              'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          }),
          target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          improvements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                detected_source_language: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The language detected in the source text.',
                    jsonSchemaExamples: ['en'],
                  }),
                ),
                target_language: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The target language specified by the request.',
                    jsonSchemaExamples: ['en-US'],
                  }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The corrected text.',
                    jsonSchemaExamples: ['This is a sample sentence to improve.'],
                  }),
                ),
              }),
            ).check(Schema.isMinLength(1)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Usage: t.procedure.output(Schema.toStandardSchemaV1(UsageResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Languages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['source', 'target']).pipe(
            Schema.withDecodingDefault(Effect.succeed('source')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            language: Schema.String.annotate({
              description: 'The language code of the given language.',
              jsonSchemaExamples: ['DE'],
            }),
            name: Schema.String.annotate({
              description: 'Name of the language in English.',
              jsonSchemaExamples: ['German'],
            }),
            supports_formality: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Denotes formality support in case of a target language listing.',
                jsonSchemaExamples: [true],
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
