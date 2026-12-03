import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        group_by: z.enum(['key', 'key_and_day']).exactOptional(),
      }),
    )
    .output(AdminUsageReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdminAnalyticsCustomTags: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        aggregate_by: z.enum(['period', 'day']).default('period').exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(CustomTagUsageReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdminDeveloperKeys: t.procedure.output(z.array(ApiKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2AdminDeveloperKeys: t.procedure
    .input(z.object({ label: ApiKeyLabelSchema.exactOptional() }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysDeactivate: t.procedure
    .input(z.object({ key_id: ApiKeyIdSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysLabel: t.procedure
    .input(
      z.object({
        key_id: ApiKeyIdSchema,
        label: z.string().meta({ description: 'API key label.', examples: ['developer key prod'] }),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysLimits: t.procedure
    .input(
      z.object({
        key_id: ApiKeyIdSchema,
        characters: ApiKeyUsageCharactersSchema.exactOptional(),
        speech_to_text_milliseconds: ApiKeyUsageSpeechToTextMillisecondsSchema.exactOptional(),
        speech_to_speech_milliseconds: ApiKeyUsageSpeechToSpeechMillisecondsSchema.exactOptional(),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Translate: t.procedure
    .input(
      z.object({
        text: z
          .array(z.string().meta({ examples: ['Hello, World!'] }))
          .meta({
            description:
              'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
          }),
        source_lang: SourceLanguageSchema.exactOptional(),
        target_lang: TargetLanguageSchema,
        context: ContextSchema.exactOptional(),
        show_billed_characters: ShowBilledCharactersSchema.exactOptional(),
        split_sentences: SplitSentencesOptionSchema.exactOptional(),
        preserve_formatting: PreserveFormattingOptionSchema.exactOptional(),
        formality: FormalitySchema.exactOptional(),
        model_type: ModelTypeSchema.exactOptional(),
        glossary_id: z
          .string()
          .meta({
            description:
              'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
            examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
          })
          .exactOptional(),
        glossary_ids: z
          .array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }))
          .max(5)
          .meta({
            description:
              "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
          })
          .exactOptional(),
        style_id: z
          .string()
          .meta({
            description:
              'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
            examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
          })
          .exactOptional(),
        translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
        translation_memory_threshold: TranslationMemoryThresholdSchema.exactOptional(),
        custom_instructions: z
          .array(z.string().meta({ examples: ['Use a friendly, diplomatic tone'] }))
          .meta({
            description:
              'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
          })
          .exactOptional(),
        style_profile_id: z
          .uuid()
          .meta({
            description:
              "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
            examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
          })
          .exactOptional(),
        tag_handling: TagHandlingOptionSchema.exactOptional(),
        tag_handling_version: TagHandlingVersionOptionSchema.exactOptional(),
        outline_detection: OutlineDetectionOptionSchema.exactOptional(),
        enable_beta_languages: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This parameter is maintained for backward compatibility and has no effect.',
            deprecated: true,
          })
          .exactOptional(),
        non_splitting_tags: z
          .array(z.string().meta({ examples: ['non_splitting_tag'] }))
          .meta({ description: 'Comma-separated list of XML tags which never split sentences.' })
          .exactOptional(),
        splitting_tags: z
          .array(z.string().meta({ examples: ['splitting_tag'] }))
          .meta({ description: 'Comma-separated list of XML tags which always cause splits.' })
          .exactOptional(),
        ignore_tags: z
          .array(z.string().meta({ examples: ['ignore_tag'] }))
          .meta({
            description:
              'Comma-separated list of XML tags that indicate text not to be translated.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        translations: z
          .array(
            z.object({
              detected_source_language: z
                .string()
                .meta({
                  description:
                    'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
                  examples: ['EN'],
                })
                .exactOptional(),
              text: z
                .string()
                .meta({ description: 'The translated text.', examples: ['Hallo, Welt!'] })
                .exactOptional(),
              billed_characters: z
                .int()
                .meta({
                  description:
                    'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
                  examples: [42],
                })
                .exactOptional(),
              model_type_used: z
                .string()
                .meta({
                  description:
                    'Indicates the translation model used. Only present if model_type parameter is included in the request.',
                  examples: ['quality_optimized'],
                })
                .exactOptional(),
              tag_handling_version: z
                .enum(['v2', 'v1'])
                .meta({
                  description:
                    "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
                  examples: ['v2'],
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Document: t.procedure
    .output(
      z.object({
        document_id: z
          .string()
          .meta({
            description:
              'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
            examples: ['04DE5AD98A02647D83285A36021911C6'],
          })
          .exactOptional(),
        document_key: z
          .string()
          .meta({
            description:
              'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
            examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
          })
          .exactOptional(),
        quality_evaluation_job_id: z
          .string()
          .meta({
            description:
              '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
            examples: ['04DE5AD98A02647D83285A36021911C6'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DocumentDocumentId: t.procedure
    .input(
      z.object({
        document_id: z.string(),
        document_key: z
          .string()
          .meta({
            description:
              'The document encryption key that was sent to the client when the document was uploaded to the API.',
            examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
          }),
      }),
    )
    .output(
      z.object({
        document_id: z
          .string()
          .meta({
            description:
              'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
            examples: ['04DE5AD98A02647D83285A36021911C6'],
          }),
        status: z
          .enum(['queued', 'translating', 'done', 'error'])
          .meta({
            description:
              'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
            examples: ['done'],
          }),
        seconds_remaining: z
          .int()
          .meta({
            description:
              'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
          })
          .exactOptional(),
        billed_characters: z
          .int()
          .meta({
            description:
              'The number of characters billed to your account. The characters will only be billed after a successful download request.',
            examples: [1337],
          })
          .exactOptional(),
        error_message: z
          .string()
          .meta({
            description:
              'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
            examples: ['Only available if document status is error'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DocumentDocumentIdResult: t.procedure
    .input(
      z.object({
        document_id: z.string(),
        document_key: z
          .string()
          .meta({
            description:
              'The document encryption key that was sent to the client when the document was uploaded to the API.',
            examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossaryLanguagePairs: t.procedure
    .output(
      z.object({
        supported_languages: z
          .array(
            z.object({
              source_lang: z
                .string()
                .meta({
                  description:
                    'The language in which the source texts in the glossary are specified.',
                  examples: ['en'],
                }),
              target_lang: z
                .string()
                .meta({
                  description:
                    'The language in which the target texts in the glossary are specified.',
                  examples: ['de'],
                }),
            }),
          )
          .meta({ description: 'The list of supported languages' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Glossaries: t.procedure
    .output(z.object({ glossaries: z.array(MonolingualGlossarySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Glossaries: t.procedure
    .input(CreateGlossaryParametersSchema)
    .output(MonolingualGlossarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossariesGlossaryId: t.procedure
    .input(z.object({ glossary_id: z.string() }))
    .output(MonolingualGlossarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2GlossariesGlossaryId: t.procedure
    .input(z.object({ glossary_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossariesGlossaryIdEntries: t.procedure
    .input(z.object({ glossary_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WriteRephrase: t.procedure
    .input(
      z.object({
        text: z
          .array(z.string().meta({ examples: ['this is a example sentence to imprve'] }))
          .meta({
            description:
              'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          }),
        target_lang: TargetLanguageWriteSchema.exactOptional(),
        writing_style: WritingStyleSchema.exactOptional(),
        tone: WritingToneSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        improvements: z
          .array(
            z.object({
              detected_source_language: z
                .string()
                .meta({
                  description: 'The language detected in the source text.',
                  examples: ['en'],
                })
                .exactOptional(),
              target_language: z
                .string()
                .meta({
                  description: 'The target language specified by the request.',
                  examples: ['en-US'],
                })
                .exactOptional(),
              text: z
                .string()
                .meta({
                  description: 'The improved text.',
                  examples: ['This is a sample sentence to improve.'],
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WriteCorrect: t.procedure
    .input(
      z.object({
        text: z
          .array(z.string().meta({ examples: ['this is a example sentence to imprve'] }))
          .meta({
            description:
              'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          }),
        target_lang: TargetLanguageWriteSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        improvements: z
          .array(
            z.object({
              detected_source_language: z
                .string()
                .meta({
                  description: 'The language detected in the source text.',
                  examples: ['en'],
                })
                .exactOptional(),
              target_language: z
                .string()
                .meta({
                  description: 'The target language specified by the request.',
                  examples: ['en-US'],
                })
                .exactOptional(),
              text: z
                .string()
                .meta({
                  description: 'The corrected text.',
                  examples: ['This is a sample sentence to improve.'],
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Usage: t.procedure.output(UsageResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Languages: t.procedure
    .input(z.object({ type: z.enum(['source', 'target']).default('source').exactOptional() }))
    .output(
      z.array(
        z.object({
          language: z
            .string()
            .meta({ description: 'The language code of the given language.', examples: ['DE'] }),
          name: z
            .string()
            .meta({ description: 'Name of the language in English.', examples: ['German'] }),
          supports_formality: z
            .boolean()
            .meta({
              description: 'Denotes formality support in case of a target language listing.',
              examples: [true],
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
